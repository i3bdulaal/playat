import { Component, OnDestroy } from '@angular/core';
import { NavController } from 'ionic-angular';
import { Subscription } from 'rxjs/Subscription';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { Game, Post, UserProfile } from '../../models/models';
import { toDate } from '../../providers/utils';
import { MyGamesPage } from '../my-games/my-games';
import { EditProfilePage } from '../edit-profile/edit-profile';
import { SettingsPage } from '../settings/settings';
import { GameDetailsPage } from '../game-details/game-details';
import { CommunityDetailsPage } from '../community-details/community-details';

@Component({ selector: 'page-profile', templateUrl: 'profile.html' })
export class ProfilePage implements OnDestroy {
  me: UserProfile;
  segment: 'posts' | 'history' = 'posts';
  posts: Post[] = [];
  games: Game[] = [];
  private subs: Subscription[] = [];

  constructor(private nav: NavController, private auth: AuthProvider, private data: DataProvider,
    private ui: UiProvider) { }

  ionViewDidLoad() {
    this.subs.push(this.auth.profile$.subscribe(p => this.me = p));
    const uid = this.auth.uid;
    this.subs.push(this.data.watchUserPosts(uid).subscribe(
      p => this.posts = p.sort((a, b) => toDate(b.createdAt).getTime() - toDate(a.createdAt).getTime()), () => { }));
    this.subs.push(this.data.watchMyGames(uid).subscribe(g => this.games = g, () => { }));
  }
  ngOnDestroy() { this.subs.forEach(s => s.unsubscribe()); }

  get past(): Game[] {
    const now = Date.now();
    return this.games.filter(g => toDate(g.startAt).getTime() < now)
      .sort((a, b) => toDate(b.startAt).getTime() - toDate(a.startAt).getTime());
  }

  openMyGames() { this.nav.push(MyGamesPage); }
  edit() { this.nav.push(EditProfilePage); }
  settings() { this.nav.push(SettingsPage); }
  openGame(g: Game | string) { this.nav.push(GameDetailsPage, { id: typeof g === 'string' ? g : g.id }); }
  openCommunity(p: Post) { if (p.communityId) { this.nav.push(CommunityDetailsPage, { id: p.communityId }); } }

  async changePhoto(ev: any) {
    const file: File = ev.target.files && ev.target.files[0];
    ev.target.value = '';
    if (!file) { return; }
    this.ui.showLoading('Uploading photo…');
    try {
      const url = await this.data.uploadImage('avatars/' + this.auth.uid + '.jpg', file, 512);
      await this.data.updateProfile({ photoURL: url });
      this.ui.toast('Profile photo updated', 'success');
    } catch (e) {
      this.ui.toast(AuthProvider.message(e), 'error');
    } finally { this.ui.hideLoading(); }
  }
}
