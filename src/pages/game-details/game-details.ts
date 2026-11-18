import { Component, OnDestroy } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { Subscription } from 'rxjs/Subscription';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { Game, UserProfile } from '../../models/models';
import { areaDistance, gameDay, gameTime, priceLabel, spotsLeft, toDate } from '../../providers/utils';
import { PlayerProfilePage } from '../player-profile/player-profile';
import { CommunityDetailsPage } from '../community-details/community-details';

@Component({ selector: 'page-game-details', templateUrl: 'game-details.html' })
export class GameDetailsPage implements OnDestroy {
  game: Game;
  me: UserProfile;
  notFound = false;
  busy = false;
  private subs: Subscription[] = [];

  constructor(private nav: NavController, params: NavParams, private auth: AuthProvider,
    private data: DataProvider, private ui: UiProvider) {
    const id = params.get('id');
    this.subs.push(this.auth.profile$.subscribe(p => this.me = p));
    this.subs.push(this.data.watchGame(id).subscribe(g => {
      this.game = g; this.notFound = !g;
    }, e => this.ui.toast(AuthProvider.message(e), 'error')));
  }
  ngOnDestroy() { this.subs.forEach(s => s.unsubscribe()); }

  get auth_uid() { return this.auth.uid; }
  get joined() { return !!this.game && this.game.playerIds.indexOf(this.auth.uid) > -1; }
  get isHost() { return !!this.game && this.game.hostId === this.auth.uid; }
  get full() { return !!this.game && spotsLeft(this.game) === 0; }
  get over() { return !!this.game && toDate(this.game.startAt).getTime() < Date.now() - 2 * 3600 * 1000; }
  get pct() { return this.game ? Math.min(100, (this.game.playerIds.length / this.game.maxPlayers) * 100) : 0; }
  get day() { return gameDay(this.game.startAt); }
  get time() { return gameTime(this.game.startAt) + ' · ' + this.game.durationMin + ' min'; }
  get price() { return priceLabel(this.game.price); }
  get distance() { return this.me ? areaDistance(this.me.area, this.game.area) : 0; }

  async toggleJoin() {
    if (this.busy) { return; }
    if (this.joined && !(await this.ui.confirm('Leave game', 'Free up your spot in ' + this.game.title + '?', 'Leave', true))) { return; }
    this.busy = true;
    try {
      if (this.joined) { await this.data.leaveGame(this.game.id); this.ui.toast('You left the game', 'info'); }
      else { await this.data.joinGame(this.game.id); this.ui.toast("You're in! See you on the pitch 🎉", 'success'); }
    } catch (e) { this.ui.toast(AuthProvider.message(e), 'error'); }
    finally { this.busy = false; }
  }

  async cancel() {
    if (!(await this.ui.confirm('Cancel game', 'All players will be notified. This cannot be undone.', 'Cancel game', true))) { return; }
    try {
      await this.data.cancelGame(this.game);
      this.ui.toast('Game cancelled', 'info');
      this.nav.pop();
    } catch (e) { this.ui.toast(AuthProvider.message(e), 'error'); }
  }

  async share() {
    const text = this.game.title + ' · ' + this.day + ' ' + gameTime(this.game.startAt) + ' · ' + this.game.venue + ' — join me on PlayAT!';
    const nav: any = navigator;
    try {
      if (nav.share) { await nav.share({ title: this.game.title, text }); return; }
      if (nav.clipboard) { await nav.clipboard.writeText(text); this.ui.toast('Game details copied', 'success'); return; }
    } catch (e) { return; }
    this.ui.alert('Share', text);
  }

  openPlayer(uid: string) {
    if (uid === this.auth.uid) { this.nav.parent ? this.nav.parent.select(4) : null; return; }
    this.nav.push(PlayerProfilePage, { uid });
  }
  openCommunity() { this.nav.push(CommunityDetailsPage, { id: this.game.communityId }); }
}
