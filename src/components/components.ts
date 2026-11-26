import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ModalController } from 'ionic-angular';
import { Game, Post } from '../models/models';
import { AuthProvider } from '../providers/auth';
import { DataProvider } from '../providers/data';
import { UiProvider } from '../providers/ui';
import { CommentsPage } from '../pages/comments/comments';
import {
  sportInfo, gameWhen, gameEnded, spotsLeft, priceLabel, areaDistance, initials, timeAgo
} from '../providers/utils';

/** Round avatar: shows the photo, or the user's initials. */
@Component({
  selector: 'pa-avatar',
  template: `<div class="pa-avatar" [style.width.px]="size" [style.height.px]="size" [style.font-size.px]="size * 0.38">
      <img *ngIf="photo && photo !== broken" [src]="photo" (error)="broken = photo"><span *ngIf="!photo || photo === broken">{{ ini }}</span></div>`
})
export class AvatarComponent {
  @Input() name: string;
  @Input() photo: string;
  @Input() size: number = 40;
  broken = '';
  get ini() { return initials(this.name); }
}

/** Sport themed cover (gradient + big emoji), used instead of photos. */
@Component({
  selector: 'sport-cover',
  template: `<div class="sport-cover" [ngClass]="'sc-' + sport?.toLowerCase()" [style.height.px]="height">
      <span class="sc-emoji">{{ info.emoji }}</span></div>`
})
export class SportCoverComponent {
  @Input() sport: string;
  @Input() height: number = 120;
  get info() { return sportInfo(this.sport); }
}

@Component({
  selector: 'game-card',
  template: `
  <div class="game-card" [class.ended]="ended" (click)="open.emit(game)" tappable>
    <sport-cover [sport]="game.sport" [height]="92" class="gc-thumb"></sport-cover>
    <div class="gc-body">
      <div class="gc-top">
        <span class="gc-sport">{{ game.sport | uppercase }}</span>
        <span class="gc-meta finished" *ngIf="ended">Finished</span>
        <span class="gc-meta" *ngIf="!ended && status">{{ status }}</span>
        <span class="gc-meta" *ngIf="!ended && !status && distance">{{ distance }} km</span>
      </div>
      <div class="gc-title">{{ game.title }}</div>
      <div class="gc-when"><ion-icon name="time"></ion-icon> {{ when }} · {{ game.area }}</div>
      <div class="gc-bar" *ngIf="!ended">
        <div class="progress"><div [style.width.%]="pct"></div></div>
        <span class="gc-left">{{ left > 0 ? left + ' left' : 'Full' }}</span>
      </div>
    </div>
  </div>`
})
export class GameCardComponent {
  @Input() game: Game;
  @Input() status: string;
  @Output() open = new EventEmitter<Game>();
  constructor(private auth: AuthProvider) { }
  get when() { return gameWhen(this.game.startAt); }
  get ended() { return gameEnded(this.game); }
  get left() { return spotsLeft(this.game); }
  get pct() { return Math.min(100, ((this.game.playerIds || []).length / this.game.maxPlayers) * 100); }
  get distance() {
    return this.auth.profile ? areaDistance(this.auth.profile.area, this.game.area) : 0;
  }
}

/** A single feed post with like + comment actions. */
@Component({
  selector: 'post-card',
  template: `
  <div class="post-card">
    <div class="pc-head">
      <pa-avatar [name]="post.authorName" [photo]="post.authorPhoto" [size]="40" (click)="openAuthor.emit(post)"></pa-avatar>
      <div class="pc-who">
        <div class="pc-name">{{ post.authorName }}</div>
        <div class="pc-sub">@{{ post.authorHandle }} · {{ ago }}<span *ngIf="post.communityName"> · <b class="pc-comm" (click)="openCommunity.emit(post)">{{ post.communityName }}</b></span></div>
      </div>
      <button ion-button clear icon-only small color="medium" *ngIf="post.authorId === uid" (click)="remove()">
        <ion-icon name="trash"></ion-icon></button>
    </div>
    <p class="pc-text" *ngIf="post.text">{{ post.text }}</p>
    <img class="pc-photo" *ngIf="post.photoURL" [src]="post.photoURL">
    <div class="pc-game" *ngIf="post.gameId" (click)="openGame.emit(post.gameId)" tappable>
      <div class="pcg-info"><b>{{ post.gameTitle }}</b><span>{{ post.gameInfo }}</span></div>
      <span class="pcg-btn">View</span>
    </div>
    <div class="pc-actions">
      <button class="pc-act" [class.liked]="liked" (click)="like()">
        <ion-icon [name]="liked ? 'heart' : 'heart-outline'"></ion-icon> {{ likes }}</button>
      <button class="pc-act" (click)="comments()"><ion-icon name="chatbubbles"></ion-icon> {{ post.commentsCount || 0 }}</button>
    </div>
  </div>`
})
export class PostCardComponent {
  @Input() post: Post;
  @Output() openGame = new EventEmitter<string>();
  @Output() openAuthor = new EventEmitter<Post>();
  @Output() openCommunity = new EventEmitter<Post>();
  constructor(private auth: AuthProvider, private data: DataProvider, private ui: UiProvider,
    private modalCtrl: ModalController) { }
  get uid() { return this.auth.uid; }
  get ago() { return this.post.createdAt ? timeAgo(this.post.createdAt) : 'now'; }
  get liked() { return (this.post.likedBy || []).indexOf(this.auth.uid) > -1; }
  get likes() { return (this.post.likedBy || []).length; }
  like() { this.data.toggleLike(this.post).catch(e => this.ui.toast(AuthProvider.message(e), 'error')); }
  comments() { this.modalCtrl.create(CommentsPage, { post: this.post }).present(); }
  async remove() {
    if (await this.ui.confirm('Delete post', 'This post will be removed permanently.', 'Delete', true)) {
      this.data.deletePost(this.post.id).catch(e => this.ui.toast(AuthProvider.message(e), 'error'));
    }
  }
}

