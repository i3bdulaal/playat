import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import firebase from 'firebase/app';
import 'firebase/firestore';
import 'firebase/storage';
import { AuthProvider } from './auth';
import { isHandleTaken, saveWithHandle } from './handles';
import {
  Game, Community, Post, UserProfile, Venue, AppNotification, Sport, Rating
} from '../models/models';
import { resizeImage, gameWhen, gameEnded, canMarkAttendance, rateablePlayers } from './utils';

const FV = () => firebase.firestore.FieldValue;

@Injectable()
export class DataProvider {
  constructor(private auth: AuthProvider) { }

  private get db() { return firebase.firestore(); }
  private get me(): UserProfile { return this.auth.profile; }

  /* ---------- generic realtime helpers ---------- */
  watchQuery<T>(q: firebase.firestore.Query): Observable<T[]> {
    return Observable.create((obs: any) => q.onSnapshot(
      snap => obs.next(snap.docs.map(d => ({ id: d.id, ...d.data() } as any))),
      err => obs.error(err)));
  }

  watchDoc<T>(ref: firebase.firestore.DocumentReference): Observable<T | null> {
    return Observable.create((obs: any) => ref.onSnapshot(
      snap => obs.next(snap.exists ? ({ id: snap.id, ...snap.data() } as any) : null),
      err => obs.error(err)));
  }

  /* ---------- games ---------- */
  watchUpcomingGames(): Observable<Game[]> {
    const from = firebase.firestore.Timestamp.fromMillis(Date.now() - 12 * 3600 * 1000);   // callers drop finished games
    return this.watchQuery<Game>(this.db.collection('games').where('startAt', '>=', from).orderBy('startAt', 'asc').limit(100));
  }
  watchGame(id: string) { return this.watchDoc<Game>(this.db.collection('games').doc(id)); }
  watchMyGames(uid: string) { return this.watchQuery<Game>(this.db.collection('games').where('playerIds', 'array-contains', uid)); }
  watchHostedGames(uid: string) { return this.watchQuery<Game>(this.db.collection('games').where('hostId', '==', uid)); }
  watchCommunityGames(cid: string) { return this.watchQuery<Game>(this.db.collection('games').where('communityId', '==', cid)); }
  watchVenueGames(venueName: string) { return this.watchQuery<Game>(this.db.collection('games').where('venue', '==', venueName)); }

  async createGame(g: Partial<Game>): Promise<string> {
    const me = this.me;
    const doc: Game = {
      sport: g.sport, title: g.title, startAt: g.startAt, durationMin: g.durationMin || 90,
      area: g.area, venue: g.venue, level: g.level, price: g.price || 0, maxPlayers: g.maxPlayers || 10,
      description: g.description || '', hostId: me.uid, hostName: me.name,
      playerIds: [me.uid], players: [{ uid: me.uid, name: me.name, photoURL: me.photoURL || '' }],
      createdAt: FV().serverTimestamp()
    };
    if (g.communityId) { doc.communityId = g.communityId; doc.communityName = g.communityName || ''; }
    const ref = await this.db.collection('games').add(doc);
    return ref.id;
  }

  async joinGame(gameId: string) {
    const me = this.me;
    const ref = this.db.collection('games').doc(gameId);
    let game: Game;
    await this.db.runTransaction(async tx => {
      const snap = await tx.get(ref);
      if (!snap.exists) { throw new Error('This game no longer exists.'); }
      game = snap.data() as Game;
      if (game.playerIds.indexOf(me.uid) > -1) { return; }
      if (gameEnded(game)) { throw new Error('This game has already finished.'); }
      if (game.playerIds.length >= game.maxPlayers) { throw new Error('This game is full.'); }
      tx.update(ref, {
        playerIds: FV().arrayUnion(me.uid),
        players: FV().arrayUnion({ uid: me.uid, name: me.name, photoURL: me.photoURL || '' })
      });
    });
    if (game && game.hostId !== me.uid) {
      this.notify(game.hostId, { type: 'join', text: me.name + ' joined ' + game.title, link: { page: 'game', id: gameId } });
    }
  }

