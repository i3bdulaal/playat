import { Component } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthProvider } from '../../providers/auth';
import { UiProvider } from '../../providers/ui';

@Component({ selector: 'page-forgot-password', templateUrl: 'forgot-password.html' })
export class ForgotPasswordPage {
  form: FormGroup;
  busy = false;
  submitted = false;
  sent = false;

  constructor(private nav: NavController, params: NavParams, fb: FormBuilder,
    private auth: AuthProvider, private ui: UiProvider) {
    this.form = fb.group({
      email: [params.get('email') || '', [Validators.required, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]]
    });
  }

  async send() {
    this.submitted = true;
    if (this.form.invalid || this.busy) { return; }
    this.busy = true;
    try {
      await this.auth.resetPassword(this.form.value.email);
      this.sent = true;
    } catch (e) {
      this.ui.toast(AuthProvider.message(e), 'error');
    } finally {
      this.busy = false;
    }
  }

  back() { this.nav.pop(); }
}
