import moment from 'moment';
import { AREAS, SPORTS, SportInfo, Game, Community, UserProfile, Rating, RatingMap, PlayerRef } from '../models/models';

export function sportInfo(key: string): SportInfo {
  return SPORTS.filter(s => s.key === key)[0] || SPORTS[0];
}

export function toDate(ts: any): Date {
  if (!ts) { return new Date(); }
  if (ts.toDate) { return ts.toDate(); }
  if (ts.seconds) { return new Date(ts.seconds * 1000); }
  return new Date(ts);
}

/** "Thu, 29 Oct · 8:30 PM" */
export function gameWhen(ts: any): string {
  return moment(toDate(ts)).format('ddd, D MMM · h:mm A');
}
export function gameDay(ts: any): string { return moment(toDate(ts)).format('ddd, D MMM'); }
export function gameTime(ts: any): string { return moment(toDate(ts)).format('h:mm A'); }

export function timeAgo(ts: any): string {
  const m = moment(toDate(ts));
  const diff = moment().diff(m, 'seconds');
  if (diff < 60) { return 'now'; }
  if (diff < 3600) { return Math.floor(diff / 60) + 'm'; }
  if (diff < 86400) { return Math.floor(diff / 3600) + 'h'; }
  if (diff < 86400 * 7) { return Math.floor(diff / 86400) + 'd'; }
  return m.format('D MMM');
}

export function initials(name: string): string {
  if (!name) { return '?'; }
  const parts = name.trim().split(/\s+/);
  return ((parts[0] || '')[0] + ((parts[1] || '')[0] || '')).toUpperCase();
}

export function spotsLeft(g: Game): number {
  return Math.max(0, g.maxPlayers - (g.playerIds || []).length);
}

/** A game is finished once its start time plus its duration has passed. */
export function gameEnded(g: Game): boolean {
  return toDate(g.startAt).getTime() + (g.durationMin || 90) * 60000 <= Date.now();
}

/* ---------- attendance & ratings ---------- */

/** Demo games have no real host, so they never count towards attendance or ratings. */
export function isDemoGame(g: Game): boolean { return (g.hostId || '').indexOf('seed_') === 0; }

export function isNoShow(g: Game, uid: string): boolean { return !!g.attendance && g.attendance[uid] === false; }

/** Only the host, once the game is over and at least one other player joined. */
export function canMarkAttendance(g: Game, uid: string): boolean {
  return g.hostId === uid && !isDemoGame(g) && gameEnded(g) && (g.playerIds || []).length >= 2;
}

/** Share of attendance-marked games the player showed up to. Cancelled games are deleted, so they never count. */
export function attendanceStats(games: Game[], uid: string): { attended: number; total: number; percent: number | null } {
  const marked = (games || []).filter(g => !isDemoGame(g) && g.attendance && typeof g.attendance[uid] === 'boolean');
  const attended = marked.filter(g => g.attendance[uid]).length;
  return { attended, total: marked.length, percent: marked.length ? Math.round(attended / marked.length * 100) : null };
}

/** Team mates `uid` may rate for this game: both played a finished game together. */
export function rateablePlayers(g: Game, uid: string): PlayerRef[] {
  if (isDemoGame(g) || !gameEnded(g) || (g.playerIds || []).indexOf(uid) === -1 || isNoShow(g, uid)) { return []; }
  return (g.players || []).filter(p => p.uid !== uid && g.playerIds.indexOf(p.uid) > -1 && !isNoShow(g, p.uid));
}

export function ratingMap(list: Rating[]): RatingMap {
  const map: RatingMap = {};
  list.forEach(r => { (map[r.gameId] = map[r.gameId] || {})[r.ratedId] = r.stars; });
  return map;
}

export function unratedCount(g: Game, uid: string, mine: RatingMap): number {
  const done = mine[g.id] || {};
  return rateablePlayers(g, uid).filter(p => !done[p.uid]).length;
}