/** Profile header card + stats (used by the Profile tab and other players' profiles). */
@Component({
  selector: 'profile-card',
  template: `
  <div class="profile-card" *ngIf="user">
    <div class="pf-top">
      <div class="pf-avatar" (click)="avatarTap.emit()">
        <pa-avatar [name]="user.name" [photo]="user.photoURL" [size]="84"></pa-avatar>
        <span class="pf-cam" *ngIf="editable"><ion-icon name="camera"></ion-icon></span>
      </div>
      <div class="pf-id">
        <h2>{{ user.name }}</h2>
        <div class="pf-handle">@{{ user.handle }}</div>
        <div class="pf-area"><ion-icon name="pin"></ion-icon> {{ user.area }}, Bahrain</div>
        <span class="pf-level">{{ user.level }}</span>
      </div>
    </div>
    <p class="pf-bio" *ngIf="user.bio">{{ user.bio }}</p>
    <div class="pf-row">
      <div class="pf-follow" (click)="followersTap.emit()" tappable><b>{{ user.followersCount || 0 }}</b><span>Followers</span></div>
      <div class="pf-follow" (click)="followingTap.emit()" tappable><b>{{ (user.followingIds || []).length }}</b><span>Following</span></div>
      <div class="pf-actions"><ng-content></ng-content></div>
    </div>
    <div class="stat-row">
      <div class="stat"><ion-icon name="trophy"></ion-icon><b>{{ gamesCount }}</b><span>Games</span></div>
      <div class="stat"><ion-icon name="star"></ion-icon><b>{{ user.rating ? user.rating.toFixed(1) : '—' }}</b><span>Rating</span></div>
      <div class="stat"><ion-icon name="checkmark-circle"></ion-icon><b>{{ reliability === null ? '—' : reliability + '%' }}</b><span>Reliable</span></div>
    </div>
  </div>
  <div class="reliab-card" *ngIf="user">
    <svg viewBox="0 0 36 36" class="ring">
      <circle cx="18" cy="18" r="15.9" class="ring-bg"></circle>
      <circle cx="18" cy="18" r="15.9" class="ring-fg" [attr.stroke-dasharray]="(reliability || 0) + ' 100'"></circle>
    </svg>
    <div>
      <b>Attendance reliability</b>
      <p *ngIf="user.gamesPlayed">Showed up to {{ user.gamesAttended }} of {{ user.gamesPlayed }} games.</p>
      <p *ngIf="!user.gamesPlayed">New player — play a few games to build your score.</p>
    </div>
  </div>
  <div class="sec-head"><h3>Favorite sports</h3></div>
  <div class="chip-row wrap">
    <span class="pa-chip static" *ngFor="let s of (user?.sports || [])">{{ emoji(s) }} {{ s }}</span>
  </div>`
})
export class ProfileCardComponent {
  @Input() user: any;
  @Input() gamesCount: number = 0;
  @Input() editable: boolean = false;
  @Output() avatarTap = new EventEmitter<void>();
  @Output() followersTap = new EventEmitter<void>();
  @Output() followingTap = new EventEmitter<void>();
  get reliability(): number | null {
    return this.user && this.user.gamesPlayed ? Math.round((this.user.gamesAttended / this.user.gamesPlayed) * 100) : null;
  }
  emoji(s: string) { return sportInfo(s).emoji; }
}

/** Skeleton / empty-state helper. */
@Component({
  selector: 'empty-state',
  template: `<div class="empty-state"><ion-icon [name]="icon"></ion-icon><h4>{{ title }}</h4><p>{{ text }}</p><ng-content></ng-content></div>`
})
export class EmptyStateComponent {
  @Input() icon: string = 'information-circle';
  @Input() title: string;
  @Input() text: string;
}

export const priceText = priceLabel;
