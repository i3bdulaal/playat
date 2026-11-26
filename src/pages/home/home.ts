import { Component, OnDestroy } from '@angular/core';
import { App, NavController } from 'ionic-angular';
import { Subscription } from 'rxjs/Subscription';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { Game, Post, UserProfile, SPORTS, AppNotification, RatingMap } from '../../models/models';
import {
  areaDistance, gameEnded, gameWhen, pendingTask, priceLabel, ratingMap, sportInfo, spotsLeft, toDate
} from '../../providers/utils';
import { AttendancePage } from '../attendance/attendance';
import { RatePlayersPage } from '../rate-players/rate-players';
import { GameDetailsPage } from '../game-details/game-details';
import { MyGamesPage } from '../my-games/my-games';
import { NotificationsPage } from '../notifications/notifications';
import { CommunityDetailsPage } from '../community-details/community-details';
import { PlayerProfilePage } from '../player-profile/player-profile';

@Component({ selector: 'page-home', templateUrl: 'home.html' })
export class HomePage implements OnDestroy {
  sports = SPORTS;
  me: UserProfile;
  games: Game[] = [];
  recommended: Game[] = [];
  myUpcoming: Game[] = [];
  posts: Post[] = [];
  unread = 0;
  loading = true;
  private played: Game[] = [];
  private mine: RatingMap = null;
  private subs: Subscription[] = [];

  constructor(private nav: NavController, private app: App, private auth: AuthProvider,
    private data: DataProvider, private ui: UiProvider) { }

  ionViewDidLoad() {
    this.subs.push(this.auth.profile$.subscribe(p => { this.me = p; this.recompute(); }));
    this.subs.push(this.data.watchUpcomingGames().subscribe(g => {
      this.games = g; this.loading = false; this.recompute();
    }, e => { this.loading = false; this.ui.toast(AuthProvider.message(e), 'error'); }));
    this.subs.push(this.data.watchMyGames(this.auth.uid).subscribe(g => this.played = g, () => { }));
    this.subs.push(this.data.watchMyRatings().subscribe(r => this.mine = ratingMap(r), () => { }));
    this.subs.push(this.data.watchPosts().subscribe(p => { this.posts = p; }, () => { }));
    this.subs.push(this.data.watchNotifications(this.auth.uid).subscribe(
      (n: AppNotification[]) => { this.unread = n.filter(x => !x.read).length; }, () => { }));
  }

  ngOnDestroy() { this.subs.forEach(s => s.unsubscribe()); }

  private recompute() {
    const me = this.me;
    if (!me) { return; }
    const open = this.games.filter(g => !gameEnded(g));
    const upcoming = open.filter(g => g.playerIds.indexOf(me.uid) > -1);
    this.myUpcoming = upcoming;
    const score = (g: Game) => {
      let s = 0;
      if (me.sports.indexOf(g.sport) > -1) { s += 5; }
      if (g.level === me.level) { s += 3; }
      s -= areaDistance(me.area, g.area) / 5;
      return s;
    };
    this.recommended = open
      .filter(g => g.playerIds.indexOf(me.uid) === -1 && spotsLeft(g) > 0)
      .sort((a, b) => score(b) - score(a)).slice(0, 6);
  }

  get firstName() { return this.me ? this.me.name.split(' ')[0] : ''; }
  get nextGame(): Game { return this.myUpcoming[0]; }
  get feed(): Post[] {
    const ids = this.me ? this.me.followingIds.concat([this.me.uid]) : [];
    const f = this.posts.filter(p => ids.indexOf(p.authorId) > -1);
    return (f.length ? f : this.posts).slice(0, 3);
  }
  get feedIsFollowing() {
    const ids = this.me ? this.me.followingIds.concat([this.me.uid]) : [];
    return this.posts.some(p => ids.indexOf(p.authorId) > -1);
  }

  when(g: Game) { return gameWhen(g.startAt); }
  price(g: Game) { return priceLabel(g.price); }
  emoji(g: Game) { return sportInfo(g.sport).emoji; }

  /** Games of the last two weeks that still need my attendance marks or ratings, newest first. */
  get todos(): { game: Game; task: string }[] {
    const since = Date.now() - 14 * 86400000;
    return this.played
      .filter(g => toDate(g.startAt).getTime() > since)
      .map(game => ({ game, task: pendingTask(game, this.auth.uid, this.mine) as string }))
      .filter(t => !!t.task)
      .sort((a, b) => toDate(b.game.startAt).getTime() - toDate(a.game.startAt).getTime());
  }
  openTodo(t: { game: Game; task: string }) {
    this.nav.push(t.task === 'attendance' ? AttendancePage : RatePlayersPage, { id: t.game.id });
  }

  private tabs() { return this.nav.parent; }
  goDiscover(sport?: string) {
    this.ui.pendingSport = sport || null;
    this.tabs().select(1);
  }
  goCommunity() { this.tabs().select(3); }
  goProfile() { this.tabs().select(4); }
  openGame(g: Game | string) { this.nav.push(GameDetailsPage, { id: typeof g === 'string' ? g : g.id }); }
  openMyGames() { this.nav.push(MyGamesPage); }
  openNotifications() { this.nav.push(NotificationsPage); }
  openCommunity(p: Post) { if (p.communityId) { this.nav.push(CommunityDetailsPage, { id: p.communityId }); } }
  openAuthor(p: Post) {
    if (p.authorId === this.auth.uid) { this.goProfile(); } else { this.nav.push(PlayerProfilePage, { uid: p.authorId }); }
  }
}