/** What the player still has to do for a finished game ('' = nothing). `mine` is null until loaded. */
export function pendingTask(g: Game, uid: string, mine: RatingMap | null): '' | 'attendance' | 'rate' {
  if (canMarkAttendance(g, uid) && !g.attendance) { return 'attendance'; }
  return mine && unratedCount(g, uid, mine) > 0 ? 'rate' : '';
}

export interface GameBadge { text: string; kind: 'todo' | 'soft' | 'good' | 'bad'; }

/** Small label shown on finished game cards. */
export function gameBadge(g: Game, uid: string, mine: RatingMap | null): GameBadge | null {
  if (!gameEnded(g) || (g.playerIds || []).indexOf(uid) === -1) { return null; }
  const task = pendingTask(g, uid, mine);
  if (task === 'attendance') { return { text: 'Mark attendance', kind: 'todo' }; }
  if (isNoShow(g, uid)) { return { text: 'No-show', kind: 'bad' }; }
  if (task === 'rate') { return { text: 'Rate players', kind: 'soft' }; }
  return g.attendance ? { text: 'Attended', kind: 'good' } : null;
}

/** Average stars (one decimal), or null when the player has no ratings yet. */
export function averageRating(u: UserProfile): number | null {
  return u && u.ratingCount ? Math.round(u.ratingSum / u.ratingCount * 10) / 10 : null;
}

export function priceLabel(p: number): string { return p > 0 ? 'BD ' + p : 'Free'; }

function haversine(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad, dLng = (lng2 - lng1) * rad;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/** Approximate distance (km) between two Bahrain areas (centre to centre). */
export function areaDistance(from: string, to: string): number {
  const a = AREAS.filter(x => x.name === from)[0];
  const b = AREAS.filter(x => x.name === to)[0];
  if (!a || !b) { return 0; }
  if (a.name === b.name) { return 1.2; }
  return Math.round(haversine(a.lat, a.lng, b.lat, b.lng) * 10) / 10;
}

/** Simulated "AI" match between a user and a community (0..99). */
export function communityMatch(c: Community, me: UserProfile): { score: number; reasons: string } {
  let score = 40;
  const why: string[] = [];
  const sports = (me && me.sports) || [];
  if (sports.indexOf(c.sport) > -1) { score += 30; why.push('you love ' + c.sport.toLowerCase()); }
  if (me && c.level === me.level) { score += 12; why.push(c.level.toLowerCase() + ' level like you'); }
  if (me) {
    const d = areaDistance(me.area, c.area);
    if (d <= 3) { score += 14; why.push('close to ' + me.area); }
    else if (d <= 8) { score += 7; why.push('near ' + me.area); }
  }
  if (me && c.memberIds && me.followingIds) {
    const n = c.memberIds.filter(id => me.followingIds.indexOf(id) > -1).length;
    if (n > 0) { score += Math.min(6, n * 3); why.push(n + ' player' + (n > 1 ? 's' : '') + ' you follow'); }
  }
  score = Math.min(99, score);
  return { score, reasons: why.length ? 'Because ' + why.join(', ') + '.' : 'A popular crew in Bahrain.' };
}

/** Resize / compress an image file in the browser before uploading. */
export function resizeImage(file: File, maxSide: number = 1280, quality: number = 0.8): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const ratio = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * ratio);
        canvas.height = Math.round(img.height * ratio);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        if (canvas.toBlob) {
          canvas.toBlob(b => b ? resolve(b) : reject(new Error('Compression failed')), 'image/jpeg', quality);
        } else {
          reject(new Error('Not supported'));
        }
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function slugHandle(name: string): string {
  return cleanHandle(name) || 'player';
}

/** Lowercase letters, digits and dots only. Empty when nothing usable was typed. */
export function cleanHandle(text: string): string {
  return (text || '').toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.+|\.+$/g, '');
}