  async leaveGame(gameId: string) {
    const me = this.me;
    const ref = this.db.collection('games').doc(gameId);
    let game: Game;
    await this.db.runTransaction(async tx => {
      const snap = await tx.get(ref);
      if (!snap.exists) { return; }
      game = snap.data() as Game;
      if (gameEnded(game)) { throw new Error('This game has already finished.'); }
      if (game.hostId === me.uid) { throw new Error('Hosts cannot leave their own game. Cancel it instead.'); }
      tx.update(ref, {
        playerIds: game.playerIds.filter(i => i !== me.uid),
        players: game.players.filter(p => p.uid !== me.uid)
      });
    });
    if (game && game.hostId !== me.uid) {
      this.notify(game.hostId, { type: 'leave', text: me.name + ' left ' + game.title, link: { page: 'game', id: gameId } });
    }
  }

  async cancelGame(game: Game) {
    if (gameEnded(game)) { throw new Error('A finished game cannot be cancelled.'); }
    await this.db.collection('games').doc(game.id).delete();
    game.playerIds.filter(i => i !== game.hostId).forEach(uid =>
      this.notify(uid, { type: 'info', text: game.title + ' (' + gameWhen(game.startAt) + ') was cancelled by the host.' }));
  }

  /* ---------- attendance & ratings ---------- */
  /** Host only, after the game. Can be saved again to correct a mistake. */
  async saveAttendance(gameId: string, attendance: { [uid: string]: boolean }) {
    const me = this.me;
    const ref = this.db.collection('games').doc(gameId);
    let before: Game;
    await this.db.runTransaction(async tx => {
      const snap = await tx.get(ref);
      if (!snap.exists) { throw new Error('This game no longer exists.'); }
      before = { id: gameId, ...snap.data() } as Game;
      if (!canMarkAttendance(before, me.uid)) { throw new Error('Only the host can mark attendance, after the game has finished.'); }
      const full: { [uid: string]: boolean } = {};
      before.playerIds.forEach(id => full[id] = attendance[id] !== false);
      attendance = full;
      tx.update(ref, { attendance: full, attendanceAt: FV().serverTimestamp() });
    });
    // tell the players whose record is new or changed
    before.playerIds
      .filter(id => id !== me.uid && (!before.attendance || before.attendance[id] !== attendance[id]))
      .forEach(id => this.notify(id, {
        type: 'attendance', link: { page: 'game', id: gameId },
        text: attendance[id]
          ? 'Attendance is in for ' + before.title + '. Rate the players you played with.'
          : 'You were marked as a no-show for ' + before.title + '.'
      }));
  }

  /** The ratings I gave (nobody else can read them). */
  watchMyRatings() { return this.watchQuery<Rating>(this.db.collection('ratings').where('raterId', '==', this.auth.uid)); }

  /** Creates or changes my rating of a team mate, keeping their profile totals in the same transaction. */
  async ratePlayer(game: Game, ratedId: string, stars: number) {
    const me = this.me;
    if (!rateablePlayers(game, me.uid).some(p => p.uid === ratedId)) { throw new Error('You can only rate players you played with.'); }
    const id = game.id + '_' + me.uid + '_' + ratedId;
    const ratingRef = this.db.collection('ratings').doc(id);
    const userRef = this.db.collection('users').doc(ratedId);
    let isNew = false;
    await this.db.runTransaction(async tx => {
      const old = await tx.get(ratingRef);
      const user = await tx.get(userRef);
      if (!user.exists) { throw new Error('This player no longer exists.'); }
      isNew = !old.exists;
      if (old.exists && old.data().stars === stars) { return; }
      const u = user.data() as UserProfile;
      const now = FV().serverTimestamp();
      if (old.exists) { tx.update(ratingRef, { stars, updatedAt: now }); }
      else { tx.set(ratingRef, { gameId: game.id, raterId: me.uid, ratedId, stars, createdAt: now, updatedAt: now }); }
      tx.update(userRef, {
        ratingSum: (u.ratingSum || 0) + stars - (old.exists ? old.data().stars : 0),
        ratingCount: (u.ratingCount || 0) + (old.exists ? 0 : 1),
        lastRatingId: id
      });
    });
    // anonymous on purpose: the text never says who rated or for which game
    if (isNew) { this.notify(ratedId, { type: 'rating', text: 'You received a new player rating ⭐', link: { page: 'profile', id: ratedId } }); }
  }

