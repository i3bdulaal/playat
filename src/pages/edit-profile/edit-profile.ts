import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { AREAS, LEVELS, Level, SPORTS, Sport } from '../../models/models';
import { slugHandle } from '../../providers/utils';

@Component({ selector: 'page-edit-profile', templateUrl: 'edit-profile.html' })
export class EditProfilePage {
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

  constructor(private nav: NavController, private auth: AuthProvider, private data: DataProvider, private ui: UiProvider) {
    const p = this.auth.profile;
    if (p) {
      this.name = p.name; this.handle = p.handle; this.bio = p.bio || ''; this.area = p.area;
      this.level = p.level; this.selected = (p.sports || []).slice();
    }
  }

  toggle(s: Sport) {
    const i = this.selected.indexOf(s);
    if (i > -1) { this.selected.splice(i, 1); } else { this.selected.push(s); }
  }

  async save() {
    this.submitted = true;
    if (this.name.trim().length < 2 || this.busy) { return; }
    if (!this.selected.length) { this.ui.toast('Pick at least one sport.', 'error'); return; }
    this.busy = true;
    try {
      await this.data.updateProfile({
        name: this.name.trim(), handle: slugHandle(this.handle) , bio: this.bio.trim(),
        area: this.area, level: this.level, sports: this.selected
      });
      this.ui.toast('Profile saved', 'success');
      this.nav.pop();
    } catch (e) { this.ui.toast(AuthProvider.message(e), 'error'); }
    finally { this.busy = false; }
  }
}
