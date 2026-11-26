import { Component, OnDestroy } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { Subscription } from 'rxjs/Subscription';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { UserProfile } from '../../models/models';
import { PlayerProfilePage } from '../player-profile/player-profile';

/** The people who follow a player, or the people that player follows. */
@Component({ selector: 'page-follow-list', templateUrl: 'follow-list.html' })
export class FollowListPage implements OnDestroy {
  mode: 'followers' | 'following';
  users: UserProfile[] = [];
  loading = true;
  private subs: Subscription[] = [];
  private key: string = null;

  constructor(private nav: NavController, params: NavParams, private auth: AuthProvider,
    private data: DataProvider, private ui: UiProvider) {
    const uid = params.get('uid');
    this.mode = params.get('mode');
    const fail = (e: any) => { this.loading = false; this.ui.toast(AuthProvider.message(e), 'error'); };
    if (this.mode === 'followers') {
      this.subs.push(this.data.watchFollowers(uid).subscribe(u => this.show(u), fail));
    } else {
      this.subs.push(this.data.watchUser(uid).subscribe(u => {
        const ids = (u && u.followingIds) || [];
        if (ids.join() === this.key) { return; }
        this.key = ids.join();
        this.data.getUsers(ids, ids.length).then(list => this.show(list), fail);
      }, fail));
    }
  }
  ngOnDestroy() { this.subs.forEach(s => s.unsubscribe()); }

  private show(list: UserProfile[]) {
    this.users = list.map(u => ({ ...u, uid: u.uid || (u as any).id }))
      .sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    this.loading = false;
  }

  get title() { return this.mode === 'followers' ? 'Followers' : 'Following'; }
  isMe(u: UserProfile) { return u.uid === this.auth.uid; }

  open(u: UserProfile) {
    if (!this.isMe(u)) { this.nav.push(PlayerProfilePage, { uid: u.uid }); return; }
    // my own profile lives in the Profile tab
    if (this.nav.parent) { this.nav.parent.select(4); } else { this.nav.popToRoot(); }
  }
}