  /* ---------- venues ---------- */
  watchVenues() { return this.watchQuery<Venue>(this.db.collection('venues').orderBy('name')); }

  /* ---------- communities ---------- */
  watchCommunities() { return this.watchQuery<Community>(this.db.collection('communities').limit(100)); }
  watchCommunity(id: string) { return this.watchDoc<Community>(this.db.collection('communities').doc(id)); }

  async createCommunity(c: Partial<Community>): Promise<string> {
    const me = this.me;
    const ref = await this.db.collection('communities').add({
      name: c.name, description: c.description || '', sport: c.sport, area: c.area, level: c.level,
      schedule: c.schedule || '', isPrivate: !!c.isPrivate, ownerId: me.uid,
      memberIds: [me.uid], pendingIds: [], createdAt: FV().serverTimestamp()
    });
    return ref.id;
  }

  async joinCommunity(c: Community) {
    const me = this.me;
    const ref = this.db.collection('communities').doc(c.id);
    if (c.isPrivate) {
      await ref.update({ pendingIds: FV().arrayUnion(me.uid) });
      this.notify(c.ownerId, { type: 'community', text: me.name + ' requested to join ' + c.name, link: { page: 'community', id: c.id } });
    } else {
      await ref.update({ memberIds: FV().arrayUnion(me.uid) });
    }
  }
  async leaveCommunity(c: Community) {
    const me = this.me;
    if (c.ownerId === me.uid) { throw new Error('Owners cannot leave their own community. Delete it instead.'); }
    await this.db.collection('communities').doc(c.id).update({
      memberIds: FV().arrayRemove(me.uid), pendingIds: FV().arrayRemove(me.uid)
    });
  }
  async approveMember(c: Community, uid: string) {
    await this.db.collection('communities').doc(c.id).update({
      pendingIds: FV().arrayRemove(uid), memberIds: FV().arrayUnion(uid)
    });
    this.notify(uid, { type: 'community', text: 'You are now a member of ' + c.name, link: { page: 'community', id: c.id } });
  }
  async declineMember(c: Community, uid: string) {
    await this.db.collection('communities').doc(c.id).update({ pendingIds: FV().arrayRemove(uid) });
  }

  /** Owner only. Posts and games stay, they are just unlinked from the deleted community. */
  async deleteCommunity(c: Community) {
    const [posts, games] = await Promise.all(['posts', 'games'].map(name =>
      this.db.collection(name).where('communityId', '==', c.id).get()));
    const linked = posts.docs.concat(games.docs);
    for (let i = 0; i < linked.length; i += 400) {
      const batch = this.db.batch();
      linked.slice(i, i + 400).forEach(d =>
        batch.update(d.ref, { communityId: FV().delete(), communityName: FV().delete() }));
      await batch.commit();
    }
    await this.db.collection('communities').doc(c.id).delete();
    (c.memberIds || []).filter(id => id !== c.ownerId).forEach(uid =>
      this.notify(uid, { type: 'info', text: c.name + ' was deleted by its organiser.' }));
  }

  /* ---------- users ---------- */
  watchPlayers() { return this.watchQuery<UserProfile>(this.db.collection('users').limit(100)); }
  watchUser(uid: string) { return this.watchDoc<UserProfile>(this.db.collection('users').doc(uid)); }
  watchFollowers(uid: string) { return this.watchQuery<UserProfile>(this.db.collection('users').where('followingIds', 'array-contains', uid)); }
  async getUsers(uids: string[], max: number = 40): Promise<UserProfile[]> {
    const snaps = await Promise.all(uids.slice(0, max).map(id => this.db.collection('users').doc(id).get()));
    return snaps.filter(s => s.exists).map(s => ({ uid: s.id, ...s.data() } as UserProfile));
  }

