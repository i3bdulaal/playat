import { Component, OnDestroy } from '@angular/core';
import { ActionSheetController, NavController } from 'ionic-angular';
import { Subscription } from 'rxjs/Subscription';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { Game, Post, RatingMap, UserProfile } from '../../models/models';
import { gameBadge, gameEnded, ratingMap, toDate } from '../../providers/utils';
import { MyGamesPage } from '../my-games/my-games';
import { EditProfilePage } from '../edit-profile/edit-profile';
import { SettingsPage } from '../settings/settings';
import { FollowListPage } from '../follow-list/follow-list';
import { GameDetailsPage } from '../game-details/game-details';
import { CommunityDetailsPage } from '../community-details/community-details';

@Component({ selector: 'page-profile', templateUrl: 'profile.html' })
export class ProfilePage implements OnDestroy {
  me: UserProfile;
  segment: 'posts' | 'history' = 'posts';
  posts: Post[] = [];
  games: Game[] = [];
  private mine: RatingMap = null;
  private subs: Subscription[] = [];

  constructor(private nav: NavController, private auth: AuthProvider, private data: DataProvider,
    private ui: UiProvider, private actionSheetCtrl: ActionSheetController) { }

  ionViewDidLoad() {
    this.subs.push(this.auth.profile$.subscribe(p => this.me = p));
    const uid = this.auth.uid;
    this.subs.push(this.data.watchUserPosts(uid).subscribe(
      p => this.posts = p.sort((a, b) => toDate(b.createdAt).getTime() - toDate(a.createdAt).getTime()), () => { }));
    this.subs.push(this.data.watchMyGames(uid).subscribe(g => this.games = g, () => { }));
    this.subs.push(this.data.watchMyRatings().subscribe(r => this.mine = ratingMap(r), () => { }));
  }
  ngOnDestroy() { this.subs.forEach(s => s.unsubscribe()); }

  get past(): Game[] {
    return this.games.filter(g => gameEnded(g))
      .sort((a, b) => toDate(b.startAt).getTime() - toDate(a.startAt).getTime());
  }

  badge(g: Game) { return gameBadge(g, this.auth.uid, this.mine); }
  openMyGames() { this.nav.push(MyGamesPage); }
  edit() { this.nav.push(EditProfilePage); }
  settings() { this.nav.push(SettingsPage); }
  openGame(g: Game | string) { this.nav.push(GameDetailsPage, { id: typeof g === 'string' ? g : g.id }); }
  openCommunity(p: Post) { if (p.communityId) { this.nav.push(CommunityDetailsPage, { id: p.communityId }); } }

  openFollows(mode: 'followers' | 'following') { this.nav.push(FollowListPage, { uid: this.auth.uid, mode }); }

  /** Avatar tap: pick a photo straight away, or offer change / remove when there is one. */
  photoMenu(file: HTMLInputElement) {
    if (!this.me || !this.me.photoURL) { file.click(); return; }
    this.actionSheetCtrl.create({
      title: 'Profile photo',
      buttons: [
        { text: 'Change photo', icon: 'camera', handler: () => { file.click(); } },
        { text: 'Remove photo', icon: 'trash', role: 'destructive', handler: () => { this.removePhoto(); } },
        { text: 'Cancel', role: 'cancel', icon: 'close' }
      ]
    }).present();
  }

  private async removePhoto() {
    if (!(await this.ui.confirm('Remove photo', 'Go back to the default avatar?', 'Remove', true))) { return; }
    this.ui.showLoading('Removing photo…');
    try {
      await this.data.removeProfilePhoto();
      this.ui.toast('Profile photo removed', 'success');
    } catch (e) {
      this.ui.toast(AuthProvider.message(e), 'error');
    } finally { this.ui.hideLoading(); }
  }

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
