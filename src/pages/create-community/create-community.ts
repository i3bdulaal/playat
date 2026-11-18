import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { AREAS, LEVELS, Level, SPORTS, Sport } from '../../models/models';
import { CommunityDetailsPage } from '../community-details/community-details';

@Component({ selector: 'page-create-community', templateUrl: 'create-community.html' })
export class CreateCommunityPage {
  sports = SPORTS;
  levels = LEVELS;
  areas = AREAS;
  name = '';
  description = '';
  sport: Sport = 'Football';
  area = 'Manama';
  level: Level = 'Intermediate';
  schedule = '';
  isPrivate = false;
  submitted = false;
  busy = false;

  constructor(private nav: NavController, private auth: AuthProvider, private data: DataProvider, private ui: UiProvider) {
    const me = this.auth.profile;
    if (me) { this.area = me.area; this.level = me.level; if (me.sports.length) { this.sport = me.sports[0]; } }
  }

  async create() {
    this.submitted = true;
    if (!this.name.trim() || this.name.trim().length < 3 || this.busy) { return; }
    this.busy = true;
    try {
      const id = await this.data.createCommunity({
        name: this.name.trim(), description: this.description.trim(), sport: this.sport, area: this.area,
        level: this.level, schedule: this.schedule.trim(), isPrivate: this.isPrivate
      });
      this.ui.toast('Community created 🎉', 'success');
      await this.nav.push(CommunityDetailsPage, { id });
      this.nav.remove(this.nav.length() - 2, 1);
    } catch (e) {
      this.ui.toast(AuthProvider.message(e), 'error');
    } finally { this.busy = false; }
  }
}