  async follow(target: UserProfile) {
    const me = this.me;
    await this.db.collection('users').doc(me.uid).update({ followingIds: FV().arrayUnion(target.uid) });
    await this.db.collection('users').doc(target.uid).update({ followersCount: FV().increment(1) });
    this.notify(target.uid, { type: 'follow', text: me.name + ' started following you', link: { page: 'player', id: me.uid } });
  }
  async unfollow(target: UserProfile) {
    const me = this.me;
    await this.db.collection('users').doc(me.uid).update({ followingIds: FV().arrayRemove(target.uid) });
    await this.db.collection('users').doc(target.uid).update({ followersCount: FV().increment(-1) });
  }

  isHandleTaken(handle: string) { return isHandleTaken(handle, this.auth.uid); }

  async updateProfile(data: Partial<UserProfile>) {
    if (data.handle) {
      await saveWithHandle(this.auth.uid, data.handle, this.me ? this.me.handle : '',
        (tx, ref) => tx.update(ref, data as any));
    } else {
      await this.db.collection('users').doc(this.auth.uid).update(data);
    }
    const u = firebase.auth().currentUser;
    if (u && data.name) { await u.updateProfile({ displayName: data.name }); }
  }

  /** Back to the default (initials) avatar. */
  async removeProfilePhoto() {
    const uid = this.auth.uid;
    const old = (this.me && this.me.photoURL) || '';
    await this.updateProfile({ photoURL: '' });
    // best effort: clear the copies kept on posts and games, then delete the file
    try {
      const posts = await this.db.collection('posts').where('authorId', '==', uid).get();
      await Promise.all(posts.docs.map(d => d.ref.update({ authorPhoto: '' })));
      const games = await this.db.collection('games').where('playerIds', 'array-contains', uid).get();
      await Promise.all(games.docs.map(d => this.db.runTransaction(async tx => {
        const snap = await tx.get(d.ref);
        if (!snap.exists) { return; }
        const players = (snap.data() as Game).players.map(p => p.uid === uid ? { ...p, photoURL: '' } : p);
        tx.update(d.ref, { players });
      })));
      if (old.indexOf('firebasestorage') > -1) { await firebase.storage().ref('avatars/' + uid + '.jpg').delete(); }
    } catch (e) { console.warn('Photo cleanup incomplete', e); }
  }

  /* ---------- posts ---------- */
  watchPosts() { return this.watchQuery<Post>(this.db.collection('posts').orderBy('createdAt', 'desc').limit(60)); }
  watchUserPosts(uid: string) { return this.watchQuery<Post>(this.db.collection('posts').where('authorId', '==', uid)); }
  watchCommunityPosts(cid: string) { return this.watchQuery<Post>(this.db.collection('posts').where('communityId', '==', cid)); }

  async createPost(p: { text: string; photo?: File; game?: Game; community?: Community }) {
    const me = this.me;
    let photoURL = '';
    if (p.photo) { photoURL = await this.uploadImage('posts/' + me.uid + '/' + Date.now() + '.jpg', p.photo); }
    const doc: any = {
      authorId: me.uid, authorName: me.name, authorHandle: me.handle, authorPhoto: me.photoURL || '',
      text: p.text, likedBy: [], commentsCount: 0, createdAt: FV().serverTimestamp()
    };
    if (photoURL) { doc.photoURL = photoURL; }
    if (p.game) {
      doc.gameId = p.game.id; doc.gameTitle = p.game.title;
      doc.gameInfo = gameWhen(p.game.startAt) + ' · ' + p.game.venue;
    }
    if (p.community) { doc.communityId = p.community.id; doc.communityName = p.community.name; }
    await this.db.collection('posts').add(doc);
  }

  async deletePost(id: string) { await this.db.collection('posts').doc(id).delete(); }

  async toggleLike(post: Post) {
    const me = this.me;
    const liked = (post.likedBy || []).indexOf(me.uid) > -1;
    await this.db.collection('posts').doc(post.id).update({
      likedBy: liked ? FV().arrayRemove(me.uid) : FV().arrayUnion(me.uid)
    });
    if (!liked && post.authorId !== me.uid) {
      this.notify(post.authorId, { type: 'like', text: me.name + ' liked your post' });
    }
  }

