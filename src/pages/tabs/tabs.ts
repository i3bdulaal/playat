import { Component, ViewChild } from '@angular/core';
import { ActionSheetController, App, Tabs } from 'ionic-angular';
import { HomePage } from '../home/home';
import { DiscoverPage } from '../discover/discover';
import { CommunityPage } from '../community/community';
import { ProfilePage } from '../profile/profile';
import { CreateGamePage } from '../create-game/create-game';
import { CreatePostPage } from '../create-post/create-post';
import { CreateCommunityPage } from '../create-community/create-community';

@Component({ selector: 'page-tabs', templateUrl: 'tabs.html' })
export class TabsPage {
  @ViewChild('tabs') tabs: Tabs;
  home = HomePage;
  discover = DiscoverPage;
  community = CommunityPage;
  profile = ProfilePage;
  private lastIndex = 0;

  constructor(private actionSheetCtrl: ActionSheetController, private app: App) { }

  onChange(tab: any) {
    if (tab && tab.index !== 2) { this.lastIndex = tab.index; }
  }

  /** The centre "+" button: shows an action sheet and keeps the previous tab selected. */
  create() {
    setTimeout(() => this.tabs.select(this.lastIndex), 0);
    const root = this.app.getRootNavs()[0];
    this.actionSheetCtrl.create({
      title: 'Create',
      cssClass: 'create-sheet',
      buttons: [
        { text: 'Create Post', icon: 'create', handler: () => { root.push(CreatePostPage); } },
        { text: 'Create Game', icon: 'calendar', handler: () => { root.push(CreateGamePage); } },
        { text: 'Create Community', icon: 'people', handler: () => { root.push(CreateCommunityPage); } },
        { text: 'Cancel', role: 'cancel', icon: 'close' }
      ]
    }).present();
  }
}
