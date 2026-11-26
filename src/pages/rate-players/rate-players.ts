import { Component, OnDestroy } from '@angular/core';
import { NavController, NavParams, ViewController } from 'ionic-angular';
import { Subscription } from 'rxjs/Subscription';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { Game, PlayerRef, RatingMap } from '../../models/models';
import { gameWhen, isNoShow, rateablePlayers, ratingMap } from '../../providers/utils';
import { PlayerProfilePage } from '../player-profile/player-profile';

const WORDS = ['Tap a star', 'Poor', 'Fair', 'Good', 'Great', 'Excellent'];

/** Give 1–5 stars to the people you played a finished game with. */
@Component({ selector: 'page-rate-players', templateUrl: 'rate-players.html' })
export class RatePlayersPage implements OnDestroy {
  game: Game;
  gameLoaded = false;
  mine: RatingMap = null;
  busy = false;
  /** Stars picked on this screen and not saved yet. */
  draft: { [uid: string]: number } = {};
  private subs: Subscription[] = [];

  constructor(private nav: NavController, private view: ViewController, params: NavParams, private auth: AuthProvider,
    private data: DataProvider, private ui: UiProvider) {
    const fail = (e: any) => { this.gameLoaded = true; this.mine = this.mine || {}; this.ui.toast(AuthProvider.message(e), 'error'); };
    this.subs.push(this.data.watchGame(params.get('id')).subscribe(g => { this.game = g; this.gameLoaded = true; }, fail));
    this.subs.push(this.data.watchMyRatings().subscribe(r => this.mine = ratingMap(r), fail));
  }
  ngOnDestroy() { this.subs.forEach(s => s.unsubscribe()); }

  get loading() { return !this.gameLoaded || !this.mine; }
  get players(): PlayerRef[] { return this.game ? rateablePlayers(this.game, this.auth.uid) : []; }
  get when() { return gameWhen(this.game.startAt); }
  get missed() { return !!this.game && isNoShow(this.game, this.auth.uid); }
  get noShows() {
    return this.game ? this.game.playerIds.filter(id => id !== this.auth.uid && isNoShow(this.game, id)).length : 0;
  }
  private saved(uid: string): number { return ((this.mine && this.mine[this.game.id]) || {})[uid] || 0; }
  stars(p: PlayerRef) { return this.draft[p.uid] || this.saved(p.uid); }
  word(p: PlayerRef) { return WORDS[this.stars(p)]; }
  isSaved(p: PlayerRef) { return !this.draft[p.uid] && this.saved(p.uid) > 0; }
  get ratedCount() { return this.players.filter(p => this.saved(p.uid) > 0).length; }
  get changes() { return this.players.filter(p => !!this.draft[p.uid]); }

  pick(p: PlayerRef, stars: number) {
    if (this.busy) { return; }
    if (stars === this.saved(p.uid)) { delete this.draft[p.uid]; } else { this.draft[p.uid] = stars; }
  }

  openPlayer(p: PlayerRef) { this.nav.push(PlayerProfilePage, { uid: p.uid }); }

  async submit() {
    const list = this.changes;
    if (this.busy || !list.length) { return; }
    this.busy = true;
    let done = 0;
    try {
      for (const p of list) {
        await this.data.ratePlayer(this.game, p.uid, this.draft[p.uid]);
        delete this.draft[p.uid];
        done++;
      }
      this.ui.toast(done === 1 ? 'Rating saved. Thanks!' : done + ' ratings saved. Thanks!', 'success');
      if (this.nav.getActive() === this.view) { this.nav.pop(); }
    } catch (e) {
      this.ui.toast((done ? done + ' saved. ' : '') + AuthProvider.message(e), 'error');
    } finally { this.busy = false; }
  }
}
