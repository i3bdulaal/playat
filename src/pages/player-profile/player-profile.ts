import { Component, OnDestroy } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { Subscription } from 'rxjs/Subscription';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { Game, Post, UserProfile } from '../../models/models';
import { gameEnded, toDate } from '../../providers/utils';
import { GameDetailsPage } from '../game-details/game-details';
import { CommunityDetailsPage } from '../community-details/community-details';
import { FollowListPage } from '../follow-list/follow-list';

@Component({ selector: 'page-player-profile', templateUrl: 'player-profile.html' })
export class PlayerProfilePage implements OnDestroy {
  user: UserProfile;
  me: UserProfile;
  notFound = false;
  posts: Post[] = [];
  games: Game[] = [];
  busy = false;
  private subs: Subscription[] = [];

  constructor(private nav: NavController, params: NavParams, private auth: AuthProvider,
    private data: DataProvider, private ui: UiProvider) {
    const uid = params.get('uid');
    this.subs.push(this.auth.profile$.subscribe(p => this.me = p));
    this.subs.push(this.data.watchUser(uid).subscribe(u => {
      this.user = u ? ({ ...u, uid } as UserProfile) : null; this.notFound = !u;
    }, e => this.ui.toast(AuthProvider.message(e), 'error')));
    this.subs.push(this.data.watchUserPosts(uid).subscribe(
      p => this.posts = p.sort((a, b) => toDate(b.createdAt).getTime() - toDate(a.createdAt).getTime()), () => { }));
    this.subs.push(this.data.watchMyGames(uid).subscribe(g => this.games = g, () => { }));
  }
  ngOnDestroy() { this.subs.forEach(s => s.unsubscribe()); }

  get following() { return !!this.me && !!this.user && (this.me.followingIds || []).indexOf(this.user.uid) > -1; }
  get upcoming() { return this.games.filter(g => !gameEnded(g)); }

  async toggleFollow() {
    if (this.busy) { return; }
    this.busy = true;
    try { this.following ? await this.data.unfollow(this.user) : await this.data.follow(this.user); }
    catch (e) { this.ui.toast(AuthProvider.message(e), 'error'); }
    finally { this.busy = false; }
  }

  openFollows(mode: 'followers' | 'following') { this.nav.push(FollowListPage, { uid: this.user.uid, mode }); }
  openGame(g: Game | string) { this.nav.push(GameDetailsPage, { id: typeof g === 'string' ? g : g.id }); }
  openCommunity(p: Post) { if (p.communityId) { this.nav.push(CommunityDetailsPage, { id: p.communityId }); } }
}
