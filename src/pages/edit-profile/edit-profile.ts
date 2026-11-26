import { Component, OnDestroy } from '@angular/core';
import { NavController } from 'ionic-angular';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { AREAS, LEVELS, Level, SPORTS, Sport } from '../../models/models';
import { cleanHandle } from '../../providers/utils';
import { HANDLE_TAKEN } from '../../providers/handles';

@Component({ selector: 'page-edit-profile', templateUrl: 'edit-profile.html' })
export class EditProfilePage implements OnDestroy {
  sports = SPORTS;
  levels = LEVELS;
  areas = AREAS;
  name = '';
  handle = '';
  bio = '';
  area = 'Manama';
  level: Level = 'Intermediate';
  selected: Sport[] = [];
  busy = false;
  submitted = false;
  handleState: '' | 'invalid' | 'checking' | 'free' | 'taken' = '';
  private timer: any;
  private checkNo = 0;

  constructor(private nav: NavController, private auth: AuthProvider, private data: DataProvider, private ui: UiProvider) {
    const p = this.auth.profile;
    if (p) {
      this.name = p.name; this.handle = p.handle; this.bio = p.bio || ''; this.area = p.area;
      this.level = p.level; this.selected = (p.sports || []).slice();
    }
  }

  ngOnDestroy() { clearTimeout(this.timer); this.checkNo++; }

  get cleanedHandle() { return cleanHandle(this.handle); }

  /** Live availability check while the player types. */
  checkHandle() {
    clearTimeout(this.timer);
    const handle = this.cleanedHandle;
    const no = ++this.checkNo;
    const current = this.auth.profile ? this.auth.profile.handle : '';
    if (handle === current) { this.handleState = ''; return; }
    if (handle.length < 3) { this.handleState = 'invalid'; return; }
    this.handleState = 'checking';
    this.timer = setTimeout(() => this.data.isHandleTaken(handle)
      .then(taken => { if (no === this.checkNo) { this.handleState = taken ? 'taken' : 'free'; } })
      .catch(() => { if (no === this.checkNo) { this.handleState = ''; } }), 400);
  }

  toggle(s: Sport) {
    const i = this.selected.indexOf(s);
    if (i > -1) { this.selected.splice(i, 1); } else { this.selected.push(s); }
  }

  async save() {
    this.submitted = true;
    if (this.name.trim().length < 2 || this.busy) { return; }
    if (!this.selected.length) { this.ui.toast('Pick at least one sport.', 'error'); return; }
    const handle = this.cleanedHandle;
    if (handle.length < 3) { this.handleState = 'invalid'; this.ui.toast('Username needs at least 3 English letters or numbers.', 'error'); return; }
    this.busy = true;
    try {
      await this.data.updateProfile({
        name: this.name.trim(), handle, bio: this.bio.trim(),
        area: this.area, level: this.level, sports: this.selected
      });
      this.ui.toast('Profile saved', 'success');
      this.nav.pop();
    } catch (e) {
      if (e.message === HANDLE_TAKEN) { this.handleState = 'taken'; }
      this.ui.toast(AuthProvider.message(e), 'error');
    }
    finally { this.busy = false; }
  }
}
