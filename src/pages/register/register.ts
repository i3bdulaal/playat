import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { AuthProvider } from '../../providers/auth';
import { UiProvider } from '../../providers/ui';
import { SPORTS, LEVELS, AREAS, Sport, Level } from '../../models/models';

function matchPasswords(c: AbstractControl) {
  return c.get('password').value === c.get('confirm').value ? null : { mismatch: true };
}

@Component({ selector: 'page-register', templateUrl: 'register.html' })
export class RegisterPage {
  form: FormGroup;
  sports = SPORTS;
  levels = LEVELS;
  areas = AREAS;
  selected: Sport[] = ['Football'];
  level: Level = 'Intermediate';
  showPass = false;
  busy = false;
  submitted = false;

  constructor(private nav: NavController, fb: FormBuilder, private auth: AuthProvider, private ui: UiProvider) {
    this.form = fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]],
      area: ['Manama', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirm: ['', Validators.required]
    }, { validator: matchPasswords });
  }

  toggleSport(s: Sport) {
    const i = this.selected.indexOf(s);
    if (i > -1) { this.selected.splice(i, 1); } else { this.selected.push(s); }
  }

  async register() {
    this.submitted = true;
    if (this.form.invalid || this.busy) { return; }
    if (!this.selected.length) { this.ui.toast('Pick at least one sport.', 'error'); return; }
    this.busy = true;
    try {
      const v = this.form.value;
      await this.auth.register({
        name: v.name, email: v.email, password: v.password, area: v.area,
        level: this.level, sports: this.selected.slice()
      });
      this.ui.toast('Welcome to PlayAT! 🎉', 'success');
    } catch (e) {
      this.ui.toast(AuthProvider.message(e), 'error');
    } finally {
      this.busy = false;
    }
  }

  back() { this.nav.pop(); }
}
