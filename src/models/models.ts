export type Sport = 'Football' | 'Padel' | 'Basketball' | 'Volleyball';
export type Level = 'Beginner' | 'Intermediate' | 'Advanced';

export interface SportInfo { key: Sport; emoji: string; icon: string; color: string; }

export const SPORTS: SportInfo[] = [
  { key: 'Football', emoji: '⚽', icon: 'football', color: '#2f6b3f' },
  { key: 'Padel', emoji: '🎾', icon: 'tennisball', color: '#7d9a1e' },
  { key: 'Basketball', emoji: '🏀', icon: 'basketball', color: '#c2551a' },
  { key: 'Volleyball', emoji: '🏐', icon: 'baseball', color: '#2b7a9b' }
];

export const LEVELS: Level[] = ['Beginner', 'Intermediate', 'Advanced'];

export const AREAS: { name: string; lat: number; lng: number }[] = [
  { name: 'Manama', lat: 26.2285, lng: 50.5860 },
  { name: 'Seef', lat: 26.2380, lng: 50.5330 },
  { name: 'Juffair', lat: 26.2150, lng: 50.6040 },
  { name: 'Riffa', lat: 26.1300, lng: 50.5550 },
  { name: 'Muharraq', lat: 26.2570, lng: 50.6110 },
  { name: 'Amwaj', lat: 26.2900, lng: 50.6600 },
  { name: 'Saar', lat: 26.1880, lng: 50.4900 },
  { name: 'Isa Town', lat: 26.1730, lng: 50.5470 }
];

export const PRICES: number[] = [0, 2, 3, 5, 8];

export interface UserProfile {
  uid: string;
  name: string;
  handle: string;
  email: string;
  bio: string;
  area: string;
  level: Level;
  sports: Sport[];
  photoURL: string;
  followingIds: string[];
  followersCount: number;
  /** Totals of the star ratings received from team mates (average = ratingSum / ratingCount). */
  ratingSum?: number;
  ratingCount?: number;
  createdAt?: any;
}

export interface PlayerRef { uid: string; name: string; photoURL: string; }

export interface Game {
  id?: string;
  sport: Sport;
  title: string;
  startAt: any;            // Firestore Timestamp
  durationMin: number;
  area: string;
  venue: string;
  level: Level;
  price: number;
  maxPlayers: number;
  description: string;
  hostId: string;
  hostName: string;
  communityId?: string;
  communityName?: string;
  playerIds: string[];
  players: PlayerRef[];
  /** Filled by the host after the game: uid -> showed up. */
  attendance?: { [uid: string]: boolean };
  attendanceAt?: any;
  createdAt?: any;
}

/** ratings/{gameId_raterId_ratedId}: stars one player gave another for a game they both played. */
export interface Rating {
  id?: string;
  gameId: string;
  raterId: string;
  ratedId: string;
  stars: number;
  createdAt?: any;
  updatedAt?: any;
}

/** My ratings, indexed as [gameId][ratedId] = stars. */
export interface RatingMap { [gameId: string]: { [uid: string]: number }; }

export interface Community {
  id?: string;
  name: string;
  description: string;
  sport: Sport;
  area: string;
  level: Level;
  schedule: string;
  isPrivate: boolean;
  ownerId: string;
  memberIds: string[];
  pendingIds: string[];
}

export interface Post {
  id?: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  authorPhoto: string;
  text: string;
  photoURL?: string;
  gameId?: string;
  gameTitle?: string;
  gameInfo?: string;
  communityId?: string;
  communityName?: string;
  likedBy: string[];
  commentsCount: number;
  createdAt: any;
}

export interface Venue { id?: string; name: string; area: string; sport: Sport; }

export interface AppNotification {
  id?: string;
  type: 'join' | 'leave' | 'follow' | 'like' | 'comment' | 'community' | 'info' | 'attendance' | 'rating';
  text: string;
  link?: { page: string; id: string };
  read: boolean;
  createdAt: any;
}
