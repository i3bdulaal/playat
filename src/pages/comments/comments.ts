import { Component, OnDestroy } from '@angular/core';
import { NavParams, ViewController } from 'ionic-angular';
import { Subscription } from 'rxjs/Subscription';
import { AuthProvider } from '../../providers/auth';
import { DataProvider } from '../../providers/data';
import { UiProvider } from '../../providers/ui';
import { Post } from '../../models/models';
import { timeAgo } from '../../providers/utils';

@Component({ selector: 'page-comments', templateUrl: 'comments.html' })
export class CommentsPage implements OnDestroy {
  post: Post;
  comments: any[] = [];
  text = '';
  busy = false;
  loading = true;
  private sub: Subscription;

  constructor(private view: ViewController, params: NavParams, private auth: AuthProvider,
    private data: DataProvider, private ui: UiProvider) {
    this.post = params.get('post');
    this.sub = this.data.watchComments(this.post.id).subscribe(
      c => { this.comments = c; this.loading = false; }, () => { this.loading = false; });
  }
  ngOnDestroy() { if (this.sub) { this.sub.unsubscribe(); } }

  ago(c: any) { return c.createdAt ? timeAgo(c.createdAt) : 'now'; }
  close() { this.view.dismiss(); }

  isMine(c: any) { return c.authorId === this.auth.uid; }

  async remove(c: any) {
    if (!(await this.ui.confirm('Delete comment', 'This comment will be removed permanently.', 'Delete', true))) { return; }
    try { await this.data.deleteComment(this.post.id, c.id); }
    catch (e) { this.ui.toast(AuthProvider.message(e), 'error'); }
  }

  async send() {
    const t = this.text.trim();
    if (!t || this.busy) { return; }
    this.busy = true;
    try { await this.data.addComment(this.post, t); this.text = ''; }
    catch (e) { this.ui.toast(AuthProvider.message(e), 'error'); }
    finally { this.busy = false; }
  }
}
