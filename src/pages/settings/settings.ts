import { Component } from '@angular/core';
import { AlertController } from 'ionic-angular';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';

@Component({ selector: 'page-settings', templateUrl: 'settings.html' })
export class SettingsPage {
  email = '';

  constructor(private auth: AuthProvider, private data: DataProvider, private ui: UiProvider,
    private alertCtrl: AlertController) {
    this.email = this.auth.profile ? this.auth.profile.email : '';
  }

  changePassword() {
    this.alertCtrl.create({
      title: 'Change password',
      inputs: [
        { name: 'current', type: 'password', placeholder: 'Current password' },
        { name: 'next', type: 'password', placeholder: 'New password (min 6)' }
      ],
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Update', handler: d => {
            if (!d.current || !d.next || d.next.length < 6) { this.ui.toast('Enter your current and a new password (6+ chars).', 'error'); return false; }
            this.ui.showLoading();
            this.auth.changePassword(d.current, d.next)
              .then(() => this.ui.toast('Password updated', 'success'))
              .catch(e => this.ui.toast(AuthProvider.message(e), 'error'))
              .then(() => this.ui.hideLoading());
            return true;
          }
        }
      ]
    }).present();
  }

  async seed() {
    if (!(await this.ui.confirm('Load demo data', 'Adds sample venues, communities, games and posts to your Firebase project. Use on a test project only.', 'Load'))) { return; }
    this.ui.showLoading('Loading demo data…');
    try {
      if (await this.data.hasData()) { this.ui.toast('Demo data already exists.', 'info'); return; }
      await this.data.seedDemoData();
      this.ui.toast('Demo data loaded 🎉', 'success');
    } catch (e) {
      this.ui.toast(AuthProvider.message(e), 'error');
    } finally { this.ui.hideLoading(); }
  }

  async logout() {
    if (await this.ui.confirm('Log out', 'Are you sure you want to log out?', 'Log out', true)) {
      this.auth.logout().catch(e => this.ui.toast(AuthProvider.message(e), 'error'));
    }
  }
}
