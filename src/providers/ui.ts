import { Injectable } from '@angular/core';
import { AlertController, LoadingController, ToastController, Loading } from 'ionic-angular';

@Injectable()
export class UiProvider {
  private loader: Loading;
  /** Sport chosen on the home screen, consumed by the Discover tab. */
  pendingSport: string | null = null;

  constructor(private toastCtrl: ToastController, private loadingCtrl: LoadingController,
    private alertCtrl: AlertController) { }

  toast(message: string, kind: 'success' | 'error' | 'info' = 'info') {
    this.toastCtrl.create({
      message, duration: 2600, position: 'top', cssClass: 'toast-' + kind
    }).present();
  }

  showLoading(content: string = 'Please wait…') {
    this.hideLoading();
    this.loader = this.loadingCtrl.create({ content, spinner: 'crescent' });
    this.loader.present();
  }
  hideLoading() {
    if (this.loader) { this.loader.dismiss().catch(() => { }); this.loader = null; }
  }

  confirm(title: string, message: string, okText: string = 'Confirm', destructive: boolean = false): Promise<boolean> {
    return new Promise(resolve => {
      this.alertCtrl.create({
        title, message, cssClass: destructive ? 'alert-danger' : '',
        buttons: [
          { text: 'Cancel', role: 'cancel', handler: () => resolve(false) },
          { text: okText, cssClass: destructive ? 'alert-btn-danger' : '', handler: () => resolve(true) }
        ]
      }).present();
    });
  }

  alert(title: string, message: string) {
    this.alertCtrl.create({ title, message, buttons: ['OK'] }).present();
  }
}
