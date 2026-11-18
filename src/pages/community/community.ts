import { Component, OnDestroy } from '@angular/core';
import { NavController } from 'ionic-angular';
import { Subscription } from 'rxjs/Subscription';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { AREAS, Community, Post, SPORTS, UserProfile } from '../../models/models';
import { communityMatch, sportInfo } from '../../providers/utils';
import { CreatePostPage } from '../create-post/create-post';
import { CreateCommunityPage } from '../create-community/create-community';
import { CommunityDetailsPage } from '../community-details/community-details';
import { GameDetailsPage } from '../game-details/game-details';
import { PlayerProfilePage } from '../player-profile/player-profile';

@Component({ selector: 'page-community', templateUrl: 'community.html' })
export class CommunityPage implements OnDestroy {
  segment: 'feed' | 'communities' = 'feed';
  feedMode: 'following' | 'everyone' = 'following';
  sports = SPORTS;
  areas = AREAS;
  sport = '';
  area = '';
  query = '';
  posts: Post[] = [];
  communities: Community[] = [];
  me: UserProfile;
  loading = true;
  private subs: Subscription[] = [];

  constructor(private nav: NavController, private auth: AuthProvider, private data: DataProvider,
    private ui: UiProvider) { }

  ionViewDidLoad() {
    this.subs.push(this.auth.profile$.subscribe(p => this.me = p));
    this.subs.push(this.data.watchPosts().subscribe(p => { this.posts = p; this.loading = false; },
      e => { this.loading = false; this.ui.toast(AuthProvider.message(e), 'error'); }));
    this.subs.push(this.data.watchCommunities().subscribe(c => this.communities = c, () => { }));
  }
  ngOnDestroy() { this.subs.forEach(s => s.unsubscribe()); }

  get feed(): Post[] {
    if (this.feedMode === 'everyone' || !this.me) { return this.posts; }
    const ids = (this.me.followingIds || []).concat([this.me.uid]);
    const mine = (this.me.sports || []);
    const memberOf = this.communities.filter(c => (c.memberIds || []).indexOf(this.me.uid) > -1).map(c => c.id);
    void mine;
    return this.posts.filter(p => ids.indexOf(p.authorId) > -1 || memberOf.indexOf(p.communityId) > -1);
  }

  /** Communities the user is not in, ranked by the simulated match score. */
  get recommended() {
    if (!this.me) { return []; }
    return this.communities
      .filter(c => (c.memberIds || []).indexOf(this.me.uid) === -1 && (c.pendingIds || []).indexOf(this.me.uid) === -1)
      .map(c => ({ c, m: communityMatch(c, this.me) }))
      .sort((a, b) => b.m.score - a.m.score).slice(0, 5);
  }

  get filtered(): Community[] {
    const t = this.query.trim().toLowerCase();
    return this.communities.filter(c =>
      (!this.sport || c.sport === this.sport) && (!this.area || c.area === this.area) &&
      (!t || (c.name + ' ' + c.description + ' ' + c.area).toLowerCase().indexOf(t) > -1));
  }

  emoji(s: string) { return sportInfo(s).emoji; }
  isMember(c: Community) { return (c.memberIds || []).indexOf(this.auth.uid) > -1; }
  isPending(c: Community) { return (c.pendingIds || []).indexOf(this.auth.uid) > -1; }

  async join(c: Community, ev: Event) {
    ev.stopPropagation();
    try {
      if (this.isMember(c) || this.isPending(c)) { await this.data.leaveCommunity(c); return; }
      await this.data.joinCommunity(c);
      this.ui.toast(c.isPrivate ? 'Request sent to the organiser' : 'You joined ' + c.name, 'success');
    } catch (e) { this.ui.toast(AuthProvider.message(e), 'error'); }
  }

  newPost() { this.nav.push(CreatePostPage); }
  newCommunity() { this.nav.push(CreateCommunityPage); }
  openCommunity(c: Community) { this.nav.push(CommunityDetailsPage, { id: c.id }); }
  openCommunityOfPost(p: Post) { if (p.communityId) { this.nav.push(CommunityDetailsPage, { id: p.communityId }); } }
  openGame(id: string) { this.nav.push(GameDetailsPage, { id }); }
  openAuthor(p: Post) {
    if (p.authorId === this.auth.uid) { this.nav.parent.select(4); } else { this.nav.push(PlayerProfilePage, { uid: p.authorId }); }
  }
}
