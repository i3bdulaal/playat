import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthProvider } from '../../providers/auth';
import { UiProvider } from '../../providers/ui';
import { RegisterPage } from '../register/register';
import { ForgotPasswordPage } from '../forgot-password/forgot-password';

@Component({ selector: 'page-login', templateUrl: 'login.html' })
export class LoginPage {
  form: FormGroup;
  showPass = false;
  busy = false;
  submitted = false;

  constructor(private nav: NavController, fb: FormBuilder, private auth: AuthProvider, private ui: UiProvider) {
    this.form = fb.group({
      email: ['', [Validators.required, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  async login() {
    this.submitted = true;
    if (this.form.invalid || this.busy) { return; }
    this.busy = true;
    try {
      await this.auth.login(this.form.value.email, this.form.value.password);
      // app.component reacts to the auth state and swaps the root page
    } catch (e) {
      this.ui.toast(AuthProvider.message(e), 'error');
    } finally {
      this.busy = false;
    }
  }

  register() { this.nav.push(RegisterPage); }
  forgot() { this.nav.push(ForgotPasswordPage, { email: this.form.value.email }); }
}
