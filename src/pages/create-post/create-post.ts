import { Component, OnDestroy } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { Subscription } from 'rxjs/Subscription';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { Community, Game } from '../../models/models';
import { gameWhen } from '../../providers/utils';

@Component({ selector: 'page-create-post', templateUrl: 'create-post.html' })
export class CreatePostPage implements OnDestroy {
  mode: 'photo' | 'game' = 'photo';
  text = '';
  file: File = null;
  preview = '';
  myGames: Game[] = [];
  myCommunities: Community[] = [];
  gameId = '';
  communityId = '';
  busy = false;
  private subs: Subscription[] = [];

  constructor(private nav: NavController, params: NavParams, private auth: AuthProvider,
    private data: DataProvider, private ui: UiProvider) {
    if (params.get('communityId')) { this.communityId = params.get('communityId'); }
    this.subs.push(this.data.watchMyGames(this.auth.uid).subscribe(g => this.myGames = g, () => { }));
    this.subs.push(this.data.watchCommunities().subscribe(c => {
      this.myCommunities = c.filter(x => (x.memberIds || []).indexOf(this.auth.uid) > -1);
    }, () => { }));
  }
  ngOnDestroy() { this.subs.forEach(s => s.unsubscribe()); }

  label(g: Game) { return g.title + ' · ' + gameWhen(g.startAt); }

  pick(ev: any) {
    const f: File = ev.target.files && ev.target.files[0];
    if (!f) { return; }
    if (!/^image\//.test(f.type)) { this.ui.toast('Please choose an image.', 'error'); return; }
    this.file = f;
    const r = new FileReader();
    r.onload = () => this.preview = r.result as string;
    r.readAsDataURL(f);
  }
  removePhoto() { this.file = null; this.preview = ''; }

  get canPost() {
    return !!this.text.trim() || !!this.file || (this.mode === 'game' && !!this.gameId);
  }

  async post() {
    if (!this.canPost || this.busy) { return; }
    this.busy = true;
    try {
      const game = this.mode === 'game' ? this.myGames.filter(g => g.id === this.gameId)[0] : undefined;
      const community = this.myCommunities.filter(c => c.id === this.communityId)[0];
      await this.data.createPost({
        text: this.text.trim(), photo: this.mode === 'photo' ? this.file : undefined, game, community
      });
      this.ui.toast('Posted!', 'success');
      this.nav.pop();
    } catch (e) {
      this.ui.toast(AuthProvider.message(e), 'error');
    } finally { this.busy = false; }
  }
}
