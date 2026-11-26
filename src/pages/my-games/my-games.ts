import { Component, OnDestroy } from '@angular/core';
import { NavController } from 'ionic-angular';
import { Subscription } from 'rxjs/Subscription';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { Game, RatingMap } from '../../models/models';
import { gameBadge, gameEnded, ratingMap, toDate } from '../../providers/utils';
import { GameDetailsPage } from '../game-details/game-details';
import { CreateGamePage } from '../create-game/create-game';

@Component({ selector: 'page-my-games', templateUrl: 'my-games.html' })
export class MyGamesPage implements OnDestroy {
  segment: 'upcoming' | 'hosting' | 'past' = 'upcoming';
  joined: Game[] = [];
  hosted: Game[] = [];
  loading = true;
  private mine: RatingMap = null;
  private subs: Subscription[] = [];

  constructor(private nav: NavController, private auth: AuthProvider, private data: DataProvider, private ui: UiProvider) {
    const uid = this.auth.uid;
    const err = (e: any) => { this.loading = false; this.ui.toast(AuthProvider.message(e), 'error'); };
    this.subs.push(this.data.watchMyGames(uid).subscribe(g => { this.joined = g; this.loading = false; }, err));
    this.subs.push(this.data.watchMyRatings().subscribe(r => this.mine = ratingMap(r), () => { }));
    this.subs.push(this.data.watchHostedGames(uid).subscribe(g => this.hosted = g, () => { }));
  }
  ngOnDestroy() { this.subs.forEach(s => s.unsubscribe()); }

  private byDate(a: Game, b: Game) { return toDate(a.startAt).getTime() - toDate(b.startAt).getTime(); }

  get upcoming() { return this.joined.filter(g => !gameEnded(g)).sort(this.byDate); }
  get hosting() { return this.hosted.filter(g => !gameEnded(g)).sort(this.byDate); }
  get past() { return this.joined.filter(g => gameEnded(g)).sort((a, b) => this.byDate(b, a)); }
  get list() { return this.segment === 'upcoming' ? this.upcoming : this.segment === 'hosting' ? this.hosting : this.past; }

  status(g: Game) { return g.hostId === this.auth.uid ? 'Hosting' : 'Joined'; }
  badge(g: Game) { return gameBadge(g, this.auth.uid, this.mine); }
  open(g: Game) { this.nav.push(GameDetailsPage, { id: g.id }); }
  host() { this.nav.push(CreateGamePage); }
}
