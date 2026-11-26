import { Component, OnDestroy } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { Subscription } from 'rxjs/Subscription';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { Community, Game, Post, UserProfile } from '../../models/models';
import { gameEnded, sportInfo, toDate } from '../../providers/utils';
import { GameDetailsPage } from '../game-details/game-details';
import { PlayerProfilePage } from '../player-profile/player-profile';
import { CreateGamePage } from '../create-game/create-game';
import { CreatePostPage } from '../create-post/create-post';

@Component({ selector: 'page-community-details', templateUrl: 'community-details.html' })
export class CommunityDetailsPage implements OnDestroy {
  community: Community;
  notFound = false;
  segment: 'posts' | 'games' | 'members' = 'posts';
  posts: Post[] = [];
  games: Game[] = [];
  members: UserProfile[] = [];
  pending: UserProfile[] = [];
  busy = false;
  private subs: Subscription[] = [];
  private memberKey = '';

  constructor(private nav: NavController, params: NavParams, private auth: AuthProvider,
    private data: DataProvider, private ui: UiProvider) {
    const id = params.get('id');
    this.subs.push(this.data.watchCommunity(id).subscribe(c => {
      this.community = c; this.notFound = !c;
      if (c) { this.loadMembers(c); }
    }, e => this.ui.toast(AuthProvider.message(e), 'error')));
    this.subs.push(this.data.watchCommunityPosts(id).subscribe(
      p => this.posts = p.sort((a, b) => toDate(b.createdAt).getTime() - toDate(a.createdAt).getTime()), () => { }));
    this.subs.push(this.data.watchCommunityGames(id).subscribe(
      g => this.games = g.sort((a, b) => {
        // upcoming games first (soonest on top), then finished ones (latest on top)
        const done = Number(gameEnded(a)) - Number(gameEnded(b));
        const diff = toDate(a.startAt).getTime() - toDate(b.startAt).getTime();
        return done || (gameEnded(a) ? -diff : diff);
      }), () => { }));
  }
  ngOnDestroy() { this.subs.forEach(s => s.unsubscribe()); }

  private async loadMembers(c: Community) {
    const key = (c.memberIds || []).join() + '|' + (c.pendingIds || []).join();
    if (key === this.memberKey) { return; }
    this.memberKey = key;
    try {
      this.members = await this.data.getUsers(c.memberIds || []);
      this.pending = await this.data.getUsers(c.pendingIds || []);
    } catch (e) { /* members are optional */ }
  }

  get emoji() { return sportInfo(this.community.sport).emoji; }
  get isMember() { return !!this.community && (this.community.memberIds || []).indexOf(this.auth.uid) > -1; }
  get isPending() { return !!this.community && (this.community.pendingIds || []).indexOf(this.auth.uid) > -1; }
  get isOwner() { return !!this.community && this.community.ownerId === this.auth.uid; }
  /** Private communities hide posts/games/members from non-members. */
  get locked() { return !!this.community && this.community.isPrivate && !this.isMember; }
  get btnText() {
    return this.isMember ? 'Joined · Leave' : this.isPending ? 'Request sent · Cancel' : this.community.isPrivate ? 'Request access' : 'Join community';
  }

  async toggle() {
    if (this.busy) { return; }
    if (this.isMember && !(await this.ui.confirm('Leave community', 'Leave ' + this.community.name + '?', 'Leave', true))) { return; }
    this.busy = true;
    try {
      if (this.isMember || this.isPending) { await this.data.leaveCommunity(this.community); }
      else {
        await this.data.joinCommunity(this.community);
        this.ui.toast(this.community.isPrivate ? 'Request sent to the organiser' : 'Welcome to ' + this.community.name, 'success');
      }
    } catch (e) { this.ui.toast(AuthProvider.message(e), 'error'); }
    finally { this.busy = false; }
  }

  async remove() {
    if (this.busy) { return; }
    const c = this.community;
    if (!(await this.ui.confirm('Delete community', 'Delete ' + c.name + '? All members will be removed. Posts and games stay, without the community. This cannot be undone.', 'Delete', true))) { return; }
    this.busy = true;
    try {
      await this.data.deleteCommunity(c);
      this.ui.toast('Community deleted', 'info');
      this.nav.pop();
    } catch (e) { this.ui.toast(AuthProvider.message(e), 'error'); }
    finally { this.busy = false; }
  }

  async approve(u: UserProfile) {
    try { await this.data.approveMember(this.community, u.uid); this.memberKey = ''; } catch (e) { this.ui.toast(AuthProvider.message(e), 'error'); }
  }
  async decline(u: UserProfile) {
    try { await this.data.declineMember(this.community, u.uid); this.memberKey = ''; } catch (e) { this.ui.toast(AuthProvider.message(e), 'error'); }
  }

  hostGame() { this.nav.push(CreateGamePage, { communityId: this.community.id }); }
  newPost() { this.nav.push(CreatePostPage, { communityId: this.community.id }); }
  openGame(g: Game | string) { this.nav.push(GameDetailsPage, { id: typeof g === 'string' ? g : g.id }); }
  openPlayer(uid: string) { if (uid !== this.auth.uid) { this.nav.push(PlayerProfilePage, { uid }); } }
}
