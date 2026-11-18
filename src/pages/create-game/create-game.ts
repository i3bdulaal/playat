import { Component, OnDestroy } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { Subscription } from 'rxjs/Subscription';
import moment from 'moment';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { AREAS, Community, LEVELS, Level, PRICES, SPORTS, Sport, Venue } from '../../models/models';
import { GameDetailsPage } from '../game-details/game-details';
import firebase from 'firebase/app';

@Component({ selector: 'page-create-game', templateUrl: 'create-game.html' })
export class CreateGamePage implements OnDestroy {
  sports = SPORTS;
  levels = LEVELS;
  areas = AREAS;
  prices = PRICES;
  durations = [60, 90, 120];

  sport: Sport = 'Football';
  title = '';
  date = moment().add(1, 'day').format('YYYY-MM-DD');
  time = '20:00';
  minDate = moment().format('YYYY-MM-DD');
  maxDate = moment().add(1, 'year').format('YYYY-MM-DD');
  venue = '';
  area = 'Manama';
  level: Level = 'Intermediate';
  price = 3;
  duration = 90;
  maxPlayers = 10;
  description = '';
  communityId = '';
  venues: Venue[] = [];
  myCommunities: Community[] = [];
  submitted = false;
  busy = false;
  private subs: Subscription[] = [];

  constructor(private nav: NavController, params: NavParams, private auth: AuthProvider,
    private data: DataProvider, private ui: UiProvider) {
    const me = this.auth.profile;
    if (me) { this.area = me.area; this.level = me.level; if (me.sports.length) { this.sport = me.sports[0]; } }
    if (params.get('communityId')) { this.communityId = params.get('communityId'); }
    this.subs.push(this.data.watchVenues().subscribe(v => this.venues = v, () => { }));
    this.subs.push(this.data.watchCommunities().subscribe(c => {
      this.myCommunities = c.filter(x => (x.memberIds || []).indexOf(this.auth.uid) > -1);
    }, () => { }));
    this.title = this.sport + ' game';
  }
  ngOnDestroy() { this.subs.forEach(s => s.unsubscribe()); }

  get suggestedVenues() { return this.venues.filter(v => v.sport === this.sport).slice(0, 4); }
  pickVenue(v: Venue) { this.venue = v.name; this.area = v.area; }
  pickSport(s: Sport) {
    if (!this.title || this.title === this.sport + ' game') { this.title = s + ' game'; }
    this.sport = s;
  }
  step(d: number) { this.maxPlayers = Math.max(2, Math.min(40, this.maxPlayers + d)); }

  get startDate(): Date { return moment(this.date + ' ' + this.time, 'YYYY-MM-DD HH:mm').toDate(); }
  get invalid() {
    return !this.title.trim() || !this.venue.trim() || !this.date || !this.time || this.startDate.getTime() < Date.now();
  }

  async publish() {
    this.submitted = true;
    if (this.invalid || this.busy) {
      if (this.startDate.getTime() < Date.now()) { this.ui.toast('Pick a date and time in the future.', 'error'); }
      return;
    }
    this.busy = true;
    try {
      const community = this.myCommunities.filter(c => c.id === this.communityId)[0];
      const id = await this.data.createGame({
        sport: this.sport, title: this.title.trim(), startAt: firebase.firestore.Timestamp.fromDate(this.startDate),
        durationMin: this.duration, area: this.area, venue: this.venue.trim(), level: this.level,
        price: this.price, maxPlayers: this.maxPlayers, description: this.description.trim(),
        communityId: community ? community.id : '', communityName: community ? community.name : ''
      });
      this.ui.toast('Game published 🎉', 'success');
      // replace this page with the new game
      await this.nav.push(GameDetailsPage, { id });
      this.nav.remove(this.nav.length() - 2, 1);
    } catch (e) {
      this.ui.toast(AuthProvider.message(e), 'error');
    } finally { this.busy = false; }
  }
}
