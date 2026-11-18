import { Component, ViewChild } from '@angular/core';
import { Nav, Platform } from 'ionic-angular';
import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';
import { AuthProvider } from '../providers/auth';
import { LoginPage } from '../pages/login/login';
import { TabsPage } from '../pages/tabs/tabs';

@Component({ templateUrl: 'app.html' })
export class MyApp {
  @ViewChild(Nav) nav: Nav;
  rootPage: any = null;
  ready = false;
  private current: 'in' | 'out' | '' = '';

  constructor(private platform: Platform, private statusBar: StatusBar, private splash: SplashScreen,
    private auth: AuthProvider) {
    this.platform.ready().then(() => {
      this.statusBar.styleDefault();
      this.splash.hide();
    });

    // Route according to the Firebase auth state (also restores the session on app start).
    this.auth.user$.subscribe(user => {
      if (user === undefined) { return; }
      const state = user ? 'in' : 'out';
      if (state === this.current) { return; }
      this.current = state;
      const page = user ? TabsPage : LoginPage;
      if (!this.ready) { this.rootPage = page; this.ready = true; }
      else if (this.nav) { this.nav.setRoot(page); }
    });
  }
}