  watchComments(postId: string) {
    return this.watchQuery<any>(this.db.collection('posts').doc(postId).collection('comments').orderBy('createdAt', 'asc'));
  }
  async addComment(post: Post, text: string) {
    const me = this.me;
    const ref = this.db.collection('posts').doc(post.id);
    await ref.collection('comments').add({
      authorId: me.uid, authorName: me.name, authorPhoto: me.photoURL || '', text, createdAt: FV().serverTimestamp()
    });
    await ref.update({ commentsCount: FV().increment(1) });
    if (post.authorId !== me.uid) {
      this.notify(post.authorId, { type: 'comment', text: me.name + ' commented: ' + text.substr(0, 60) });
    }
  }

  async deleteComment(postId: string, commentId: string) {
    const ref = this.db.collection('posts').doc(postId);
    const batch = this.db.batch();
    batch.delete(ref.collection('comments').doc(commentId));
    batch.update(ref, { commentsCount: FV().increment(-1) });
    await batch.commit();
  }

  /* ---------- notifications ---------- */
  watchNotifications(uid: string) {
    return this.watchQuery<AppNotification>(
      this.db.collection('users').doc(uid).collection('notifications').orderBy('createdAt', 'desc').limit(50));
  }
  notify(uid: string, n: Partial<AppNotification>) {
    return this.db.collection('users').doc(uid).collection('notifications')
      .add({ ...n, read: false, createdAt: FV().serverTimestamp() }).catch(() => { });
  }
  async markAllRead(uid: string, items: AppNotification[]) {
    const batch = this.db.batch();
    items.filter(i => !i.read).forEach(i =>
      batch.update(this.db.collection('users').doc(uid).collection('notifications').doc(i.id), { read: true }));
    await batch.commit();
  }

  async deleteNotification(uid: string, id: string) {
    await this.db.collection('users').doc(uid).collection('notifications').doc(id).delete();
  }
  /** Deletes every notification, including older ones that are not on screen. */
  async clearNotifications(uid: string) {
    const all = (await this.db.collection('users').doc(uid).collection('notifications').get()).docs;
    for (let i = 0; i < all.length; i += 400) {
      const batch = this.db.batch();
      all.slice(i, i + 400).forEach(d => batch.delete(d.ref));
      await batch.commit();
    }
  }

  /* ---------- storage ---------- */
  async uploadImage(path: string, file: File, maxSide: number = 1280): Promise<string> {
    const blob = await resizeImage(file, maxSide, 0.8);
    const ref = firebase.storage().ref(path);
    await ref.put(blob, { contentType: 'image/jpeg' });
    return ref.getDownloadURL();
  }

