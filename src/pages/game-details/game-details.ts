import { Component, OnDestroy } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { Subscription } from 'rxjs/Subscription';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { Game, UserProfile } from '../../models/models';
import { areaDistance, gameDay, gameEnded, gameTime, priceLabel, spotsLeft } from '../../providers/utils';
import { PlayerProfilePage } from '../player-profile/player-profile';
import { CommunityDetailsPage } from '../community-details/community-details';
import { APP_URL } from '../../app/firebase.config';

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
  get over() { return !!this.game && gameEnded(this.game); }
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
    if (!this.game) { return; }
    const g = this.game;
    const url = APP_URL + '/?game=' + encodeURIComponent(g.id);
    const text = [
      g.title + ' — join me on PlayAT!',
      '🏅 ' + g.sport + ' · ' + g.level,
      '📅 ' + this.day + ' · ' + this.time,
      '📍 ' + g.venue + ', ' + g.area,
      '💰 ' + this.price,
      '👥 ' + g.playerIds.length + '/' + g.maxPlayers + ' players'
    ].join('\n');
    const nav: any = navigator;
    if (nav.share) {
      try { await nav.share({ title: g.title, text, url }); return; }
      catch (e) { if (e && e.name === 'AbortError') { return; } }
    }
    try { await nav.clipboard.writeText(text + '\n' + url); this.ui.toast('Game link and details copied', 'success'); }
    catch (e) { this.ui.alert('Share', text.replace(/\n/g, '<br>') + '<br>' + url); }
  }

  openPlayer(uid: string) {
    if (uid === this.auth.uid) { this.nav.parent ? this.nav.parent.select(4) : null; return; }
    this.nav.push(PlayerProfilePage, { uid });
  }
  openCommunity() { this.nav.push(CommunityDetailsPage, { id: this.game.communityId }); }
}
