import { Component, OnDestroy } from '@angular/core';
import { NavController } from 'ionic-angular';
import { Subscription } from 'rxjs/Subscription';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { AppNotification } from '../../models/models';
import { timeAgo } from '../../providers/utils';
import { GameDetailsPage } from '../game-details/game-details';
import { CommunityDetailsPage } from '../community-details/community-details';
import { PlayerProfilePage } from '../player-profile/player-profile';

const ICONS: { [k: string]: string } = {
  join: 'person-add', leave: 'exit', follow: 'person-add', like: 'heart', comment: 'chatbubbles', community: 'people', info: 'information-circle',
  attendance: 'checkmark-circle', rating: 'star'
};

@Component({ selector: 'page-notifications', templateUrl: 'notifications.html' })
export class NotificationsPage implements OnDestroy {
  items: AppNotification[] = [];
  loading = true;
  private sub: Subscription;

  constructor(private nav: NavController, private auth: AuthProvider, private data: DataProvider, private ui: UiProvider) {
    this.sub = this.data.watchNotifications(this.auth.uid).subscribe(
      n => { this.items = n; this.loading = false; },
      e => { this.loading = false; this.ui.toast(AuthProvider.message(e), 'error'); });
  }
  ngOnDestroy() { if (this.sub) { this.sub.unsubscribe(); } }

  get unread() { return this.items.filter(i => !i.read).length; }
  icon(n: AppNotification) { return ICONS[n.type] || 'notifications'; }
  ago(n: AppNotification) { return n.createdAt ? timeAgo(n.createdAt) : 'now'; }

  markAll() { this.data.markAllRead(this.auth.uid, this.items).catch(() => { }); }

  remove(n: AppNotification, ev: Event) {
    ev.stopPropagation();
    this.data.deleteNotification(this.auth.uid, n.id).catch(e => this.ui.toast(AuthProvider.message(e), 'error'));
  }

  async clearAll() {
    if (!(await this.ui.confirm('Delete all notifications', 'All your notifications will be removed permanently.', 'Delete all', true))) { return; }
    this.data.clearNotifications(this.auth.uid).catch(e => this.ui.toast(AuthProvider.message(e), 'error'));
  }

  open(n: AppNotification) {
    this.data.markAllRead(this.auth.uid, [n]).catch(() => { });
    if (!n.link) { return; }
    if (n.link.page === 'game') { this.nav.push(GameDetailsPage, { id: n.link.id }); }
    else if (n.link.page === 'community') { this.nav.push(CommunityDetailsPage, { id: n.link.id }); }
    else if (n.link.page === 'player') { this.nav.push(PlayerProfilePage, { uid: n.link.id }); }
    else if (n.link.page === 'profile' && this.nav.parent) {
      // my own profile lives in the Profile tab
      const tabs: any = this.nav.parent;
      this.nav.popToRoot().then(() => tabs.select(4));
    }
  }
}
