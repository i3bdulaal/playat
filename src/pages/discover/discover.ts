import { Component, OnDestroy } from '@angular/core';
import { NavController } from 'ionic-angular';
import { Subscription } from 'rxjs/Subscription';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { AREAS, Community, Game, LEVELS, SPORTS, UserProfile, Venue } from '../../models/models';
import { gameEnded, sportInfo, averageRating } from '../../providers/utils';
import { GameDetailsPage } from '../game-details/game-details';
import { PlayerProfilePage } from '../player-profile/player-profile';
import { CommunityDetailsPage } from '../community-details/community-details';

@Component({ selector: 'page-discover', templateUrl: 'discover.html' })
export class DiscoverPage implements OnDestroy {
  segment: 'games' | 'players' | 'communities' | 'venues' = 'games';
  sports = SPORTS;
  levels = LEVELS;
  areas = AREAS;
  query = '';
  sport = '';
  level = '';
  area = '';
  venueFilter = '';

  games: Game[] = [];
  players: UserProfile[] = [];
  communities: Community[] = [];
  venues: Venue[] = [];
  loading = true;
  me: UserProfile;
  private subs: Subscription[] = [];

  constructor(private nav: NavController, private auth: AuthProvider, private data: DataProvider,
    private ui: UiProvider) { }

  ionViewDidLoad() {
    const err = (e: any) => { this.loading = false; this.ui.toast(AuthProvider.message(e), 'error'); };
    this.subs.push(this.auth.profile$.subscribe(p => this.me = p));
    this.subs.push(this.data.watchUpcomingGames().subscribe(g => { this.games = g; this.loading = false; }, err));
    this.subs.push(this.data.watchPlayers().subscribe(p => this.players = p.filter(x => x.uid !== this.auth.uid), () => { }));
    this.subs.push(this.data.watchCommunities().subscribe(c => this.communities = c, () => { }));
    this.subs.push(this.data.watchVenues().subscribe(v => this.venues = v, () => { }));
  }

  ionViewWillEnter() {
    if (this.ui.pendingSport !== null) {
      this.segment = 'games';
      this.sport = this.ui.pendingSport;
      this.ui.pendingSport = null;
    }
  }

  ngOnDestroy() { this.subs.forEach(s => s.unsubscribe()); }

  setSport(s: string) { this.sport = s; }
  setLevel(l: string) { this.level = l; }
  setArea(a: string) { this.area = a; }
  segmentChanged() { /* filters are kept across segments */ }

  private q(...fields: string[]) {
    const t = this.query.trim().toLowerCase();
    return !t || fields.some(f => (f || '').toLowerCase().indexOf(t) > -1);
  }

  get fGames(): Game[] {
    return this.games.filter(g => !gameEnded(g) &&
      (!this.sport || g.sport === this.sport) && (!this.level || g.level === this.level) &&
      (!this.area || g.area === this.area) && (!this.venueFilter || g.venue === this.venueFilter) &&
      this.q(g.title, g.venue, g.area, g.sport));
  }
  get fPlayers(): UserProfile[] {
    return this.players.filter(p =>
      (!this.sport || (p.sports || []).indexOf(this.sport as any) > -1) && (!this.level || p.level === this.level) &&
      (!this.area || p.area === this.area) && this.q(p.name, p.handle, p.area));
  }
  get fCommunities(): Community[] {
    return this.communities.filter(c =>
      (!this.sport || c.sport === this.sport) && (!this.area || c.area === this.area) &&
      (!this.level || c.level === this.level) && this.q(c.name, c.description, c.area));
  }
  get fVenues(): Venue[] {
    return this.venues.filter(v =>
      (!this.sport || v.sport === this.sport) && (!this.area || v.area === this.area) && this.q(v.name, v.area));
  }

  emoji(s: string) { return sportInfo(s).emoji; }
  isFollowing(p: UserProfile) { return this.me && (this.me.followingIds || []).indexOf(p.uid) > -1; }
  isMember(c: Community) { return (c.memberIds || []).indexOf(this.auth.uid) > -1; }
  isPending(c: Community) { return (c.pendingIds || []).indexOf(this.auth.uid) > -1; }

  async toggleFollow(p: UserProfile, ev: Event) {
    ev.stopPropagation();
    try { this.isFollowing(p) ? await this.data.unfollow(p) : await this.data.follow(p); }
    catch (e) { this.ui.toast(AuthProvider.message(e), 'error'); }
  }

  async joinCommunity(c: Community, ev: Event) {
    ev.stopPropagation();
    try {
      if (this.isMember(c) || this.isPending(c)) { await this.data.leaveCommunity(c); return; }
      await this.data.joinCommunity(c);
      this.ui.toast(c.isPrivate ? 'Request sent to the organiser' : 'You joined ' + c.name, 'success');
    } catch (e) { this.ui.toast(AuthProvider.message(e), 'error'); }
  }

  viewVenue(v: Venue) { this.venueFilter = v.name; this.segment = 'games'; this.sport = ''; this.area = ''; }
  clearVenue() { this.venueFilter = ''; }

  openGame(g: Game) { this.nav.push(GameDetailsPage, { id: g.id }); }
  rating(p: any) { return averageRating(p).toFixed(1); }
  openPlayer(p: UserProfile) { this.nav.push(PlayerProfilePage, { uid: p.uid }); }
  openCommunity(c: Community) { this.nav.push(CommunityDetailsPage, { id: c.id }); }
}