  /* ---------- demo data ---------- */
  /** Writes a small demo data set (venues, communities, games, posts). Safe to run once on an empty project. */
  async seedDemoData() {
    const me = this.me;
    const now = new Date();
    const at = (days: number, h: number, m: number) => {
      const d = new Date(now); d.setDate(d.getDate() + days); d.setHours(h, m, 0, 0);
      return firebase.firestore.Timestamp.fromDate(d);
    };
    const seedUsers: any[] = [
      { uid: 'seed_yusuf', name: 'Yusuf Al-Khalifa', handle: 'yusuf.fc', area: 'Isa Town', level: 'Advanced', sports: ['Football'] },
      { uid: 'seed_mariam', name: 'Mariam Al-Sayed', handle: 'mariam.padel', area: 'Amwaj', level: 'Intermediate', sports: ['Padel', 'Volleyball'] },
      { uid: 'seed_sara', name: 'Sara Al-Mannai', handle: 'sara.m', area: 'Muharraq', level: 'Intermediate', sports: ['Volleyball', 'Padel'] },
      { uid: 'seed_jassim', name: 'Jassim Rashid', handle: 'jassim.hoops', area: 'Juffair', level: 'Advanced', sports: ['Basketball'] },
      { uid: 'seed_khalid', name: 'Khalid Fakhro', handle: 'khalid.f', area: 'Riffa', level: 'Advanced', sports: ['Padel'] },
      { uid: 'seed_ahmed', name: 'Ahmed Janahi', handle: 'ahmed.j', area: 'Seef', level: 'Beginner', sports: ['Football'] },
      { uid: 'seed_layla', name: 'Layla Buali', handle: 'layla.b', area: 'Manama', level: 'Beginner', sports: ['Padel', 'Basketball'] },
      { uid: 'seed_hasan', name: 'Hasan Mirza', handle: 'hasan.m', area: 'Manama', level: 'Intermediate', sports: ['Football', 'Basketball'] }
    ];
    const u = (id: string) => seedUsers.filter(x => x.uid === id)[0];
    const ref = (id: string) => ({ uid: id, name: u(id).name, photoURL: '' });

    const batch = this.db.batch();
    seedUsers.forEach(s => batch.set(this.db.collection('users').doc(s.uid), {
      ...s, email: '', bio: '', photoURL: '', followingIds: [], followersCount: 100 + Math.floor(Math.random() * 200),
      seed: true, createdAt: FV().serverTimestamp()
    }));

    const venues: Venue[] = [
      { name: 'Bahrain Sports City Turf', area: 'Isa Town', sport: 'Football' },
      { name: 'Padel Bay Amwaj', area: 'Amwaj', sport: 'Padel' },
      { name: 'Juffair Outdoor Court', area: 'Juffair', sport: 'Basketball' },
      { name: 'Marassi Beach', area: 'Muharraq', sport: 'Volleyball' },
      { name: 'Seef Community Pitch', area: 'Seef', sport: 'Football' },
      { name: 'Royal Golf Club Courts', area: 'Riffa', sport: 'Padel' }
    ];
    venues.forEach(v => batch.set(this.db.collection('venues').doc(), v));

    const cm = (id: string, c: Partial<Community>) => {
      const r = this.db.collection('communities').doc(id);
      batch.set(r, { ...c, ownerId: 'seed_' + id, memberIds: ['seed_yusuf'], pendingIds: [], seed: true, createdAt: FV().serverTimestamp() });
    };
    cm('c1', { name: 'Manama Night Ballers', description: 'Weeknight 5 and 7-a-side under the lights at Sports City. Competitive, friendly, always on time.', sport: 'Football', area: 'Isa Town', level: 'Intermediate', schedule: 'Weeknights', isPrivate: false });
    cm('c2', { name: 'Amwaj Padel Club', description: 'Friendly padel for every level at Padel Bay. Mixed doubles, ladders and social nights.', sport: 'Padel', area: 'Amwaj', level: 'Beginner', schedule: 'Fri evenings', isPrivate: false });
    cm('c3', { name: 'Juffair Hoops', description: 'Sunset runs at the Juffair outdoor court. Winners stay on.', sport: 'Basketball', area: 'Juffair', level: 'Advanced', schedule: 'Sunsets', isPrivate: false });
    cm('c4', { name: 'Marassi Sand Squad', description: 'Beach volleyball every weekend at Marassi.', sport: 'Volleyball', area: 'Muharraq', level: 'Intermediate', schedule: 'Weekends', isPrivate: false });
    cm('c5', { name: 'Riffa Padel Ladder', description: 'Invite-only competitive padel ladder.', sport: 'Padel', area: 'Riffa', level: 'Advanced', schedule: 'Weeknights', isPrivate: true });
    cm('c6', { name: 'Seef Sunrise FC', description: 'Early-morning football for the Seef crew.', sport: 'Football', area: 'Seef', level: 'Beginner', schedule: 'Early mornings', isPrivate: true });

    const gm = (id: string, g: Partial<Game> & { by: string; others: string[] }) => {
      const ids = [g.by].concat(g.others);
      batch.set(this.db.collection('games').doc(id), {
        sport: g.sport, title: g.title, startAt: g.startAt, durationMin: g.durationMin || 90,
        area: g.area, venue: g.venue, level: g.level, price: g.price, maxPlayers: g.maxPlayers,
        description: g.description, hostId: g.by, hostName: u(g.by).name,
        communityId: g.communityId || null, communityName: g.communityName || null,
        playerIds: ids, players: ids.map(ref), seed: true, createdAt: FV().serverTimestamp()
      });
    };
    gm('g1', { by: 'seed_yusuf', others: ['seed_hasan', 'seed_ahmed'], sport: 'Football', title: 'Thursday Night 5-a-side', startAt: at(2, 20, 30), area: 'Isa Town', venue: 'Bahrain Sports City Turf', level: 'Intermediate', price: 4, maxPlayers: 10, description: 'Friendly but competitive 5-a-side under the lights. Bibs provided, bring shin pads.', communityId: 'c1', communityName: 'Manama Night Ballers' });
    gm('g2', { by: 'seed_mariam', others: ['seed_layla', 'seed_khalid', 'seed_sara'], sport: 'Padel', title: 'Padel Mixed Doubles', startAt: at(3, 18, 0), area: 'Amwaj', venue: 'Padel Bay Amwaj', level: 'Beginner', price: 7, maxPlayers: 4, description: 'Mixed doubles, rackets available to rent.', communityId: 'c2', communityName: 'Amwaj Padel Club' });
    gm('g3', { by: 'seed_jassim', others: ['seed_layla', 'seed_hasan'], sport: 'Basketball', title: 'Sunset Hoops Pickup', startAt: at(4, 17, 15), area: 'Juffair', venue: 'Juffair Outdoor Court', level: 'Advanced', price: 0, maxPlayers: 10, description: '5v5 pickup, winners stay on.', communityId: 'c3', communityName: 'Juffair Hoops' });
    gm('g4', { by: 'seed_sara', others: ['seed_mariam'], sport: 'Volleyball', title: 'Beach Volley Social', startAt: at(4, 16, 0), area: 'Muharraq', venue: 'Marassi Beach', level: 'Intermediate', price: 3, maxPlayers: 10, description: 'Casual 4v4 on the sand. All levels welcome.', communityId: 'c4', communityName: 'Marassi Sand Squad' });
    gm('g5', { by: 'seed_ahmed', others: ['seed_hasan'], sport: 'Football', title: 'Seef Morning Football', startAt: at(5, 7, 0), area: 'Seef', venue: 'Seef Community Pitch', level: 'Beginner', price: 2, maxPlayers: 13, description: 'Early kickoff, coffee after.' });
    gm('g6', { by: 'seed_khalid', others: ['seed_mariam'], sport: 'Padel', title: 'Riffa Padel Ladder', startAt: at(6, 21, 0), area: 'Riffa', venue: 'Royal Golf Club Courts', level: 'Advanced', price: 6, maxPlayers: 4, description: 'Ladder match night.', communityId: 'c5', communityName: 'Riffa Padel Ladder' });

    const ps = (id: string, by: string, text: string, extra: any) => batch.set(this.db.collection('posts').doc(id), {
      authorId: by, authorName: u(by).name, authorHandle: u(by).handle, authorPhoto: '', text,
      likedBy: [], commentsCount: 0, seed: true, createdAt: firebase.firestore.Timestamp.fromMillis(Date.now() - extra.agoH * 3600000),
      ...extra.data
    });
    ps('p1', 'seed_yusuf', 'Two spots left for Thursday night at Sports City. Who\'s in? ⚽️', { agoH: 2, data: { communityId: 'c1', communityName: 'Manama Night Ballers', gameId: 'g1', gameTitle: 'Thursday Night 5-a-side', gameInfo: gameWhen(at(2, 20, 30)) + ' · Bahrain Sports City Turf' } });
    ps('p2', 'seed_mariam', 'Great session at Padel Bay today — so proud of our beginners group!', { agoH: 5, data: { communityId: 'c2', communityName: 'Amwaj Padel Club' } });
    ps('p3', 'seed_jassim', 'Sunset runs are back at Juffair. Winners stay on 🏀', { agoH: 24, data: { communityId: 'c3', communityName: 'Juffair Hoops' } });

    // make the first demo game include the current user so "My Games" is not empty
    if (me) { /* current user can join demo games from the UI */ }
    await batch.commit();
  }

  async hasData(): Promise<boolean> {
    const snap = await this.db.collection('games').limit(1).get();
    return !snap.empty;
  }
}
