import { Component, OnDestroy } from '@angular/core';
import { NavController, NavParams, ViewController } from 'ionic-angular';
import { Subscription } from 'rxjs/Subscription';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { Game, PlayerRef } from '../../models/models';
import { canMarkAttendance, gameWhen } from '../../providers/utils';

/** The host marks who showed up to a finished game. */
@Component({ selector: 'page-attendance', templateUrl: 'attendance.html' })
export class AttendancePage implements OnDestroy {
  game: Game;
  loading = true;
  busy = false;
  /** uid -> showed up (everybody starts as present). */
  marks: { [uid: string]: boolean } = {};
  private sub: Subscription;

  constructor(private nav: NavController, private view: ViewController, params: NavParams, private auth: AuthProvider,
    private data: DataProvider, private ui: UiProvider) {
    this.sub = this.data.watchGame(params.get('id')).subscribe(g => {
      this.game = g; this.loading = false;
      if (!g) { return; }
      g.playerIds.forEach(id => {
        if (this.marks[id] === undefined) { this.marks[id] = !g.attendance || g.attendance[id] !== false; }
      });
    }, e => { this.loading = false; this.ui.toast(AuthProvider.message(e), 'error'); });
  }
  ngOnDestroy() { if (this.sub) { this.sub.unsubscribe(); } }

  get allowed() { return !!this.game && canMarkAttendance(this.game, this.auth.uid); }
  get saved() { return !!this.game && !!this.game.attendance; }
  get when() { return gameWhen(this.game.startAt); }
  get players(): PlayerRef[] { return this.game.players.filter(p => this.game.playerIds.indexOf(p.uid) > -1); }
  get present() { return this.game.playerIds.filter(id => this.marks[id]).length; }
  get absent() { return this.game.playerIds.length - this.present; }
  get changed() {
    return !this.saved || this.game.playerIds.some(id => this.marks[id] !== (this.game.attendance[id] !== false));
  }

  isMe(p: PlayerRef) { return p.uid === this.auth.uid; }
  mark(p: PlayerRef, came: boolean) { this.marks[p.uid] = came; }
  allPresent() { this.game.playerIds.forEach(id => this.marks[id] = true); }

  async save() {
    if (this.busy || !this.allowed || !this.changed) { return; }
    const summary = this.present + ' showed up, ' + this.absent + ' no-show. This updates each player\'s reliability score.';
    if (!(await this.ui.confirm(this.saved ? 'Update attendance' : 'Save attendance', summary, 'Save'))) { return; }
    this.busy = true;
    try {
      await this.data.saveAttendance(this.game.id, { ...this.marks });
      this.ui.toast('Attendance saved', 'success');
      if (this.nav.getActive() === this.view) { this.nav.pop(); }
    } catch (e) { this.ui.toast(AuthProvider.message(e), 'error'); }
    finally { this.busy = false; }
  }
}
