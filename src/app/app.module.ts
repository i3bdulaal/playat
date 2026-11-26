import { BrowserModule } from '@angular/platform-browser';
import { ErrorHandler, NgModule } from '@angular/core';
import { IonicApp, IonicErrorHandler, IonicModule } from 'ionic-angular';
import { SplashScreen } from '@ionic-native/splash-screen';
import { StatusBar } from '@ionic-native/status-bar';
import { IonicStorageModule } from '@ionic/storage';

import { MyApp } from './app.component';

// providers
import { AuthProvider } from '../providers/auth';
import { DataProvider } from '../providers/data';
import { UiProvider } from '../providers/ui';

// shared components
import {
  AvatarComponent, SportCoverComponent, GameCardComponent, PostCardComponent,
  ProfileCardComponent, EmptyStateComponent,
  StarRatingComponent
} from '../components/components';

// pages
import { LoginPage } from '../pages/login/login';
import { RegisterPage } from '../pages/register/register';
import { ForgotPasswordPage } from '../pages/forgot-password/forgot-password';
import { TabsPage } from '../pages/tabs/tabs';
import { HomePage } from '../pages/home/home';
import { DiscoverPage } from '../pages/discover/discover';
import { CommunityPage } from '../pages/community/community';
import { ProfilePage } from '../pages/profile/profile';
import { GameDetailsPage } from '../pages/game-details/game-details';
import { MyGamesPage } from '../pages/my-games/my-games';
import { CreateGamePage } from '../pages/create-game/create-game';
import { CreatePostPage } from '../pages/create-post/create-post';
import { CreateCommunityPage } from '../pages/create-community/create-community';
import { CommunityDetailsPage } from '../pages/community-details/community-details';
import { PlayerProfilePage } from '../pages/player-profile/player-profile';
import { NotificationsPage } from '../pages/notifications/notifications';
import { CommentsPage } from '../pages/comments/comments';
import { EditProfilePage } from '../pages/edit-profile/edit-profile';
import { SettingsPage } from '../pages/settings/settings';
import { FollowListPage } from '../pages/follow-list/follow-list';
import { AttendancePage } from '../pages/attendance/attendance';
import { RatePlayersPage } from '../pages/rate-players/rate-players';

const PAGES = [
  LoginPage, RegisterPage, ForgotPasswordPage, TabsPage, HomePage, DiscoverPage, CommunityPage, ProfilePage,
  GameDetailsPage, MyGamesPage, CreateGamePage, CreatePostPage, CreateCommunityPage, CommunityDetailsPage,
  PlayerProfilePage, NotificationsPage, CommentsPage, EditProfilePage, SettingsPage, FollowListPage,
  AttendancePage, RatePlayersPage
];

@NgModule({
  declarations: [
    MyApp,
    AvatarComponent, SportCoverComponent, GameCardComponent, PostCardComponent, ProfileCardComponent, EmptyStateComponent,
    StarRatingComponent,
    ...PAGES
  ],
  imports: [
    BrowserModule,
    IonicModule.forRoot(MyApp, {
      mode: 'ios',
      backButtonText: '',
      tabsHideOnSubPages: true,
      tabsPlacement: 'bottom',
      statusbarPadding: false,
      scrollAssist: true,
      autoFocusAssist: false
    }),
    IonicStorageModule.forRoot()
  ],
  bootstrap: [IonicApp],
  entryComponents: [MyApp, ...PAGES],
  providers: [
    StatusBar,
    SplashScreen,
    { provide: ErrorHandler, useClass: IonicErrorHandler },
    AuthProvider,
    DataProvider,
    UiProvider
  ]
})
export class AppModule { }
