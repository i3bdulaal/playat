webpackJsonp([0],{

/***/ 116:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return HANDLE_TAKEN; });
/* harmony export (immutable) */ __webpack_exports__["c"] = isHandleTaken;
/* harmony export (immutable) */ __webpack_exports__["e"] = saveWithHandle;
/* harmony export (immutable) */ __webpack_exports__["b"] = createProfile;
/* harmony export (immutable) */ __webpack_exports__["d"] = reserveExistingHandle;
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0_firebase_app__ = __webpack_require__(60);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0_firebase_app___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_0_firebase_app__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_firebase_firestore__ = __webpack_require__(115);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__utils__ = __webpack_require__(15);
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};



/*
 * Unique usernames. Every handle is reserved in `usernames/{handle}` = { uid }.
 * Reservation and profile are written in one transaction, and firestore.rules
 * rejects a profile that uses a handle reserved by somebody else.
 */
var HANDLE_TAKEN = 'This username is already taken. Try another one.';
var db = function () { return __WEBPACK_IMPORTED_MODULE_0_firebase_app___default.a.firestore(); };
/** True when another player already uses this handle. */
function isHandleTaken(handle, uid) {
    return __awaiter(this, void 0, void 0, function () {
        var reservation, users;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, db().collection('usernames').doc(handle).get()];
                case 1:
                    reservation = _a.sent();
                    if (reservation.exists && reservation.data().uid !== uid) {
                        return [2 /*return*/, true];
                    }
                    return [4 /*yield*/, db().collection('users').where('handle', '==', handle).limit(2).get()];
                case 2:
                    users = _a.sent();
                    return [2 /*return*/, users.docs.some(function (d) { return d.id !== uid; })];
            }
        });
    });
}
/**
 * Reserves `handle` for `uid`, releases `previous`, and runs `write` in the same transaction.
 * Throws HANDLE_TAKEN when the handle belongs to another player.
 */
function saveWithHandle(uid, handle, previous, write) {
    return __awaiter(this, void 0, void 0, function () {
        var names, userRef;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, isHandleTaken(handle, uid)];
                case 1:
                    if (_a.sent()) {
                        throw new Error(HANDLE_TAKEN);
                    }
                    names = db().collection('usernames');
                    userRef = db().collection('users').doc(uid);
                    return [4 /*yield*/, db().runTransaction(function (tx) { return __awaiter(_this, void 0, void 0, function () {
                            var next, old, _a;
                            return __generator(this, function (_b) {
                                switch (_b.label) {
                                    case 0: return [4 /*yield*/, tx.get(names.doc(handle))];
                                    case 1:
                                        next = _b.sent();
                                        if (!(previous && previous !== handle)) return [3 /*break*/, 3];
                                        return [4 /*yield*/, tx.get(names.doc(previous))];
                                    case 2:
                                        _a = _b.sent();
                                        return [3 /*break*/, 4];
                                    case 3:
                                        _a = null;
                                        _b.label = 4;
                                    case 4:
                                        old = _a;
                                        if (next.exists && next.data().uid !== uid) {
                                            throw new Error(HANDLE_TAKEN);
                                        }
                                        if (!next.exists) {
                                            tx.set(names.doc(handle), { uid: uid });
                                        }
                                        if (old && old.exists && old.data().uid === uid) {
                                            tx.delete(old.ref);
                                        }
                                        write(tx, userRef);
                                        return [2 /*return*/];
                                }
                            });
                        }); })];
                case 2:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
/** Creates a new profile with a free handle derived from the name (adds a number if needed). */
function createProfile(uid, profile) {
    return __awaiter(this, void 0, void 0, function () {
        var base, _loop_1, i, state_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    base = Object(__WEBPACK_IMPORTED_MODULE_2__utils__["s" /* slugHandle */])(profile.name) + '.' + uid.substr(0, 3).toLowerCase();
                    _loop_1 = function (i) {
                        var handle, e_1;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    handle = i === 1 ? base : base + i;
                                    _a.label = 1;
                                case 1:
                                    _a.trys.push([1, 3, , 4]);
                                    return [4 /*yield*/, saveWithHandle(uid, handle, '', function (tx, ref) { return tx.set(ref, __assign({}, profile, { handle: handle })); })];
                                case 2:
                                    _a.sent();
                                    return [2 /*return*/, { value: void 0 }];
                                case 3:
                                    e_1 = _a.sent();
                                    if (e_1.message !== HANDLE_TAKEN || i >= 20) {
                                        throw e_1;
                                    }
                                    return [3 /*break*/, 4];
                                case 4: return [2 /*return*/];
                            }
                        });
                    };
                    i = 1;
                    _a.label = 1;
                case 1: return [5 /*yield**/, _loop_1(i)];
                case 2:
                    state_1 = _a.sent();
                    if (typeof state_1 === "object")
                        return [2 /*return*/, state_1.value];
                    _a.label = 3;
                case 3:
                    i++;
                    return [3 /*break*/, 1];
                case 4: return [2 /*return*/];
            }
        });
    });
}
/** Reserves the handle of an account created before reservations existed (first one wins). */
function reserveExistingHandle(uid, handle) {
    return __awaiter(this, void 0, void 0, function () {
        var ref, snap;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!handle || !/^[a-z0-9.]+$/.test(handle)) {
                        return [2 /*return*/];
                    }
                    ref = db().collection('usernames').doc(handle);
                    return [4 /*yield*/, ref.get()];
                case 1:
                    snap = _a.sent();
                    if (!!snap.exists) return [3 /*break*/, 3];
                    return [4 /*yield*/, ref.set({ uid: uid })];
                case 2:
                    _a.sent();
                    _a.label = 3;
                case 3: return [2 /*return*/];
            }
        });
    });
}
//# sourceMappingURL=handles.js.map

/***/ }),

/***/ 117:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return AttendancePage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__providers_utils__ = __webpack_require__(15);
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};






/** The host marks who showed up to a finished game. */
var AttendancePage = /** @class */ (function () {
    function AttendancePage(nav, view, params, auth, data, ui) {
        var _this = this;
        this.nav = nav;
        this.view = view;
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.loading = true;
        this.busy = false;
        /** uid -> showed up (everybody starts as present). */
        this.marks = {};
        this.sub = this.data.watchGame(params.get('id')).subscribe(function (g) {
            _this.game = g;
            _this.loading = false;
            if (!g) {
                return;
            }
            g.playerIds.forEach(function (id) {
                if (_this.marks[id] === undefined) {
                    _this.marks[id] = !g.attendance || g.attendance[id] !== false;
                }
            });
        }, function (e) { _this.loading = false; _this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e), 'error'); });
    }
    AttendancePage.prototype.ngOnDestroy = function () { if (this.sub) {
        this.sub.unsubscribe();
    } };
    Object.defineProperty(AttendancePage.prototype, "allowed", {
        get: function () { return !!this.game && Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["d" /* canMarkAttendance */])(this.game, this.auth.uid); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(AttendancePage.prototype, "saved", {
        get: function () { return !!this.game && !!this.game.attendance; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(AttendancePage.prototype, "when", {
        get: function () { return Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["k" /* gameWhen */])(this.game.startAt); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(AttendancePage.prototype, "players", {
        get: function () {
            var _this = this;
            return this.game.players.filter(function (p) { return _this.game.playerIds.indexOf(p.uid) > -1; });
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(AttendancePage.prototype, "present", {
        get: function () {
            var _this = this;
            return this.game.playerIds.filter(function (id) { return _this.marks[id]; }).length;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(AttendancePage.prototype, "absent", {
        get: function () { return this.game.playerIds.length - this.present; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(AttendancePage.prototype, "changed", {
        get: function () {
            var _this = this;
            return !this.saved || this.game.playerIds.some(function (id) { return _this.marks[id] !== (_this.game.attendance[id] !== false); });
        },
        enumerable: true,
        configurable: true
    });
    AttendancePage.prototype.isMe = function (p) { return p.uid === this.auth.uid; };
    AttendancePage.prototype.mark = function (p, came) { this.marks[p.uid] = came; };
    AttendancePage.prototype.allPresent = function () {
        var _this = this;
        this.game.playerIds.forEach(function (id) { return _this.marks[id] = true; });
    };
    AttendancePage.prototype.save = function () {
        return __awaiter(this, void 0, void 0, function () {
            var summary, e_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.busy || !this.allowed || !this.changed) {
                            return [2 /*return*/];
                        }
                        summary = this.present + ' showed up, ' + this.absent + ' no-show. This updates each player\'s reliability score.';
                        return [4 /*yield*/, this.ui.confirm(this.saved ? 'Update attendance' : 'Save attendance', summary, 'Save')];
                    case 1:
                        if (!(_a.sent())) {
                            return [2 /*return*/];
                        }
                        this.busy = true;
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, 5, 6]);
                        return [4 /*yield*/, this.data.saveAttendance(this.game.id, __assign({}, this.marks))];
                    case 3:
                        _a.sent();
                        this.ui.toast('Attendance saved', 'success');
                        if (this.nav.getActive() === this.view) {
                            this.nav.pop();
                        }
                        return [3 /*break*/, 6];
                    case 4:
                        e_1 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_1), 'error');
                        return [3 /*break*/, 6];
                    case 5:
                        this.busy = false;
                        return [7 /*endfinally*/];
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    AttendancePage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-attendance',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/attendance/attendance.html"*/'<ion-header no-border class="tab-header">\n  <ion-navbar transparent><ion-title>Attendance</ion-title></ion-navbar>\n</ion-header>\n\n<ion-content class="tab-page">\n  <div *ngIf="loading" class="center-pad"><ion-spinner name="crescent"></ion-spinner></div>\n  <empty-state *ngIf="!loading && !allowed" icon="lock" title="Attendance is not available"\n    text="Only the host can mark attendance, after a game with at least two players has finished."></empty-state>\n\n  <ng-container *ngIf="allowed">\n    <div class="att-summary">\n      <b>{{ game.title }}</b>\n      <span>{{ when }} · {{ game.venue }}</span>\n      <div class="att-counts">\n        <div><strong>{{ present }}</strong><small>Showed up</small></div>\n        <div class="miss"><strong>{{ absent }}</strong><small>No-show</small></div>\n      </div>\n    </div>\n\n    <div class="sec-head"><h3>Who showed up?</h3><a *ngIf="absent" (click)="allPresent()">Mark all present</a></div>\n\n    <div class="list-card att-row" *ngFor="let p of players" [class.absent]="!marks[p.uid]">\n      <pa-avatar [name]="p.name" [photo]="p.photoURL" [size]="44"></pa-avatar>\n      <div class="lc-main">\n        <div class="lc-title">{{ isMe(p) ? \'You\' : p.name }}</div>\n        <div class="lc-sub small">{{ p.uid === game.hostId ? \'Host\' : \'Player\' }}</div>\n      </div>\n      <div class="att-toggle">\n        <button class="came" [class.on]="marks[p.uid]" (click)="mark(p, true)" [attr.aria-pressed]="marks[p.uid]">\n          <ion-icon name="checkmark"></ion-icon> Came</button>\n        <button class="miss" [class.on]="!marks[p.uid]" (click)="mark(p, false)" [attr.aria-pressed]="!marks[p.uid]">\n          <ion-icon name="close"></ion-icon> No-show</button>\n      </div>\n    </div>\n    <p class="sub-note">Cancelled games never count. You can come back and correct this later.</p>\n  </ng-container>\n</ion-content>\n\n<ion-footer no-border *ngIf="allowed">\n  <div class="page-footer">\n    <button ion-button round block class="btn-primary" [disabled]="busy || !changed" (click)="save()">\n      <ion-spinner name="crescent" *ngIf="busy"></ion-spinner>\n      <span *ngIf="!busy">{{ !saved ? \'Save attendance\' : changed ? \'Update attendance\' : \'Attendance saved\' }}</span>\n    </button>\n  </div>\n</ion-footer>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/attendance/attendance.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["o" /* ViewController */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["k" /* NavParams */], __WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */],
            __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], AttendancePage);
    return AttendancePage;
}());

//# sourceMappingURL=attendance.js.map

/***/ }),

/***/ 118:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return RatePlayersPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__providers_utils__ = __webpack_require__(15);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__player_profile_player_profile__ = __webpack_require__(29);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};







var WORDS = ['Tap a star', 'Poor', 'Fair', 'Good', 'Great', 'Excellent'];
/** Give 1–5 stars to the people you played a finished game with. */
var RatePlayersPage = /** @class */ (function () {
    function RatePlayersPage(nav, view, params, auth, data, ui) {
        var _this = this;
        this.nav = nav;
        this.view = view;
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.gameLoaded = false;
        this.mine = null;
        this.busy = false;
        /** Stars picked on this screen and not saved yet. */
        this.draft = {};
        this.subs = [];
        var fail = function (e) { _this.gameLoaded = true; _this.mine = _this.mine || {}; _this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e), 'error'); };
        this.subs.push(this.data.watchGame(params.get('id')).subscribe(function (g) { _this.game = g; _this.gameLoaded = true; }, fail));
        this.subs.push(this.data.watchMyRatings().subscribe(function (r) { return _this.mine = Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["q" /* ratingMap */])(r); }, fail));
    }
    RatePlayersPage.prototype.ngOnDestroy = function () { this.subs.forEach(function (s) { return s.unsubscribe(); }); };
    Object.defineProperty(RatePlayersPage.prototype, "loading", {
        get: function () { return !this.gameLoaded || !this.mine; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(RatePlayersPage.prototype, "players", {
        get: function () { return this.game ? Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["p" /* rateablePlayers */])(this.game, this.auth.uid) : []; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(RatePlayersPage.prototype, "when", {
        get: function () { return Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["k" /* gameWhen */])(this.game.startAt); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(RatePlayersPage.prototype, "missed", {
        get: function () { return !!this.game && Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["m" /* isNoShow */])(this.game, this.auth.uid); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(RatePlayersPage.prototype, "noShows", {
        get: function () {
            var _this = this;
            return this.game ? this.game.playerIds.filter(function (id) { return id !== _this.auth.uid && Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["m" /* isNoShow */])(_this.game, id); }).length : 0;
        },
        enumerable: true,
        configurable: true
    });
    RatePlayersPage.prototype.saved = function (uid) { return ((this.mine && this.mine[this.game.id]) || {})[uid] || 0; };
    RatePlayersPage.prototype.stars = function (p) { return this.draft[p.uid] || this.saved(p.uid); };
    RatePlayersPage.prototype.word = function (p) { return WORDS[this.stars(p)]; };
    RatePlayersPage.prototype.isSaved = function (p) { return !this.draft[p.uid] && this.saved(p.uid) > 0; };
    Object.defineProperty(RatePlayersPage.prototype, "ratedCount", {
        get: function () {
            var _this = this;
            return this.players.filter(function (p) { return _this.saved(p.uid) > 0; }).length;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(RatePlayersPage.prototype, "changes", {
        get: function () {
            var _this = this;
            return this.players.filter(function (p) { return !!_this.draft[p.uid]; });
        },
        enumerable: true,
        configurable: true
    });
    RatePlayersPage.prototype.pick = function (p, stars) {
        if (this.busy) {
            return;
        }
        if (stars === this.saved(p.uid)) {
            delete this.draft[p.uid];
        }
        else {
            this.draft[p.uid] = stars;
        }
    };
    RatePlayersPage.prototype.openPlayer = function (p) { this.nav.push(__WEBPACK_IMPORTED_MODULE_6__player_profile_player_profile__["a" /* PlayerProfilePage */], { uid: p.uid }); };
    RatePlayersPage.prototype.submit = function () {
        return __awaiter(this, void 0, void 0, function () {
            var list, done, _i, list_1, p, e_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        list = this.changes;
                        if (this.busy || !list.length) {
                            return [2 /*return*/];
                        }
                        this.busy = true;
                        done = 0;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 6, 7, 8]);
                        _i = 0, list_1 = list;
                        _a.label = 2;
                    case 2:
                        if (!(_i < list_1.length)) return [3 /*break*/, 5];
                        p = list_1[_i];
                        return [4 /*yield*/, this.data.ratePlayer(this.game, p.uid, this.draft[p.uid])];
                    case 3:
                        _a.sent();
                        delete this.draft[p.uid];
                        done++;
                        _a.label = 4;
                    case 4:
                        _i++;
                        return [3 /*break*/, 2];
                    case 5:
                        this.ui.toast(done === 1 ? 'Rating saved. Thanks!' : done + ' ratings saved. Thanks!', 'success');
                        if (this.nav.getActive() === this.view) {
                            this.nav.pop();
                        }
                        return [3 /*break*/, 8];
                    case 6:
                        e_1 = _a.sent();
                        this.ui.toast((done ? done + ' saved. ' : '') + __WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_1), 'error');
                        return [3 /*break*/, 8];
                    case 7:
                        this.busy = false;
                        return [7 /*endfinally*/];
                    case 8: return [2 /*return*/];
                }
            });
        });
    };
    RatePlayersPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-rate-players',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/rate-players/rate-players.html"*/'<ion-header no-border class="tab-header">\n  <ion-navbar transparent><ion-title>Rate players</ion-title></ion-navbar>\n</ion-header>\n\n<ion-content class="tab-page">\n  <div *ngIf="loading" class="center-pad"><ion-spinner name="crescent"></ion-spinner></div>\n  <empty-state *ngIf="!loading && !players.length" icon="star-outline" title="Nobody to rate"\n    [text]="missed ? \'You were marked as a no-show for this game.\' : \'You can rate the players you shared a finished game with.\'"></empty-state>\n\n  <ng-container *ngIf="!loading && players.length">\n    <div class="att-summary">\n      <b>{{ game.title }}</b>\n      <span>{{ when }} · {{ game.venue }}</span>\n      <div class="rate-progress">\n        <div class="progress"><div [style.width.%]="ratedCount / players.length * 100"></div></div>\n        <small>{{ ratedCount }} of {{ players.length }} rated</small>\n      </div>\n    </div>\n    <p class="sub-note rate-note"><ion-icon name="lock"></ion-icon> Ratings are private. Players only see their average.</p>\n\n    <div class="rate-card" *ngFor="let p of players">\n      <div class="rt-head" (click)="openPlayer(p)" tappable>\n        <pa-avatar [name]="p.name" [photo]="p.photoURL" [size]="44"></pa-avatar>\n        <div class="rt-name">{{ p.name }}<small>{{ p.uid === game.hostId ? \'Host\' : \'Player\' }}</small></div>\n        <span class="rt-saved" *ngIf="isSaved(p)"><ion-icon name="checkmark"></ion-icon> Saved</span>\n      </div>\n      <star-rating [value]="stars(p)" [editable]="true" [size]="36" (valueChange)="pick(p, $event)"></star-rating>\n      <div class="rt-word" [class.picked]="stars(p)">{{ word(p) }}</div>\n    </div>\n    <p class="sub-note" *ngIf="noShows">{{ noShows }} no-show player{{ noShows > 1 ? \'s are\' : \' is\' }} not listed.</p>\n  </ng-container>\n</ion-content>\n\n<ion-footer no-border *ngIf="!loading && players.length">\n  <div class="page-footer">\n    <button ion-button round block class="btn-primary" [disabled]="busy || !changes.length" (click)="submit()">\n      <ion-spinner name="crescent" *ngIf="busy"></ion-spinner>\n      <span *ngIf="!busy">{{ changes.length ? \'Submit \' + changes.length + \' rating\' + (changes.length > 1 ? \'s\' : \'\') : \'Pick stars to rate\' }}</span>\n    </button>\n  </div>\n</ion-footer>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/rate-players/rate-players.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["o" /* ViewController */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["k" /* NavParams */], __WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */],
            __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], RatePlayersPage);
    return RatePlayersPage;
}());

//# sourceMappingURL=rate-players.js.map

/***/ }),

/***/ 119:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return FollowListPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__player_profile_player_profile__ = __webpack_require__(29);
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};






/** The people who follow a player, or the people that player follows. */
var FollowListPage = /** @class */ (function () {
    function FollowListPage(nav, params, auth, data, ui) {
        var _this = this;
        this.nav = nav;
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.users = [];
        this.loading = true;
        this.subs = [];
        this.key = null;
        var uid = params.get('uid');
        this.mode = params.get('mode');
        var fail = function (e) { _this.loading = false; _this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e), 'error'); };
        if (this.mode === 'followers') {
            this.subs.push(this.data.watchFollowers(uid).subscribe(function (u) { return _this.show(u); }, fail));
        }
        else {
            this.subs.push(this.data.watchUser(uid).subscribe(function (u) {
                var ids = (u && u.followingIds) || [];
                if (ids.join() === _this.key) {
                    return;
                }
                _this.key = ids.join();
                _this.data.getUsers(ids, ids.length).then(function (list) { return _this.show(list); }, fail);
            }, fail));
        }
    }
    FollowListPage.prototype.ngOnDestroy = function () { this.subs.forEach(function (s) { return s.unsubscribe(); }); };
    FollowListPage.prototype.show = function (list) {
        this.users = list.map(function (u) { return (__assign({}, u, { uid: u.uid || u.id })); })
            .sort(function (a, b) { return (a.name || '').localeCompare(b.name || ''); });
        this.loading = false;
    };
    Object.defineProperty(FollowListPage.prototype, "title", {
        get: function () { return this.mode === 'followers' ? 'Followers' : 'Following'; },
        enumerable: true,
        configurable: true
    });
    FollowListPage.prototype.isMe = function (u) { return u.uid === this.auth.uid; };
    FollowListPage.prototype.open = function (u) {
        if (!this.isMe(u)) {
            this.nav.push(__WEBPACK_IMPORTED_MODULE_5__player_profile_player_profile__["a" /* PlayerProfilePage */], { uid: u.uid });
            return;
        }
        // my own profile lives in the Profile tab
        if (this.nav.parent) {
            this.nav.parent.select(4);
        }
        else {
            this.nav.popToRoot();
        }
    };
    FollowListPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-follow-list',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/follow-list/follow-list.html"*/'<ion-header no-border class="tab-header">\n  <ion-navbar transparent><ion-title>{{ title }}</ion-title></ion-navbar>\n</ion-header>\n\n<ion-content class="tab-page">\n  <div *ngIf="loading" class="center-pad"><ion-spinner name="crescent"></ion-spinner></div>\n  <div class="list-card" *ngFor="let u of users" (click)="open(u)" tappable>\n    <pa-avatar [name]="u.name" [photo]="u.photoURL" [size]="46"></pa-avatar>\n    <div class="lc-main">\n      <div class="lc-title">{{ u.name }} <small *ngIf="isMe(u)">(You)</small></div>\n      <div class="lc-sub">@{{ u.handle }}</div>\n      <div class="lc-sub small">{{ u.area }} · {{ u.level }}</div>\n    </div>\n    <ion-icon name="arrow-forward"></ion-icon>\n  </div>\n  <empty-state *ngIf="!loading && !users.length" icon="people"\n    [title]="mode === \'followers\' ? \'No followers yet\' : \'Not following anyone yet\'" text=""></empty-state>\n  <div class="nav-clearance"></div>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/follow-list/follow-list.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["k" /* NavParams */], __WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */],
            __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], FollowListPage);
    return FollowListPage;
}());

//# sourceMappingURL=follow-list.js.map

/***/ }),

/***/ 12:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return DataProvider; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_rxjs_Observable__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_rxjs_Observable___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_1_rxjs_Observable__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2_firebase_app__ = __webpack_require__(60);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2_firebase_app___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_2_firebase_app__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3_firebase_firestore__ = __webpack_require__(115);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_firebase_storage__ = __webpack_require__(219);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__handles__ = __webpack_require__(116);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__utils__ = __webpack_require__(15);
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};








var FV = function () { return __WEBPACK_IMPORTED_MODULE_2_firebase_app___default.a.firestore.FieldValue; };
var DataProvider = /** @class */ (function () {
    function DataProvider(auth) {
        this.auth = auth;
    }
    Object.defineProperty(DataProvider.prototype, "db", {
        get: function () { return __WEBPACK_IMPORTED_MODULE_2_firebase_app___default.a.firestore(); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(DataProvider.prototype, "me", {
        get: function () { return this.auth.profile; },
        enumerable: true,
        configurable: true
    });
    /* ---------- generic realtime helpers ---------- */
    DataProvider.prototype.watchQuery = function (q) {
        return __WEBPACK_IMPORTED_MODULE_1_rxjs_Observable__["Observable"].create(function (obs) { return q.onSnapshot(function (snap) { return obs.next(snap.docs.map(function (d) { return (__assign({ id: d.id }, d.data())); })); }, function (err) { return obs.error(err); }); });
    };
    DataProvider.prototype.watchDoc = function (ref) {
        return __WEBPACK_IMPORTED_MODULE_1_rxjs_Observable__["Observable"].create(function (obs) { return ref.onSnapshot(function (snap) { return obs.next(snap.exists ? __assign({ id: snap.id }, snap.data()) : null); }, function (err) { return obs.error(err); }); });
    };
    /* ---------- games ---------- */
    DataProvider.prototype.watchUpcomingGames = function () {
        var from = __WEBPACK_IMPORTED_MODULE_2_firebase_app___default.a.firestore.Timestamp.fromMillis(Date.now() - 12 * 3600 * 1000); // callers drop finished games
        return this.watchQuery(this.db.collection('games').where('startAt', '>=', from).orderBy('startAt', 'asc').limit(100));
    };
    DataProvider.prototype.watchGame = function (id) { return this.watchDoc(this.db.collection('games').doc(id)); };
    DataProvider.prototype.watchMyGames = function (uid) { return this.watchQuery(this.db.collection('games').where('playerIds', 'array-contains', uid)); };
    DataProvider.prototype.watchHostedGames = function (uid) { return this.watchQuery(this.db.collection('games').where('hostId', '==', uid)); };
    DataProvider.prototype.watchCommunityGames = function (cid) { return this.watchQuery(this.db.collection('games').where('communityId', '==', cid)); };
    DataProvider.prototype.watchVenueGames = function (venueName) { return this.watchQuery(this.db.collection('games').where('venue', '==', venueName)); };
    DataProvider.prototype.createGame = function (g) {
        return __awaiter(this, void 0, void 0, function () {
            var me, doc, ref;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        me = this.me;
                        doc = {
                            sport: g.sport, title: g.title, startAt: g.startAt, durationMin: g.durationMin || 90,
                            area: g.area, venue: g.venue, level: g.level, price: g.price || 0, maxPlayers: g.maxPlayers || 10,
                            description: g.description || '', hostId: me.uid, hostName: me.name,
                            playerIds: [me.uid], players: [{ uid: me.uid, name: me.name, photoURL: me.photoURL || '' }],
                            createdAt: FV().serverTimestamp()
                        };
                        if (g.communityId) {
                            doc.communityId = g.communityId;
                            doc.communityName = g.communityName || '';
                        }
                        return [4 /*yield*/, this.db.collection('games').add(doc)];
                    case 1:
                        ref = _a.sent();
                        return [2 /*return*/, ref.id];
                }
            });
        });
    };
    DataProvider.prototype.joinGame = function (gameId) {
        return __awaiter(this, void 0, void 0, function () {
            var me, ref, game;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        me = this.me;
                        ref = this.db.collection('games').doc(gameId);
                        return [4 /*yield*/, this.db.runTransaction(function (tx) { return __awaiter(_this, void 0, void 0, function () {
                                var snap;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, tx.get(ref)];
                                        case 1:
                                            snap = _a.sent();
                                            if (!snap.exists) {
                                                throw new Error('This game no longer exists.');
                                            }
                                            game = snap.data();
                                            if (game.playerIds.indexOf(me.uid) > -1) {
                                                return [2 /*return*/];
                                            }
                                            if (Object(__WEBPACK_IMPORTED_MODULE_7__utils__["i" /* gameEnded */])(game)) {
                                                throw new Error('This game has already finished.');
                                            }
                                            if (game.playerIds.length >= game.maxPlayers) {
                                                throw new Error('This game is full.');
                                            }
                                            tx.update(ref, {
                                                playerIds: FV().arrayUnion(me.uid),
                                                players: FV().arrayUnion({ uid: me.uid, name: me.name, photoURL: me.photoURL || '' })
                                            });
                                            return [2 /*return*/];
                                    }
                                });
                            }); })];
                    case 1:
                        _a.sent();
                        if (game && game.hostId !== me.uid) {
                            this.notify(game.hostId, { type: 'join', text: me.name + ' joined ' + game.title, link: { page: 'game', id: gameId } });
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    DataProvider.prototype.leaveGame = function (gameId) {
        return __awaiter(this, void 0, void 0, function () {
            var me, ref, game;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        me = this.me;
                        ref = this.db.collection('games').doc(gameId);
                        return [4 /*yield*/, this.db.runTransaction(function (tx) { return __awaiter(_this, void 0, void 0, function () {
                                var snap;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, tx.get(ref)];
                                        case 1:
                                            snap = _a.sent();
                                            if (!snap.exists) {
                                                return [2 /*return*/];
                                            }
                                            game = snap.data();
                                            if (Object(__WEBPACK_IMPORTED_MODULE_7__utils__["i" /* gameEnded */])(game)) {
                                                throw new Error('This game has already finished.');
                                            }
                                            if (game.hostId === me.uid) {
                                                throw new Error('Hosts cannot leave their own game. Cancel it instead.');
                                            }
                                            tx.update(ref, {
                                                playerIds: game.playerIds.filter(function (i) { return i !== me.uid; }),
                                                players: game.players.filter(function (p) { return p.uid !== me.uid; })
                                            });
                                            return [2 /*return*/];
                                    }
                                });
                            }); })];
                    case 1:
                        _a.sent();
                        if (game && game.hostId !== me.uid) {
                            this.notify(game.hostId, { type: 'leave', text: me.name + ' left ' + game.title, link: { page: 'game', id: gameId } });
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    DataProvider.prototype.cancelGame = function (game) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (Object(__WEBPACK_IMPORTED_MODULE_7__utils__["i" /* gameEnded */])(game)) {
                            throw new Error('A finished game cannot be cancelled.');
                        }
                        return [4 /*yield*/, this.db.collection('games').doc(game.id).delete()];
                    case 1:
                        _a.sent();
                        game.playerIds.filter(function (i) { return i !== game.hostId; }).forEach(function (uid) {
                            return _this.notify(uid, { type: 'info', text: game.title + ' (' + Object(__WEBPACK_IMPORTED_MODULE_7__utils__["k" /* gameWhen */])(game.startAt) + ') was cancelled by the host.' });
                        });
                        return [2 /*return*/];
                }
            });
        });
    };
    /* ---------- attendance & ratings ---------- */
    /** Host only, after the game. Can be saved again to correct a mistake. */
    DataProvider.prototype.saveAttendance = function (gameId, attendance) {
        return __awaiter(this, void 0, void 0, function () {
            var me, ref, before;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        me = this.me;
                        ref = this.db.collection('games').doc(gameId);
                        return [4 /*yield*/, this.db.runTransaction(function (tx) { return __awaiter(_this, void 0, void 0, function () {
                                var snap, full;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, tx.get(ref)];
                                        case 1:
                                            snap = _a.sent();
                                            if (!snap.exists) {
                                                throw new Error('This game no longer exists.');
                                            }
                                            before = __assign({ id: gameId }, snap.data());
                                            if (!Object(__WEBPACK_IMPORTED_MODULE_7__utils__["d" /* canMarkAttendance */])(before, me.uid)) {
                                                throw new Error('Only the host can mark attendance, after the game has finished.');
                                            }
                                            full = {};
                                            before.playerIds.forEach(function (id) { return full[id] = attendance[id] !== false; });
                                            attendance = full;
                                            tx.update(ref, { attendance: full, attendanceAt: FV().serverTimestamp() });
                                            return [2 /*return*/];
                                    }
                                });
                            }); })];
                    case 1:
                        _a.sent();
                        // tell the players whose record is new or changed
                        before.playerIds
                            .filter(function (id) { return id !== me.uid && (!before.attendance || before.attendance[id] !== attendance[id]); })
                            .forEach(function (id) { return _this.notify(id, {
                            type: 'attendance', link: { page: 'game', id: gameId },
                            text: attendance[id]
                                ? 'Attendance is in for ' + before.title + '. Rate the players you played with.'
                                : 'You were marked as a no-show for ' + before.title + '.'
                        }); });
                        return [2 /*return*/];
                }
            });
        });
    };
    /** The ratings I gave (nobody else can read them). */
    DataProvider.prototype.watchMyRatings = function () { return this.watchQuery(this.db.collection('ratings').where('raterId', '==', this.auth.uid)); };
    /** Creates or changes my rating of a team mate, keeping their profile totals in the same transaction. */
    DataProvider.prototype.ratePlayer = function (game, ratedId, stars) {
        return __awaiter(this, void 0, void 0, function () {
            var me, id, ratingRef, userRef, isNew;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        me = this.me;
                        if (!Object(__WEBPACK_IMPORTED_MODULE_7__utils__["p" /* rateablePlayers */])(game, me.uid).some(function (p) { return p.uid === ratedId; })) {
                            throw new Error('You can only rate players you played with.');
                        }
                        id = game.id + '_' + me.uid + '_' + ratedId;
                        ratingRef = this.db.collection('ratings').doc(id);
                        userRef = this.db.collection('users').doc(ratedId);
                        isNew = false;
                        return [4 /*yield*/, this.db.runTransaction(function (tx) { return __awaiter(_this, void 0, void 0, function () {
                                var old, user, u, now;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, tx.get(ratingRef)];
                                        case 1:
                                            old = _a.sent();
                                            return [4 /*yield*/, tx.get(userRef)];
                                        case 2:
                                            user = _a.sent();
                                            if (!user.exists) {
                                                throw new Error('This player no longer exists.');
                                            }
                                            isNew = !old.exists;
                                            if (old.exists && old.data().stars === stars) {
                                                return [2 /*return*/];
                                            }
                                            u = user.data();
                                            now = FV().serverTimestamp();
                                            if (old.exists) {
                                                tx.update(ratingRef, { stars: stars, updatedAt: now });
                                            }
                                            else {
                                                tx.set(ratingRef, { gameId: game.id, raterId: me.uid, ratedId: ratedId, stars: stars, createdAt: now, updatedAt: now });
                                            }
                                            tx.update(userRef, {
                                                ratingSum: (u.ratingSum || 0) + stars - (old.exists ? old.data().stars : 0),
                                                ratingCount: (u.ratingCount || 0) + (old.exists ? 0 : 1),
                                                lastRatingId: id
                                            });
                                            return [2 /*return*/];
                                    }
                                });
                            }); })];
                    case 1:
                        _a.sent();
                        // anonymous on purpose: the text never says who rated or for which game
                        if (isNew) {
                            this.notify(ratedId, { type: 'rating', text: 'You received a new player rating ⭐', link: { page: 'profile', id: ratedId } });
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    /* ---------- venues ---------- */
    DataProvider.prototype.watchVenues = function () { return this.watchQuery(this.db.collection('venues').orderBy('name')); };
    /* ---------- communities ---------- */
    DataProvider.prototype.watchCommunities = function () { return this.watchQuery(this.db.collection('communities').limit(100)); };
    DataProvider.prototype.watchCommunity = function (id) { return this.watchDoc(this.db.collection('communities').doc(id)); };
    DataProvider.prototype.createCommunity = function (c) {
        return __awaiter(this, void 0, void 0, function () {
            var me, ref;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        me = this.me;
                        return [4 /*yield*/, this.db.collection('communities').add({
                                name: c.name, description: c.description || '', sport: c.sport, area: c.area, level: c.level,
                                schedule: c.schedule || '', isPrivate: !!c.isPrivate, ownerId: me.uid,
                                memberIds: [me.uid], pendingIds: [], createdAt: FV().serverTimestamp()
                            })];
                    case 1:
                        ref = _a.sent();
                        return [2 /*return*/, ref.id];
                }
            });
        });
    };
    DataProvider.prototype.joinCommunity = function (c) {
        return __awaiter(this, void 0, void 0, function () {
            var me, ref;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        me = this.me;
                        ref = this.db.collection('communities').doc(c.id);
                        if (!c.isPrivate) return [3 /*break*/, 2];
                        return [4 /*yield*/, ref.update({ pendingIds: FV().arrayUnion(me.uid) })];
                    case 1:
                        _a.sent();
                        this.notify(c.ownerId, { type: 'community', text: me.name + ' requested to join ' + c.name, link: { page: 'community', id: c.id } });
                        return [3 /*break*/, 4];
                    case 2: return [4 /*yield*/, ref.update({ memberIds: FV().arrayUnion(me.uid) })];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    DataProvider.prototype.leaveCommunity = function (c) {
        return __awaiter(this, void 0, void 0, function () {
            var me;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        me = this.me;
                        if (c.ownerId === me.uid) {
                            throw new Error('Owners cannot leave their own community. Delete it instead.');
                        }
                        return [4 /*yield*/, this.db.collection('communities').doc(c.id).update({
                                memberIds: FV().arrayRemove(me.uid), pendingIds: FV().arrayRemove(me.uid)
                            })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    DataProvider.prototype.approveMember = function (c, uid) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.db.collection('communities').doc(c.id).update({
                            pendingIds: FV().arrayRemove(uid), memberIds: FV().arrayUnion(uid)
                        })];
                    case 1:
                        _a.sent();
                        this.notify(uid, { type: 'community', text: 'You are now a member of ' + c.name, link: { page: 'community', id: c.id } });
                        return [2 /*return*/];
                }
            });
        });
    };
    DataProvider.prototype.declineMember = function (c, uid) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.db.collection('communities').doc(c.id).update({ pendingIds: FV().arrayRemove(uid) })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    /** Owner only. Posts and games stay, they are just unlinked from the deleted community. */
    DataProvider.prototype.deleteCommunity = function (c) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, posts, games, linked, _loop_1, this_1, i;
            var _this = this;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, Promise.all(['posts', 'games'].map(function (name) {
                            return _this.db.collection(name).where('communityId', '==', c.id).get();
                        }))];
                    case 1:
                        _a = _b.sent(), posts = _a[0], games = _a[1];
                        linked = posts.docs.concat(games.docs);
                        _loop_1 = function (i) {
                            var batch;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        batch = this_1.db.batch();
                                        linked.slice(i, i + 400).forEach(function (d) {
                                            return batch.update(d.ref, { communityId: FV().delete(), communityName: FV().delete() });
                                        });
                                        return [4 /*yield*/, batch.commit()];
                                    case 1:
                                        _a.sent();
                                        return [2 /*return*/];
                                }
                            });
                        };
                        this_1 = this;
                        i = 0;
                        _b.label = 2;
                    case 2:
                        if (!(i < linked.length)) return [3 /*break*/, 5];
                        return [5 /*yield**/, _loop_1(i)];
                    case 3:
                        _b.sent();
                        _b.label = 4;
                    case 4:
                        i += 400;
                        return [3 /*break*/, 2];
                    case 5: return [4 /*yield*/, this.db.collection('communities').doc(c.id).delete()];
                    case 6:
                        _b.sent();
                        (c.memberIds || []).filter(function (id) { return id !== c.ownerId; }).forEach(function (uid) {
                            return _this.notify(uid, { type: 'info', text: c.name + ' was deleted by its organiser.' });
                        });
                        return [2 /*return*/];
                }
            });
        });
    };
    /* ---------- users ---------- */
    DataProvider.prototype.watchPlayers = function () { return this.watchQuery(this.db.collection('users').limit(100)); };
    DataProvider.prototype.watchUser = function (uid) { return this.watchDoc(this.db.collection('users').doc(uid)); };
    DataProvider.prototype.watchFollowers = function (uid) { return this.watchQuery(this.db.collection('users').where('followingIds', 'array-contains', uid)); };
    DataProvider.prototype.getUsers = function (uids, max) {
        if (max === void 0) { max = 40; }
        return __awaiter(this, void 0, void 0, function () {
            var snaps;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.all(uids.slice(0, max).map(function (id) { return _this.db.collection('users').doc(id).get(); }))];
                    case 1:
                        snaps = _a.sent();
                        return [2 /*return*/, snaps.filter(function (s) { return s.exists; }).map(function (s) { return (__assign({ uid: s.id }, s.data())); })];
                }
            });
        });
    };
    DataProvider.prototype.follow = function (target) {
        return __awaiter(this, void 0, void 0, function () {
            var me;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        me = this.me;
                        return [4 /*yield*/, this.db.collection('users').doc(me.uid).update({ followingIds: FV().arrayUnion(target.uid) })];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.db.collection('users').doc(target.uid).update({ followersCount: FV().increment(1) })];
                    case 2:
                        _a.sent();
                        this.notify(target.uid, { type: 'follow', text: me.name + ' started following you', link: { page: 'player', id: me.uid } });
                        return [2 /*return*/];
                }
            });
        });
    };
    DataProvider.prototype.unfollow = function (target) {
        return __awaiter(this, void 0, void 0, function () {
            var me;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        me = this.me;
                        return [4 /*yield*/, this.db.collection('users').doc(me.uid).update({ followingIds: FV().arrayRemove(target.uid) })];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.db.collection('users').doc(target.uid).update({ followersCount: FV().increment(-1) })];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    DataProvider.prototype.isHandleTaken = function (handle) { return Object(__WEBPACK_IMPORTED_MODULE_6__handles__["c" /* isHandleTaken */])(handle, this.auth.uid); };
    DataProvider.prototype.updateProfile = function (data) {
        return __awaiter(this, void 0, void 0, function () {
            var u;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!data.handle) return [3 /*break*/, 2];
                        return [4 /*yield*/, Object(__WEBPACK_IMPORTED_MODULE_6__handles__["e" /* saveWithHandle */])(this.auth.uid, data.handle, this.me ? this.me.handle : '', function (tx, ref) { return tx.update(ref, data); })];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 4];
                    case 2: return [4 /*yield*/, this.db.collection('users').doc(this.auth.uid).update(data)];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4:
                        u = __WEBPACK_IMPORTED_MODULE_2_firebase_app___default.a.auth().currentUser;
                        if (!(u && data.name)) return [3 /*break*/, 6];
                        return [4 /*yield*/, u.updateProfile({ displayName: data.name })];
                    case 5:
                        _a.sent();
                        _a.label = 6;
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    /** Back to the default (initials) avatar. */
    DataProvider.prototype.removeProfilePhoto = function () {
        return __awaiter(this, void 0, void 0, function () {
            var uid, old, posts, games, e_1;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        uid = this.auth.uid;
                        old = (this.me && this.me.photoURL) || '';
                        return [4 /*yield*/, this.updateProfile({ photoURL: '' })];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 9, , 10]);
                        return [4 /*yield*/, this.db.collection('posts').where('authorId', '==', uid).get()];
                    case 3:
                        posts = _a.sent();
                        return [4 /*yield*/, Promise.all(posts.docs.map(function (d) { return d.ref.update({ authorPhoto: '' }); }))];
                    case 4:
                        _a.sent();
                        return [4 /*yield*/, this.db.collection('games').where('playerIds', 'array-contains', uid).get()];
                    case 5:
                        games = _a.sent();
                        return [4 /*yield*/, Promise.all(games.docs.map(function (d) { return _this.db.runTransaction(function (tx) { return __awaiter(_this, void 0, void 0, function () {
                                var snap, players;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, tx.get(d.ref)];
                                        case 1:
                                            snap = _a.sent();
                                            if (!snap.exists) {
                                                return [2 /*return*/];
                                            }
                                            players = snap.data().players.map(function (p) { return p.uid === uid ? __assign({}, p, { photoURL: '' }) : p; });
                                            tx.update(d.ref, { players: players });
                                            return [2 /*return*/];
                                    }
                                });
                            }); }); }))];
                    case 6:
                        _a.sent();
                        if (!(old.indexOf('firebasestorage') > -1)) return [3 /*break*/, 8];
                        return [4 /*yield*/, __WEBPACK_IMPORTED_MODULE_2_firebase_app___default.a.storage().ref('avatars/' + uid + '.jpg').delete()];
                    case 7:
                        _a.sent();
                        _a.label = 8;
                    case 8: return [3 /*break*/, 10];
                    case 9:
                        e_1 = _a.sent();
                        console.warn('Photo cleanup incomplete', e_1);
                        return [3 /*break*/, 10];
                    case 10: return [2 /*return*/];
                }
            });
        });
    };
    /* ---------- posts ---------- */
    DataProvider.prototype.watchPosts = function () { return this.watchQuery(this.db.collection('posts').orderBy('createdAt', 'desc').limit(60)); };
    DataProvider.prototype.watchUserPosts = function (uid) { return this.watchQuery(this.db.collection('posts').where('authorId', '==', uid)); };
    DataProvider.prototype.watchCommunityPosts = function (cid) { return this.watchQuery(this.db.collection('posts').where('communityId', '==', cid)); };
    DataProvider.prototype.createPost = function (p) {
        return __awaiter(this, void 0, void 0, function () {
            var me, photoURL, doc;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        me = this.me;
                        photoURL = '';
                        if (!p.photo) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.uploadImage('posts/' + me.uid + '/' + Date.now() + '.jpg', p.photo)];
                    case 1:
                        photoURL = _a.sent();
                        _a.label = 2;
                    case 2:
                        doc = {
                            authorId: me.uid, authorName: me.name, authorHandle: me.handle, authorPhoto: me.photoURL || '',
                            text: p.text, likedBy: [], commentsCount: 0, createdAt: FV().serverTimestamp()
                        };
                        if (photoURL) {
                            doc.photoURL = photoURL;
                        }
                        if (p.game) {
                            doc.gameId = p.game.id;
                            doc.gameTitle = p.game.title;
                            doc.gameInfo = Object(__WEBPACK_IMPORTED_MODULE_7__utils__["k" /* gameWhen */])(p.game.startAt) + ' · ' + p.game.venue;
                        }
                        if (p.community) {
                            doc.communityId = p.community.id;
                            doc.communityName = p.community.name;
                        }
                        return [4 /*yield*/, this.db.collection('posts').add(doc)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    DataProvider.prototype.deletePost = function (id) {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, this.db.collection('posts').doc(id).delete()];
                case 1:
                    _a.sent();
                    return [2 /*return*/];
            }
        }); });
    };
    DataProvider.prototype.toggleLike = function (post) {
        return __awaiter(this, void 0, void 0, function () {
            var me, liked;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        me = this.me;
                        liked = (post.likedBy || []).indexOf(me.uid) > -1;
                        return [4 /*yield*/, this.db.collection('posts').doc(post.id).update({
                                likedBy: liked ? FV().arrayRemove(me.uid) : FV().arrayUnion(me.uid)
                            })];
                    case 1:
                        _a.sent();
                        if (!liked && post.authorId !== me.uid) {
                            this.notify(post.authorId, { type: 'like', text: me.name + ' liked your post' });
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    DataProvider.prototype.watchComments = function (postId) {
        return this.watchQuery(this.db.collection('posts').doc(postId).collection('comments').orderBy('createdAt', 'asc'));
    };
    DataProvider.prototype.addComment = function (post, text) {
        return __awaiter(this, void 0, void 0, function () {
            var me, ref;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        me = this.me;
                        ref = this.db.collection('posts').doc(post.id);
                        return [4 /*yield*/, ref.collection('comments').add({
                                authorId: me.uid, authorName: me.name, authorPhoto: me.photoURL || '', text: text, createdAt: FV().serverTimestamp()
                            })];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, ref.update({ commentsCount: FV().increment(1) })];
                    case 2:
                        _a.sent();
                        if (post.authorId !== me.uid) {
                            this.notify(post.authorId, { type: 'comment', text: me.name + ' commented: ' + text.substr(0, 60) });
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    DataProvider.prototype.deleteComment = function (postId, commentId) {
        return __awaiter(this, void 0, void 0, function () {
            var ref, batch;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        ref = this.db.collection('posts').doc(postId);
                        batch = this.db.batch();
                        batch.delete(ref.collection('comments').doc(commentId));
                        batch.update(ref, { commentsCount: FV().increment(-1) });
                        return [4 /*yield*/, batch.commit()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    /* ---------- notifications ---------- */
    DataProvider.prototype.watchNotifications = function (uid) {
        return this.watchQuery(this.db.collection('users').doc(uid).collection('notifications').orderBy('createdAt', 'desc').limit(50));
    };
    DataProvider.prototype.notify = function (uid, n) {
        return this.db.collection('users').doc(uid).collection('notifications')
            .add(__assign({}, n, { read: false, createdAt: FV().serverTimestamp() })).catch(function () { });
    };
    DataProvider.prototype.markAllRead = function (uid, items) {
        return __awaiter(this, void 0, void 0, function () {
            var batch;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        batch = this.db.batch();
                        items.filter(function (i) { return !i.read; }).forEach(function (i) {
                            return batch.update(_this.db.collection('users').doc(uid).collection('notifications').doc(i.id), { read: true });
                        });
                        return [4 /*yield*/, batch.commit()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    DataProvider.prototype.deleteNotification = function (uid, id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.db.collection('users').doc(uid).collection('notifications').doc(id).delete()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    /** Deletes every notification, including older ones that are not on screen. */
    DataProvider.prototype.clearNotifications = function (uid) {
        return __awaiter(this, void 0, void 0, function () {
            var all, _loop_2, this_2, i;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.db.collection('users').doc(uid).collection('notifications').get()];
                    case 1:
                        all = (_a.sent()).docs;
                        _loop_2 = function (i) {
                            var batch;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        batch = this_2.db.batch();
                                        all.slice(i, i + 400).forEach(function (d) { return batch.delete(d.ref); });
                                        return [4 /*yield*/, batch.commit()];
                                    case 1:
                                        _a.sent();
                                        return [2 /*return*/];
                                }
                            });
                        };
                        this_2 = this;
                        i = 0;
                        _a.label = 2;
                    case 2:
                        if (!(i < all.length)) return [3 /*break*/, 5];
                        return [5 /*yield**/, _loop_2(i)];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4:
                        i += 400;
                        return [3 /*break*/, 2];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    /* ---------- storage ---------- */
    DataProvider.prototype.uploadImage = function (path, file, maxSide) {
        if (maxSide === void 0) { maxSide = 1280; }
        return __awaiter(this, void 0, void 0, function () {
            var blob, ref;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Object(__WEBPACK_IMPORTED_MODULE_7__utils__["r" /* resizeImage */])(file, maxSide, 0.8)];
                    case 1:
                        blob = _a.sent();
                        ref = __WEBPACK_IMPORTED_MODULE_2_firebase_app___default.a.storage().ref(path);
                        return [4 /*yield*/, ref.put(blob, { contentType: 'image/jpeg' })];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, ref.getDownloadURL()];
                }
            });
        });
    };
    /* ---------- demo data ---------- */
    /** Writes a small demo data set (venues, communities, games, posts). Safe to run once on an empty project. */
    DataProvider.prototype.seedDemoData = function () {
        return __awaiter(this, void 0, void 0, function () {
            var me, now, at, seedUsers, u, ref, batch, venues, cm, gm, ps;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        me = this.me;
                        now = new Date();
                        at = function (days, h, m) {
                            var d = new Date(now);
                            d.setDate(d.getDate() + days);
                            d.setHours(h, m, 0, 0);
                            return __WEBPACK_IMPORTED_MODULE_2_firebase_app___default.a.firestore.Timestamp.fromDate(d);
                        };
                        seedUsers = [
                            { uid: 'seed_yusuf', name: 'Yusuf Al-Khalifa', handle: 'yusuf.fc', area: 'Isa Town', level: 'Advanced', sports: ['Football'] },
                            { uid: 'seed_mariam', name: 'Mariam Al-Sayed', handle: 'mariam.padel', area: 'Amwaj', level: 'Intermediate', sports: ['Padel', 'Volleyball'] },
                            { uid: 'seed_sara', name: 'Sara Al-Mannai', handle: 'sara.m', area: 'Muharraq', level: 'Intermediate', sports: ['Volleyball', 'Padel'] },
                            { uid: 'seed_jassim', name: 'Jassim Rashid', handle: 'jassim.hoops', area: 'Juffair', level: 'Advanced', sports: ['Basketball'] },
                            { uid: 'seed_khalid', name: 'Khalid Fakhro', handle: 'khalid.f', area: 'Riffa', level: 'Advanced', sports: ['Padel'] },
                            { uid: 'seed_ahmed', name: 'Ahmed Janahi', handle: 'ahmed.j', area: 'Seef', level: 'Beginner', sports: ['Football'] },
                            { uid: 'seed_layla', name: 'Layla Buali', handle: 'layla.b', area: 'Manama', level: 'Beginner', sports: ['Padel', 'Basketball'] },
                            { uid: 'seed_hasan', name: 'Hasan Mirza', handle: 'hasan.m', area: 'Manama', level: 'Intermediate', sports: ['Football', 'Basketball'] }
                        ];
                        u = function (id) { return seedUsers.filter(function (x) { return x.uid === id; })[0]; };
                        ref = function (id) { return ({ uid: id, name: u(id).name, photoURL: '' }); };
                        batch = this.db.batch();
                        seedUsers.forEach(function (s) { return batch.set(_this.db.collection('users').doc(s.uid), __assign({}, s, { email: '', bio: '', photoURL: '', followingIds: [], followersCount: 100 + Math.floor(Math.random() * 200), seed: true, createdAt: FV().serverTimestamp() })); });
                        venues = [
                            { name: 'Bahrain Sports City Turf', area: 'Isa Town', sport: 'Football' },
                            { name: 'Padel Bay Amwaj', area: 'Amwaj', sport: 'Padel' },
                            { name: 'Juffair Outdoor Court', area: 'Juffair', sport: 'Basketball' },
                            { name: 'Marassi Beach', area: 'Muharraq', sport: 'Volleyball' },
                            { name: 'Seef Community Pitch', area: 'Seef', sport: 'Football' },
                            { name: 'Royal Golf Club Courts', area: 'Riffa', sport: 'Padel' }
                        ];
                        venues.forEach(function (v) { return batch.set(_this.db.collection('venues').doc(), v); });
                        cm = function (id, c) {
                            var r = _this.db.collection('communities').doc(id);
                            batch.set(r, __assign({}, c, { ownerId: 'seed_' + id, memberIds: ['seed_yusuf'], pendingIds: [], seed: true, createdAt: FV().serverTimestamp() }));
                        };
                        cm('c1', { name: 'Manama Night Ballers', description: 'Weeknight 5 and 7-a-side under the lights at Sports City. Competitive, friendly, always on time.', sport: 'Football', area: 'Isa Town', level: 'Intermediate', schedule: 'Weeknights', isPrivate: false });
                        cm('c2', { name: 'Amwaj Padel Club', description: 'Friendly padel for every level at Padel Bay. Mixed doubles, ladders and social nights.', sport: 'Padel', area: 'Amwaj', level: 'Beginner', schedule: 'Fri evenings', isPrivate: false });
                        cm('c3', { name: 'Juffair Hoops', description: 'Sunset runs at the Juffair outdoor court. Winners stay on.', sport: 'Basketball', area: 'Juffair', level: 'Advanced', schedule: 'Sunsets', isPrivate: false });
                        cm('c4', { name: 'Marassi Sand Squad', description: 'Beach volleyball every weekend at Marassi.', sport: 'Volleyball', area: 'Muharraq', level: 'Intermediate', schedule: 'Weekends', isPrivate: false });
                        cm('c5', { name: 'Riffa Padel Ladder', description: 'Invite-only competitive padel ladder.', sport: 'Padel', area: 'Riffa', level: 'Advanced', schedule: 'Weeknights', isPrivate: true });
                        cm('c6', { name: 'Seef Sunrise FC', description: 'Early-morning football for the Seef crew.', sport: 'Football', area: 'Seef', level: 'Beginner', schedule: 'Early mornings', isPrivate: true });
                        gm = function (id, g) {
                            var ids = [g.by].concat(g.others);
                            batch.set(_this.db.collection('games').doc(id), {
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
                        ps = function (id, by, text, extra) { return batch.set(_this.db.collection('posts').doc(id), __assign({ authorId: by, authorName: u(by).name, authorHandle: u(by).handle, authorPhoto: '', text: text, likedBy: [], commentsCount: 0, seed: true, createdAt: __WEBPACK_IMPORTED_MODULE_2_firebase_app___default.a.firestore.Timestamp.fromMillis(Date.now() - extra.agoH * 3600000) }, extra.data)); };
                        ps('p1', 'seed_yusuf', 'Two spots left for Thursday night at Sports City. Who\'s in? ⚽️', { agoH: 2, data: { communityId: 'c1', communityName: 'Manama Night Ballers', gameId: 'g1', gameTitle: 'Thursday Night 5-a-side', gameInfo: Object(__WEBPACK_IMPORTED_MODULE_7__utils__["k" /* gameWhen */])(at(2, 20, 30)) + ' · Bahrain Sports City Turf' } });
                        ps('p2', 'seed_mariam', 'Great session at Padel Bay today — so proud of our beginners group!', { agoH: 5, data: { communityId: 'c2', communityName: 'Amwaj Padel Club' } });
                        ps('p3', 'seed_jassim', 'Sunset runs are back at Juffair. Winners stay on 🏀', { agoH: 24, data: { communityId: 'c3', communityName: 'Juffair Hoops' } });
                        // make the first demo game include the current user so "My Games" is not empty
                        if (me) { /* current user can join demo games from the UI */ }
                        return [4 /*yield*/, batch.commit()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    DataProvider.prototype.hasData = function () {
        return __awaiter(this, void 0, void 0, function () {
            var snap;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.db.collection('games').limit(1).get()];
                    case 1:
                        snap = _a.sent();
                        return [2 /*return*/, !snap.empty];
                }
            });
        });
    };
    DataProvider = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["A" /* Injectable */])(),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_5__auth__["a" /* AuthProvider */]])
    ], DataProvider);
    return DataProvider;
}());

//# sourceMappingURL=data.js.map

/***/ }),

/***/ 120:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return MyGamesPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__providers_utils__ = __webpack_require__(15);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__game_details_game_details__ = __webpack_require__(23);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__create_game_create_game__ = __webpack_require__(62);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};








var MyGamesPage = /** @class */ (function () {
    function MyGamesPage(nav, auth, data, ui) {
        var _this = this;
        this.nav = nav;
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.segment = 'upcoming';
        this.joined = [];
        this.hosted = [];
        this.loading = true;
        this.mine = null;
        this.subs = [];
        var uid = this.auth.uid;
        var err = function (e) { _this.loading = false; _this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e), 'error'); };
        this.subs.push(this.data.watchMyGames(uid).subscribe(function (g) { _this.joined = g; _this.loading = false; }, err));
        this.subs.push(this.data.watchMyRatings().subscribe(function (r) { return _this.mine = Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["q" /* ratingMap */])(r); }, function () { }));
        this.subs.push(this.data.watchHostedGames(uid).subscribe(function (g) { return _this.hosted = g; }, function () { }));
    }
    MyGamesPage.prototype.ngOnDestroy = function () { this.subs.forEach(function (s) { return s.unsubscribe(); }); };
    MyGamesPage.prototype.byDate = function (a, b) { return Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["w" /* toDate */])(a.startAt).getTime() - Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["w" /* toDate */])(b.startAt).getTime(); };
    Object.defineProperty(MyGamesPage.prototype, "upcoming", {
        get: function () { return this.joined.filter(function (g) { return !Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["i" /* gameEnded */])(g); }).sort(this.byDate); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MyGamesPage.prototype, "hosting", {
        get: function () { return this.hosted.filter(function (g) { return !Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["i" /* gameEnded */])(g); }).sort(this.byDate); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MyGamesPage.prototype, "past", {
        get: function () {
            var _this = this;
            return this.joined.filter(function (g) { return Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["i" /* gameEnded */])(g); }).sort(function (a, b) { return _this.byDate(b, a); });
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MyGamesPage.prototype, "list", {
        get: function () { return this.segment === 'upcoming' ? this.upcoming : this.segment === 'hosting' ? this.hosting : this.past; },
        enumerable: true,
        configurable: true
    });
    MyGamesPage.prototype.status = function (g) { return g.hostId === this.auth.uid ? 'Hosting' : 'Joined'; };
    MyGamesPage.prototype.badge = function (g) { return Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["g" /* gameBadge */])(g, this.auth.uid, this.mine); };
    MyGamesPage.prototype.open = function (g) { this.nav.push(__WEBPACK_IMPORTED_MODULE_6__game_details_game_details__["a" /* GameDetailsPage */], { id: g.id }); };
    MyGamesPage.prototype.host = function () { this.nav.push(__WEBPACK_IMPORTED_MODULE_7__create_game_create_game__["a" /* CreateGamePage */]); };
    MyGamesPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-my-games',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/my-games/my-games.html"*/'<ion-header no-border class="tab-header">\n  <ion-navbar transparent>\n    <ion-title class="big-title">My Games</ion-title>\n  </ion-navbar>\n  <ion-toolbar transparent class="seg-bar">\n    <ion-segment [(ngModel)]="segment" class="pa-segment">\n      <ion-segment-button value="upcoming">Upcoming</ion-segment-button>\n      <ion-segment-button value="hosting">Hosting</ion-segment-button>\n      <ion-segment-button value="past">Past</ion-segment-button>\n    </ion-segment>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content class="tab-page">\n  <div *ngIf="loading" class="center-pad"><ion-spinner name="crescent"></ion-spinner></div>\n  <game-card *ngFor="let g of list" [game]="g" [status]="status(g)" [badge]="badge(g)" (open)="open(g)"></game-card>\n  <empty-state *ngIf="!loading && !list.length" icon="calendar"\n    [title]="segment === \'hosting\' ? \'You are not hosting anything\' : segment === \'past\' ? \'No past games\' : \'No upcoming games\'"\n    [text]="segment === \'past\' ? \'Games you played will show up here.\' : \'Join one from Discover or host your own.\'">\n    <button ion-button round small class="btn-small" *ngIf="segment !== \'past\'" (click)="host()">Host a game</button>\n  </empty-state>\n  <div class="nav-clearance"></div>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/my-games/my-games.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */], __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], MyGamesPage);
    return MyGamesPage;
}());

//# sourceMappingURL=my-games.js.map

/***/ }),

/***/ 121:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return CreateCommunityPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__models_models__ = __webpack_require__(35);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__community_details_community_details__ = __webpack_require__(30);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};







var CreateCommunityPage = /** @class */ (function () {
    function CreateCommunityPage(nav, auth, data, ui) {
        this.nav = nav;
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.sports = __WEBPACK_IMPORTED_MODULE_5__models_models__["d" /* SPORTS */];
        this.levels = __WEBPACK_IMPORTED_MODULE_5__models_models__["b" /* LEVELS */];
        this.areas = __WEBPACK_IMPORTED_MODULE_5__models_models__["a" /* AREAS */];
        this.name = '';
        this.description = '';
        this.sport = 'Football';
        this.area = 'Manama';
        this.level = 'Intermediate';
        this.schedule = '';
        this.isPrivate = false;
        this.submitted = false;
        this.busy = false;
        var me = this.auth.profile;
        if (me) {
            this.area = me.area;
            this.level = me.level;
            if (me.sports.length) {
                this.sport = me.sports[0];
            }
        }
    }
    CreateCommunityPage.prototype.create = function () {
        return __awaiter(this, void 0, void 0, function () {
            var id, e_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.submitted = true;
                        if (!this.name.trim() || this.name.trim().length < 3 || this.busy) {
                            return [2 /*return*/];
                        }
                        this.busy = true;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 4, 5, 6]);
                        return [4 /*yield*/, this.data.createCommunity({
                                name: this.name.trim(), description: this.description.trim(), sport: this.sport, area: this.area,
                                level: this.level, schedule: this.schedule.trim(), isPrivate: this.isPrivate
                            })];
                    case 2:
                        id = _a.sent();
                        this.ui.toast('Community created 🎉', 'success');
                        return [4 /*yield*/, this.nav.push(__WEBPACK_IMPORTED_MODULE_6__community_details_community_details__["a" /* CommunityDetailsPage */], { id: id })];
                    case 3:
                        _a.sent();
                        this.nav.remove(this.nav.length() - 2, 1);
                        return [3 /*break*/, 6];
                    case 4:
                        e_1 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_1), 'error');
                        return [3 /*break*/, 6];
                    case 5:
                        this.busy = false;
                        return [7 /*endfinally*/];
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    CreateCommunityPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-create-community',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/create-community/create-community.html"*/'<ion-header no-border class="tab-header">\n  <ion-navbar transparent><ion-title></ion-title></ion-navbar>\n</ion-header>\n\n<ion-content class="form-page" padding-horizontal>\n  <div class="form-title"><small>New community</small><h1>Your community</h1></div>\n\n  <label class="pa-label">NAME</label>\n  <div class="pa-field" [class.invalid]="submitted && name.trim().length < 3">\n    <ion-input type="text" [(ngModel)]="name" placeholder="Manama Night Ballers" maxlength="50"></ion-input>\n  </div>\n  <div class="pa-error" *ngIf="submitted && name.trim().length < 3">Give your community a name (3+ characters).</div>\n\n  <label class="pa-label">DESCRIPTION</label>\n  <div class="pa-field area">\n    <ion-textarea [(ngModel)]="description" rows="3" maxlength="300" placeholder="What is this crew about?"></ion-textarea>\n  </div>\n\n  <label class="pa-label">SPORT</label>\n  <div class="sport-grid">\n    <button class="sport-tile" *ngFor="let s of sports" [class.active]="sport === s.key" (click)="sport = s.key"><span>{{ s.emoji }}</span>{{ s.key }}</button>\n  </div>\n\n  <label class="pa-label">LOCATION</label>\n  <div class="chip-row scroll">\n    <button class="pa-chip" *ngFor="let a of areas" [class.active]="area === a.name" (click)="area = a.name">{{ a.name }}</button>\n  </div>\n\n  <label class="pa-label">SKILL LEVEL</label>\n  <div class="chip-row">\n    <button class="pa-chip" *ngFor="let l of levels" [class.active]="level === l" (click)="level = l">{{ l }}</button>\n  </div>\n\n  <label class="pa-label">WHEN DO YOU PLAY? (OPTIONAL)</label>\n  <div class="pa-field"><ion-input type="text" [(ngModel)]="schedule" placeholder="Weeknights, Fri evenings…" maxlength="40"></ion-input></div>\n\n  <label class="pa-label">PRIVACY</label>\n  <div class="privacy-grid">\n    <button class="privacy" [class.active]="!isPrivate" (click)="isPrivate = false"><ion-icon name="globe"></ion-icon><b>Public</b><span>Anyone can join</span></button>\n    <button class="privacy" [class.active]="isPrivate" (click)="isPrivate = true"><ion-icon name="lock"></ion-icon><b>Private</b><span>Approval required</span></button>\n  </div>\n\n  <button ion-button block round class="btn-primary mt" (click)="create()" [disabled]="busy">\n    <ion-spinner name="crescent" *ngIf="busy"></ion-spinner><span *ngIf="!busy">Create community</span>\n  </button>\n  <div class="nav-clearance"></div>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/create-community/create-community.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */], __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], CreateCommunityPage);
    return CreateCommunityPage;
}());

//# sourceMappingURL=create-community.js.map

/***/ }),

/***/ 131:
/***/ (function(module, exports) {

function webpackEmptyAsyncContext(req) {
	// Here Promise.resolve().then() is used instead of new Promise() to prevent
	// uncatched exception popping up in devtools
	return Promise.resolve().then(function() {
		throw new Error("Cannot find module '" + req + "'.");
	});
}
webpackEmptyAsyncContext.keys = function() { return []; };
webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
module.exports = webpackEmptyAsyncContext;
webpackEmptyAsyncContext.id = 131;

/***/ }),

/***/ 15:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (immutable) */ __webpack_exports__["t"] = sportInfo;
/* harmony export (immutable) */ __webpack_exports__["w"] = toDate;
/* harmony export (immutable) */ __webpack_exports__["k"] = gameWhen;
/* harmony export (immutable) */ __webpack_exports__["h"] = gameDay;
/* harmony export (immutable) */ __webpack_exports__["j"] = gameTime;
/* harmony export (immutable) */ __webpack_exports__["v"] = timeAgo;
/* harmony export (immutable) */ __webpack_exports__["l"] = initials;
/* harmony export (immutable) */ __webpack_exports__["u"] = spotsLeft;
/* harmony export (immutable) */ __webpack_exports__["i"] = gameEnded;
/* unused harmony export isDemoGame */
/* harmony export (immutable) */ __webpack_exports__["m"] = isNoShow;
/* harmony export (immutable) */ __webpack_exports__["d"] = canMarkAttendance;
/* harmony export (immutable) */ __webpack_exports__["b"] = attendanceStats;
/* harmony export (immutable) */ __webpack_exports__["p"] = rateablePlayers;
/* harmony export (immutable) */ __webpack_exports__["q"] = ratingMap;
/* harmony export (immutable) */ __webpack_exports__["x"] = unratedCount;
/* harmony export (immutable) */ __webpack_exports__["n"] = pendingTask;
/* harmony export (immutable) */ __webpack_exports__["g"] = gameBadge;
/* harmony export (immutable) */ __webpack_exports__["c"] = averageRating;
/* harmony export (immutable) */ __webpack_exports__["o"] = priceLabel;
/* harmony export (immutable) */ __webpack_exports__["a"] = areaDistance;
/* harmony export (immutable) */ __webpack_exports__["f"] = communityMatch;
/* harmony export (immutable) */ __webpack_exports__["r"] = resizeImage;
/* harmony export (immutable) */ __webpack_exports__["s"] = slugHandle;
/* harmony export (immutable) */ __webpack_exports__["e"] = cleanHandle;
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0_moment__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0_moment___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_0_moment__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__models_models__ = __webpack_require__(35);


function sportInfo(key) {
    return __WEBPACK_IMPORTED_MODULE_1__models_models__["d" /* SPORTS */].filter(function (s) { return s.key === key; })[0] || __WEBPACK_IMPORTED_MODULE_1__models_models__["d" /* SPORTS */][0];
}
function toDate(ts) {
    if (!ts) {
        return new Date();
    }
    if (ts.toDate) {
        return ts.toDate();
    }
    if (ts.seconds) {
        return new Date(ts.seconds * 1000);
    }
    return new Date(ts);
}
/** "Thu, 29 Oct · 8:30 PM" */
function gameWhen(ts) {
    return __WEBPACK_IMPORTED_MODULE_0_moment___default()(toDate(ts)).format('ddd, D MMM · h:mm A');
}
function gameDay(ts) { return __WEBPACK_IMPORTED_MODULE_0_moment___default()(toDate(ts)).format('ddd, D MMM'); }
function gameTime(ts) { return __WEBPACK_IMPORTED_MODULE_0_moment___default()(toDate(ts)).format('h:mm A'); }
function timeAgo(ts) {
    var m = __WEBPACK_IMPORTED_MODULE_0_moment___default()(toDate(ts));
    var diff = __WEBPACK_IMPORTED_MODULE_0_moment___default()().diff(m, 'seconds');
    if (diff < 60) {
        return 'now';
    }
    if (diff < 3600) {
        return Math.floor(diff / 60) + 'm';
    }
    if (diff < 86400) {
        return Math.floor(diff / 3600) + 'h';
    }
    if (diff < 86400 * 7) {
        return Math.floor(diff / 86400) + 'd';
    }
    return m.format('D MMM');
}
function initials(name) {
    if (!name) {
        return '?';
    }
    var parts = name.trim().split(/\s+/);
    return ((parts[0] || '')[0] + ((parts[1] || '')[0] || '')).toUpperCase();
}
function spotsLeft(g) {
    return Math.max(0, g.maxPlayers - (g.playerIds || []).length);
}
/** A game is finished once its start time plus its duration has passed. */
function gameEnded(g) {
    return toDate(g.startAt).getTime() + (g.durationMin || 90) * 60000 <= Date.now();
}
/* ---------- attendance & ratings ---------- */
/** Demo games have no real host, so they never count towards attendance or ratings. */
function isDemoGame(g) { return (g.hostId || '').indexOf('seed_') === 0; }
function isNoShow(g, uid) { return !!g.attendance && g.attendance[uid] === false; }
/** Only the host, once the game is over and at least one other player joined. */
function canMarkAttendance(g, uid) {
    return g.hostId === uid && !isDemoGame(g) && gameEnded(g) && (g.playerIds || []).length >= 2;
}
/** Share of attendance-marked games the player showed up to. Cancelled games are deleted, so they never count. */
function attendanceStats(games, uid) {
    var marked = (games || []).filter(function (g) { return !isDemoGame(g) && g.attendance && typeof g.attendance[uid] === 'boolean'; });
    var attended = marked.filter(function (g) { return g.attendance[uid]; }).length;
    return { attended: attended, total: marked.length, percent: marked.length ? Math.round(attended / marked.length * 100) : null };
}
/** Team mates `uid` may rate for this game: both played a finished game together. */
function rateablePlayers(g, uid) {
    if (isDemoGame(g) || !gameEnded(g) || (g.playerIds || []).indexOf(uid) === -1 || isNoShow(g, uid)) {
        return [];
    }
    return (g.players || []).filter(function (p) { return p.uid !== uid && g.playerIds.indexOf(p.uid) > -1 && !isNoShow(g, p.uid); });
}
function ratingMap(list) {
    var map = {};
    list.forEach(function (r) { (map[r.gameId] = map[r.gameId] || {})[r.ratedId] = r.stars; });
    return map;
}
function unratedCount(g, uid, mine) {
    var done = mine[g.id] || {};
    return rateablePlayers(g, uid).filter(function (p) { return !done[p.uid]; }).length;
}
/** What the player still has to do for a finished game ('' = nothing). `mine` is null until loaded. */
function pendingTask(g, uid, mine) {
    if (canMarkAttendance(g, uid) && !g.attendance) {
        return 'attendance';
    }
    return mine && unratedCount(g, uid, mine) > 0 ? 'rate' : '';
}
/** Small label shown on finished game cards. */
function gameBadge(g, uid, mine) {
    if (!gameEnded(g) || (g.playerIds || []).indexOf(uid) === -1) {
        return null;
    }
    var task = pendingTask(g, uid, mine);
    if (task === 'attendance') {
        return { text: 'Mark attendance', kind: 'todo' };
    }
    if (isNoShow(g, uid)) {
        return { text: 'No-show', kind: 'bad' };
    }
    if (task === 'rate') {
        return { text: 'Rate players', kind: 'soft' };
    }
    return g.attendance ? { text: 'Attended', kind: 'good' } : null;
}
/** Average stars (one decimal), or null when the player has no ratings yet. */
function averageRating(u) {
    return u && u.ratingCount ? Math.round(u.ratingSum / u.ratingCount * 10) / 10 : null;
}
function priceLabel(p) { return p > 0 ? 'BD ' + p : 'Free'; }
function haversine(lat1, lng1, lat2, lng2) {
    var R = 6371, rad = Math.PI / 180;
    var dLat = (lat2 - lat1) * rad, dLng = (lng2 - lng1) * rad;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
/** Approximate distance (km) between two Bahrain areas (centre to centre). */
function areaDistance(from, to) {
    var a = __WEBPACK_IMPORTED_MODULE_1__models_models__["a" /* AREAS */].filter(function (x) { return x.name === from; })[0];
    var b = __WEBPACK_IMPORTED_MODULE_1__models_models__["a" /* AREAS */].filter(function (x) { return x.name === to; })[0];
    if (!a || !b) {
        return 0;
    }
    if (a.name === b.name) {
        return 1.2;
    }
    return Math.round(haversine(a.lat, a.lng, b.lat, b.lng) * 10) / 10;
}
/** Simulated "AI" match between a user and a community (0..99). */
function communityMatch(c, me) {
    var score = 40;
    var why = [];
    var sports = (me && me.sports) || [];
    if (sports.indexOf(c.sport) > -1) {
        score += 30;
        why.push('you love ' + c.sport.toLowerCase());
    }
    if (me && c.level === me.level) {
        score += 12;
        why.push(c.level.toLowerCase() + ' level like you');
    }
    if (me) {
        var d = areaDistance(me.area, c.area);
        if (d <= 3) {
            score += 14;
            why.push('close to ' + me.area);
        }
        else if (d <= 8) {
            score += 7;
            why.push('near ' + me.area);
        }
    }
    if (me && c.memberIds && me.followingIds) {
        var n = c.memberIds.filter(function (id) { return me.followingIds.indexOf(id) > -1; }).length;
        if (n > 0) {
            score += Math.min(6, n * 3);
            why.push(n + ' player' + (n > 1 ? 's' : '') + ' you follow');
        }
    }
    score = Math.min(99, score);
    return { score: score, reasons: why.length ? 'Because ' + why.join(', ') + '.' : 'A popular crew in Bahrain.' };
}
/** Resize / compress an image file in the browser before uploading. */
function resizeImage(file, maxSide, quality) {
    if (maxSide === void 0) { maxSide = 1280; }
    if (quality === void 0) { quality = 0.8; }
    return new Promise(function (resolve, reject) {
        var reader = new FileReader();
        reader.onerror = function () { return reject(reader.error); };
        reader.onload = function () {
            var img = new Image();
            img.onerror = function () { return reject(new Error('Invalid image')); };
            img.onload = function () {
                var ratio = Math.min(1, maxSide / Math.max(img.width, img.height));
                var canvas = document.createElement('canvas');
                canvas.width = Math.round(img.width * ratio);
                canvas.height = Math.round(img.height * ratio);
                canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
                if (canvas.toBlob) {
                    canvas.toBlob(function (b) { return b ? resolve(b) : reject(new Error('Compression failed')); }, 'image/jpeg', quality);
                }
                else {
                    reject(new Error('Not supported'));
                }
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
    });
}
function slugHandle(name) {
    return cleanHandle(name) || 'player';
}
/** Lowercase letters, digits and dots only. Empty when nothing usable was typed. */
function cleanHandle(text) {
    return (text || '').toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.+|\.+$/g, '');
}
//# sourceMappingURL=utils.js.map

/***/ }),

/***/ 173:
/***/ (function(module, exports) {

function webpackEmptyAsyncContext(req) {
	// Here Promise.resolve().then() is used instead of new Promise() to prevent
	// uncatched exception popping up in devtools
	return Promise.resolve().then(function() {
		throw new Error("Cannot find module '" + req + "'.");
	});
}
webpackEmptyAsyncContext.keys = function() { return []; };
webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
module.exports = webpackEmptyAsyncContext;
webpackEmptyAsyncContext.id = 173;

/***/ }),

/***/ 220:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return FIREBASE_CONFIG; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return APP_URL; });
/**
 * Firebase web config.
 * Firebase Console > Project settings > General > Your apps > Web app > SDK setup and configuration
 * Replace the placeholder values below with your own project's values.
 * Also enable: Authentication > Sign-in method > Email/Password
 *              Firestore Database, and Storage.
 */
var FIREBASE_CONFIG = {
    apiKey: "AIzaSyBjV325YqVHNlZZ7vXD6Q_bjRXZMyIlYrw",
    authDomain: "playat-pro.firebaseapp.com",
    projectId: "playat-pro",
    storageBucket: "playat-pro.firebasestorage.app",
    messagingSenderId: "173103088744",
    appId: "1:173103088744:web:a04dbb1c9019f21f1627dd",
    measurementId: "G-J2C0GQ5WTZ"
};
/** Public web address of the app (Firebase Hosting). Used in shared game links. */
var APP_URL = 'https://playat-pro.web.app';
//# sourceMappingURL=firebase.config.js.map

/***/ }),

/***/ 23:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return GameDetailsPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__providers_utils__ = __webpack_require__(15);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__attendance_attendance__ = __webpack_require__(117);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__rate_players_rate_players__ = __webpack_require__(118);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__player_profile_player_profile__ = __webpack_require__(29);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__community_details_community_details__ = __webpack_require__(30);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_10__app_firebase_config__ = __webpack_require__(220);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};











var GameDetailsPage = /** @class */ (function () {
    function GameDetailsPage(nav, params, auth, data, ui) {
        var _this = this;
        this.nav = nav;
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.notFound = false;
        this.busy = false;
        this.mine = null;
        this.subs = [];
        var id = params.get('id');
        this.subs.push(this.auth.profile$.subscribe(function (p) { return _this.me = p; }));
        this.subs.push(this.data.watchGame(id).subscribe(function (g) {
            _this.game = g;
            _this.notFound = !g;
        }, function (e) { return _this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e), 'error'); }));
        this.subs.push(this.data.watchMyRatings().subscribe(function (r) { return _this.mine = Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["q" /* ratingMap */])(r); }, function () { }));
    }
    GameDetailsPage.prototype.ngOnDestroy = function () { this.subs.forEach(function (s) { return s.unsubscribe(); }); };
    Object.defineProperty(GameDetailsPage.prototype, "auth_uid", {
        get: function () { return this.auth.uid; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameDetailsPage.prototype, "joined", {
        get: function () { return !!this.game && this.game.playerIds.indexOf(this.auth.uid) > -1; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameDetailsPage.prototype, "isHost", {
        get: function () { return !!this.game && this.game.hostId === this.auth.uid; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameDetailsPage.prototype, "full", {
        get: function () { return !!this.game && Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["u" /* spotsLeft */])(this.game) === 0; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameDetailsPage.prototype, "over", {
        get: function () { return !!this.game && Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["i" /* gameEnded */])(this.game); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameDetailsPage.prototype, "pct", {
        get: function () { return this.game ? Math.min(100, (this.game.playerIds.length / this.game.maxPlayers) * 100) : 0; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameDetailsPage.prototype, "day", {
        get: function () { return Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["h" /* gameDay */])(this.game.startAt); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameDetailsPage.prototype, "time", {
        get: function () { return Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["j" /* gameTime */])(this.game.startAt) + ' · ' + this.game.durationMin + ' min'; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameDetailsPage.prototype, "price", {
        get: function () { return Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["o" /* priceLabel */])(this.game.price); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameDetailsPage.prototype, "distance", {
        get: function () { return this.me ? Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["a" /* areaDistance */])(this.me.area, this.game.area) : 0; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameDetailsPage.prototype, "canMark", {
        /* ---- after the game ---- */
        get: function () { return !!this.game && Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["d" /* canMarkAttendance */])(this.game, this.auth.uid); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameDetailsPage.prototype, "missed", {
        get: function () { return !!this.game && Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["m" /* isNoShow */])(this.game, this.auth.uid); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameDetailsPage.prototype, "rateTotal", {
        get: function () { return this.game && this.mine ? Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["p" /* rateablePlayers */])(this.game, this.auth.uid).length : 0; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameDetailsPage.prototype, "rateLeft", {
        get: function () { return this.rateTotal ? Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["x" /* unratedCount */])(this.game, this.auth.uid, this.mine) : 0; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameDetailsPage.prototype, "presentCount", {
        get: function () {
            var _this = this;
            return this.game.playerIds.filter(function (id) { return !Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["m" /* isNoShow */])(_this.game, id); }).length;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameDetailsPage.prototype, "showAfter", {
        get: function () { return this.over && (this.canMark || this.rateTotal > 0 || (this.joined && !!this.game.attendance)); },
        enumerable: true,
        configurable: true
    });
    /** 'came' / 'missed' once the host marked attendance. */
    GameDetailsPage.prototype.presence = function (uid) {
        var a = this.game.attendance;
        return !a || a[uid] === undefined ? '' : a[uid] ? 'came' : 'missed';
    };
    GameDetailsPage.prototype.markAttendance = function () { this.nav.push(__WEBPACK_IMPORTED_MODULE_6__attendance_attendance__["a" /* AttendancePage */], { id: this.game.id }); };
    GameDetailsPage.prototype.ratePlayers = function () { this.nav.push(__WEBPACK_IMPORTED_MODULE_7__rate_players_rate_players__["a" /* RatePlayersPage */], { id: this.game.id }); };
    GameDetailsPage.prototype.toggleJoin = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a, e_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (this.busy) {
                            return [2 /*return*/];
                        }
                        _a = this.joined;
                        if (!_a) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.ui.confirm('Leave game', 'Free up your spot in ' + this.game.title + '?', 'Leave', true)];
                    case 1:
                        _a = !(_b.sent());
                        _b.label = 2;
                    case 2:
                        if (_a) {
                            return [2 /*return*/];
                        }
                        this.busy = true;
                        _b.label = 3;
                    case 3:
                        _b.trys.push([3, 8, 9, 10]);
                        if (!this.joined) return [3 /*break*/, 5];
                        return [4 /*yield*/, this.data.leaveGame(this.game.id)];
                    case 4:
                        _b.sent();
                        this.ui.toast('You left the game', 'info');
                        return [3 /*break*/, 7];
                    case 5: return [4 /*yield*/, this.data.joinGame(this.game.id)];
                    case 6:
                        _b.sent();
                        this.ui.toast("You're in! See you on the pitch 🎉", 'success');
                        _b.label = 7;
                    case 7: return [3 /*break*/, 10];
                    case 8:
                        e_1 = _b.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_1), 'error');
                        return [3 /*break*/, 10];
                    case 9:
                        this.busy = false;
                        return [7 /*endfinally*/];
                    case 10: return [2 /*return*/];
                }
            });
        });
    };
    GameDetailsPage.prototype.cancel = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.ui.confirm('Cancel game', 'All players will be notified. This cannot be undone.', 'Cancel game', true)];
                    case 1:
                        if (!(_a.sent())) {
                            return [2 /*return*/];
                        }
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, this.data.cancelGame(this.game)];
                    case 3:
                        _a.sent();
                        this.ui.toast('Game cancelled', 'info');
                        this.nav.pop();
                        return [3 /*break*/, 5];
                    case 4:
                        e_2 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_2), 'error');
                        return [3 /*break*/, 5];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    GameDetailsPage.prototype.share = function () {
        return __awaiter(this, void 0, void 0, function () {
            var g, url, text, nav, e_3, e_4;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!this.game) {
                            return [2 /*return*/];
                        }
                        g = this.game;
                        url = __WEBPACK_IMPORTED_MODULE_10__app_firebase_config__["a" /* APP_URL */] + '/?game=' + encodeURIComponent(g.id);
                        text = [
                            g.title + ' — join me on PlayAT!',
                            '🏅 ' + g.sport + ' · ' + g.level,
                            '📅 ' + this.day + ' · ' + this.time,
                            '📍 ' + g.venue + ', ' + g.area,
                            '💰 ' + this.price,
                            '👥 ' + g.playerIds.length + '/' + g.maxPlayers + ' players'
                        ].join('\n');
                        nav = navigator;
                        if (!nav.share) return [3 /*break*/, 4];
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, nav.share({ title: g.title, text: text, url: url })];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                    case 3:
                        e_3 = _a.sent();
                        if (e_3 && e_3.name === 'AbortError') {
                            return [2 /*return*/];
                        }
                        return [3 /*break*/, 4];
                    case 4:
                        _a.trys.push([4, 6, , 7]);
                        return [4 /*yield*/, nav.clipboard.writeText(text + '\n' + url)];
                    case 5:
                        _a.sent();
                        this.ui.toast('Game link and details copied', 'success');
                        return [3 /*break*/, 7];
                    case 6:
                        e_4 = _a.sent();
                        this.ui.alert('Share', text.replace(/\n/g, '<br>') + '<br>' + url);
                        return [3 /*break*/, 7];
                    case 7: return [2 /*return*/];
                }
            });
        });
    };
    GameDetailsPage.prototype.openPlayer = function (uid) {
        if (uid === this.auth.uid) {
            this.nav.parent ? this.nav.parent.select(4) : null;
            return;
        }
        this.nav.push(__WEBPACK_IMPORTED_MODULE_8__player_profile_player_profile__["a" /* PlayerProfilePage */], { uid: uid });
    };
    GameDetailsPage.prototype.openCommunity = function () { this.nav.push(__WEBPACK_IMPORTED_MODULE_9__community_details_community_details__["a" /* CommunityDetailsPage */], { id: this.game.communityId }); };
    GameDetailsPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-game-details',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/game-details/game-details.html"*/'<ion-header no-border class="overlay-header">\n  <ion-navbar transparent>\n    <ion-buttons end>\n      <button ion-button icon-only class="round-fab light" (click)="share()"><ion-icon name="share"></ion-icon></button>\n    </ion-buttons>\n  </ion-navbar>\n</ion-header>\n\n<ion-content class="detail-page" fullscreen>\n  <div *ngIf="!game && !notFound" class="center-pad"><ion-spinner name="crescent"></ion-spinner></div>\n  <empty-state *ngIf="notFound" icon="alert" title="Game not found" text="It may have been cancelled by the host."></empty-state>\n\n  <ng-container *ngIf="game">\n    <sport-cover [sport]="game.sport" [height]="260"></sport-cover>\n    <div class="sheet">\n      <div class="d-tag">{{ game.sport | uppercase }} · {{ price }}</div>\n      <h1 class="d-title">{{ game.title }}</h1>\n      <span class="d-chip" *ngIf="game.communityName" (click)="openCommunity()" tappable>{{ game.communityName }}</span>\n\n      <div class="finished-banner" *ngIf="over"><ion-icon name="flag"></ion-icon> This game has finished</div>\n\n      <div class="card after-card" *ngIf="showAfter">\n        <h4>After the game</h4>\n\n        <div class="after-row" *ngIf="canMark">\n          <div class="ar-icon"><ion-icon name="checkmark-circle"></ion-icon></div>\n          <div class="ar-text">\n            <b>Attendance</b>\n            <span *ngIf="!game.attendance">Not marked yet</span>\n            <span *ngIf="game.attendance">{{ presentCount }} of {{ game.playerIds.length }} showed up</span>\n          </div>\n          <button ion-button round small class="btn-small" [outline]="!!game.attendance" (click)="markAttendance()">\n            {{ game.attendance ? \'Edit\' : \'Mark attendance\' }}</button>\n        </div>\n\n        <div class="after-row" *ngIf="!canMark && joined && game.attendance">\n          <div class="ar-icon" [class.bad]="missed"><ion-icon [name]="missed ? \'close-circle\' : \'checkmark-circle\'"></ion-icon></div>\n          <div class="ar-text">\n            <b>{{ missed ? \'Marked as no-show\' : \'You showed up\' }}</b>\n            <span>{{ missed ? \'Think this is wrong? Ask \' + game.hostName + \' to correct it.\' : \'Counted in your reliability score\' }}</span>\n          </div>\n        </div>\n\n        <div class="after-row" *ngIf="rateTotal">\n          <div class="ar-icon"><ion-icon name="star"></ion-icon></div>\n          <div class="ar-text">\n            <b>Player ratings</b>\n            <span>{{ rateTotal - rateLeft }} of {{ rateTotal }} rated</span>\n          </div>\n          <button ion-button round small class="btn-small" [outline]="!rateLeft" (click)="ratePlayers()">\n            {{ rateLeft ? \'Rate players\' : \'Edit\' }}</button>\n        </div>\n      </div>\n\n      <div class="tile-grid">\n        <div class="tile"><span><ion-icon name="calendar"></ion-icon> Date</span><b>{{ day }}</b></div>\n        <div class="tile"><span><ion-icon name="time"></ion-icon> Time</span><b>{{ time }}</b></div>\n        <div class="tile"><span><ion-icon name="speedometer"></ion-icon> Skill</span><b>{{ game.level }}</b></div>\n        <div class="tile"><span><ion-icon name="pin"></ion-icon> Area</span><b>{{ game.area }} · {{ distance }} km</b></div>\n      </div>\n\n      <div class="card">\n        <h4>{{ game.venue }}</h4>\n        <p>{{ game.description || \'No extra details from the host.\' }}</p>\n      </div>\n\n      <div class="card">\n        <div class="card-head"><h4><ion-icon name="people"></ion-icon> Players</h4><b>{{ game.playerIds.length }}/{{ game.maxPlayers }}</b></div>\n        <div class="progress big"><div [style.width.%]="pct"></div></div>\n        <div class="player-chips">\n          <div class="player-chip" *ngFor="let p of game.players" (click)="openPlayer(p.uid)" [class.missed]="presence(p.uid) === \'missed\'" tappable>\n            <pa-avatar [name]="p.name" [photo]="p.photoURL" [size]="26"></pa-avatar>\n            <span>{{ p.uid === auth_uid ? \'You\' : p.name }}</span>\n            <ion-icon *ngIf="presence(p.uid)" class="pc-mark" [name]="presence(p.uid) === \'came\' ? \'checkmark-circle\' : \'close-circle\'"\n              [attr.aria-label]="presence(p.uid) === \'came\' ? \'Showed up\' : \'No-show\'"></ion-icon>\n          </div>\n        </div>\n        <div class="hosted">Hosted by <b>{{ game.hostName }}</b></div>\n      </div>\n\n      <div class="cta-row">\n        <button ion-button round class="btn-soft grow" *ngIf="over" disabled>{{ !joined ? \'Game finished\' : missed ? \'Finished · You missed it\' : \'Finished · You played\' }}</button>\n        <button ion-button round class="btn-primary grow" *ngIf="!over && !joined" [disabled]="busy || full" (click)="toggleJoin()">\n          <ion-spinner name="crescent" *ngIf="busy"></ion-spinner>\n          <span *ngIf="!busy">{{ full ? \'Game is full\' : \'Join game · \' + price }}</span>\n        </button>\n        <button ion-button round class="btn-soft grow" *ngIf="!over && joined" [disabled]="busy || isHost" (click)="toggleJoin()">\n          <ion-icon name="checkmark" start></ion-icon> {{ isHost ? "You\'re hosting" : "You\'re in · Leave" }}\n        </button>\n        <button ion-button round outline class="btn-outline" (click)="share()">Share</button>\n      </div>\n      <button ion-button block clear color="danger" *ngIf="isHost && !over" (click)="cancel()">Cancel this game</button>\n    </div>\n    <div class="nav-clearance"></div>\n  </ng-container>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/game-details/game-details.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["k" /* NavParams */], __WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */],
            __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], GameDetailsPage);
    return GameDetailsPage;
}());

//# sourceMappingURL=game-details.js.map

/***/ }),

/***/ 29:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return PlayerProfilePage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__providers_utils__ = __webpack_require__(15);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__game_details_game_details__ = __webpack_require__(23);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__community_details_community_details__ = __webpack_require__(30);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__follow_list_follow_list__ = __webpack_require__(119);
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};









var PlayerProfilePage = /** @class */ (function () {
    function PlayerProfilePage(nav, params, auth, data, ui) {
        var _this = this;
        this.nav = nav;
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.notFound = false;
        this.posts = [];
        this.games = [];
        this.busy = false;
        this.subs = [];
        var uid = params.get('uid');
        this.subs.push(this.auth.profile$.subscribe(function (p) { return _this.me = p; }));
        this.subs.push(this.data.watchUser(uid).subscribe(function (u) {
            _this.user = u ? __assign({}, u, { uid: uid }) : null;
            _this.notFound = !u;
        }, function (e) { return _this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e), 'error'); }));
        this.subs.push(this.data.watchUserPosts(uid).subscribe(function (p) { return _this.posts = p.sort(function (a, b) { return Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["w" /* toDate */])(b.createdAt).getTime() - Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["w" /* toDate */])(a.createdAt).getTime(); }); }, function () { }));
        this.subs.push(this.data.watchMyGames(uid).subscribe(function (g) { return _this.games = g; }, function () { }));
    }
    PlayerProfilePage.prototype.ngOnDestroy = function () { this.subs.forEach(function (s) { return s.unsubscribe(); }); };
    Object.defineProperty(PlayerProfilePage.prototype, "following", {
        get: function () { return !!this.me && !!this.user && (this.me.followingIds || []).indexOf(this.user.uid) > -1; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PlayerProfilePage.prototype, "upcoming", {
        get: function () { return this.games.filter(function (g) { return !Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["i" /* gameEnded */])(g); }); },
        enumerable: true,
        configurable: true
    });
    PlayerProfilePage.prototype.toggleFollow = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a, e_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (this.busy) {
                            return [2 /*return*/];
                        }
                        this.busy = true;
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 6, 7, 8]);
                        if (!this.following) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.data.unfollow(this.user)];
                    case 2:
                        _a = _b.sent();
                        return [3 /*break*/, 5];
                    case 3: return [4 /*yield*/, this.data.follow(this.user)];
                    case 4:
                        _a = _b.sent();
                        _b.label = 5;
                    case 5:
                        _a;
                        return [3 /*break*/, 8];
                    case 6:
                        e_1 = _b.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_1), 'error');
                        return [3 /*break*/, 8];
                    case 7:
                        this.busy = false;
                        return [7 /*endfinally*/];
                    case 8: return [2 /*return*/];
                }
            });
        });
    };
    PlayerProfilePage.prototype.openFollows = function (mode) { this.nav.push(__WEBPACK_IMPORTED_MODULE_8__follow_list_follow_list__["a" /* FollowListPage */], { uid: this.user.uid, mode: mode }); };
    PlayerProfilePage.prototype.openGame = function (g) { this.nav.push(__WEBPACK_IMPORTED_MODULE_6__game_details_game_details__["a" /* GameDetailsPage */], { id: typeof g === 'string' ? g : g.id }); };
    PlayerProfilePage.prototype.openCommunity = function (p) { if (p.communityId) {
        this.nav.push(__WEBPACK_IMPORTED_MODULE_7__community_details_community_details__["a" /* CommunityDetailsPage */], { id: p.communityId });
    } };
    PlayerProfilePage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-player-profile',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/player-profile/player-profile.html"*/'<ion-header no-border class="tab-header">\n  <ion-navbar transparent><ion-title>Player</ion-title></ion-navbar>\n</ion-header>\n\n<ion-content class="tab-page">\n  <div *ngIf="!user && !notFound" class="center-pad"><ion-spinner name="crescent"></ion-spinner></div>\n  <empty-state *ngIf="notFound" icon="person" title="Player not found" text="This account may have been removed."></empty-state>\n\n  <ng-container *ngIf="user">\n    <profile-card [user]="user" [games]="games"\n      (followersTap)="openFollows(\'followers\')" (followingTap)="openFollows(\'following\')">\n      <button ion-button small round class="btn-small" [outline]="following" (click)="toggleFollow()" [disabled]="busy">\n        {{ following ? \'Following\' : \'Follow\' }}</button>\n    </profile-card>\n\n    <div class="sec-head"><h3>Upcoming games</h3></div>\n    <game-card *ngFor="let g of upcoming" [game]="g" (open)="openGame($event)"></game-card>\n    <empty-state *ngIf="!upcoming.length" icon="calendar" title="No upcoming games" text=""></empty-state>\n\n    <div class="sec-head"><h3>Posts ({{ posts.length }})</h3></div>\n    <post-card *ngFor="let p of posts" [post]="p" (openGame)="openGame($event)" (openCommunity)="openCommunity($event)"></post-card>\n    <empty-state *ngIf="!posts.length" icon="images" title="No posts yet" text=""></empty-state>\n  </ng-container>\n  <div class="nav-clearance"></div>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/player-profile/player-profile.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["k" /* NavParams */], __WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */],
            __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], PlayerProfilePage);
    return PlayerProfilePage;
}());

//# sourceMappingURL=player-profile.js.map

/***/ }),

/***/ 30:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return CommunityDetailsPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__providers_utils__ = __webpack_require__(15);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__game_details_game_details__ = __webpack_require__(23);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__player_profile_player_profile__ = __webpack_require__(29);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__create_game_create_game__ = __webpack_require__(62);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__create_post_create_post__ = __webpack_require__(63);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};










var CommunityDetailsPage = /** @class */ (function () {
    function CommunityDetailsPage(nav, params, auth, data, ui) {
        var _this = this;
        this.nav = nav;
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.notFound = false;
        this.segment = 'posts';
        this.posts = [];
        this.games = [];
        this.members = [];
        this.pending = [];
        this.busy = false;
        this.subs = [];
        this.memberKey = '';
        var id = params.get('id');
        this.subs.push(this.data.watchCommunity(id).subscribe(function (c) {
            _this.community = c;
            _this.notFound = !c;
            if (c) {
                _this.loadMembers(c);
            }
        }, function (e) { return _this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e), 'error'); }));
        this.subs.push(this.data.watchCommunityPosts(id).subscribe(function (p) { return _this.posts = p.sort(function (a, b) { return Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["w" /* toDate */])(b.createdAt).getTime() - Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["w" /* toDate */])(a.createdAt).getTime(); }); }, function () { }));
        this.subs.push(this.data.watchCommunityGames(id).subscribe(function (g) { return _this.games = g.sort(function (a, b) {
            // upcoming games first (soonest on top), then finished ones (latest on top)
            var done = Number(Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["i" /* gameEnded */])(a)) - Number(Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["i" /* gameEnded */])(b));
            var diff = Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["w" /* toDate */])(a.startAt).getTime() - Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["w" /* toDate */])(b.startAt).getTime();
            return done || (Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["i" /* gameEnded */])(a) ? -diff : diff);
        }); }, function () { }));
    }
    CommunityDetailsPage.prototype.ngOnDestroy = function () { this.subs.forEach(function (s) { return s.unsubscribe(); }); };
    CommunityDetailsPage.prototype.loadMembers = function (c) {
        return __awaiter(this, void 0, void 0, function () {
            var key, _a, _b, e_1;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        key = (c.memberIds || []).join() + '|' + (c.pendingIds || []).join();
                        if (key === this.memberKey) {
                            return [2 /*return*/];
                        }
                        this.memberKey = key;
                        _c.label = 1;
                    case 1:
                        _c.trys.push([1, 4, , 5]);
                        _a = this;
                        return [4 /*yield*/, this.data.getUsers(c.memberIds || [])];
                    case 2:
                        _a.members = _c.sent();
                        _b = this;
                        return [4 /*yield*/, this.data.getUsers(c.pendingIds || [])];
                    case 3:
                        _b.pending = _c.sent();
                        return [3 /*break*/, 5];
                    case 4:
                        e_1 = _c.sent();
                        return [3 /*break*/, 5];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    Object.defineProperty(CommunityDetailsPage.prototype, "emoji", {
        get: function () { return Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["t" /* sportInfo */])(this.community.sport).emoji; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(CommunityDetailsPage.prototype, "isMember", {
        get: function () { return !!this.community && (this.community.memberIds || []).indexOf(this.auth.uid) > -1; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(CommunityDetailsPage.prototype, "isPending", {
        get: function () { return !!this.community && (this.community.pendingIds || []).indexOf(this.auth.uid) > -1; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(CommunityDetailsPage.prototype, "isOwner", {
        get: function () { return !!this.community && this.community.ownerId === this.auth.uid; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(CommunityDetailsPage.prototype, "locked", {
        /** Private communities hide posts/games/members from non-members. */
        get: function () { return !!this.community && this.community.isPrivate && !this.isMember; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(CommunityDetailsPage.prototype, "btnText", {
        get: function () {
            return this.isMember ? 'Joined · Leave' : this.isPending ? 'Request sent · Cancel' : this.community.isPrivate ? 'Request access' : 'Join community';
        },
        enumerable: true,
        configurable: true
    });
    CommunityDetailsPage.prototype.toggle = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a, e_2;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (this.busy) {
                            return [2 /*return*/];
                        }
                        _a = this.isMember;
                        if (!_a) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.ui.confirm('Leave community', 'Leave ' + this.community.name + '?', 'Leave', true)];
                    case 1:
                        _a = !(_b.sent());
                        _b.label = 2;
                    case 2:
                        if (_a) {
                            return [2 /*return*/];
                        }
                        this.busy = true;
                        _b.label = 3;
                    case 3:
                        _b.trys.push([3, 8, 9, 10]);
                        if (!(this.isMember || this.isPending)) return [3 /*break*/, 5];
                        return [4 /*yield*/, this.data.leaveCommunity(this.community)];
                    case 4:
                        _b.sent();
                        return [3 /*break*/, 7];
                    case 5: return [4 /*yield*/, this.data.joinCommunity(this.community)];
                    case 6:
                        _b.sent();
                        this.ui.toast(this.community.isPrivate ? 'Request sent to the organiser' : 'Welcome to ' + this.community.name, 'success');
                        _b.label = 7;
                    case 7: return [3 /*break*/, 10];
                    case 8:
                        e_2 = _b.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_2), 'error');
                        return [3 /*break*/, 10];
                    case 9:
                        this.busy = false;
                        return [7 /*endfinally*/];
                    case 10: return [2 /*return*/];
                }
            });
        });
    };
    CommunityDetailsPage.prototype.remove = function () {
        return __awaiter(this, void 0, void 0, function () {
            var c, e_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.busy) {
                            return [2 /*return*/];
                        }
                        c = this.community;
                        return [4 /*yield*/, this.ui.confirm('Delete community', 'Delete ' + c.name + '? All members will be removed. Posts and games stay, without the community. This cannot be undone.', 'Delete', true)];
                    case 1:
                        if (!(_a.sent())) {
                            return [2 /*return*/];
                        }
                        this.busy = true;
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, 5, 6]);
                        return [4 /*yield*/, this.data.deleteCommunity(c)];
                    case 3:
                        _a.sent();
                        this.ui.toast('Community deleted', 'info');
                        this.nav.pop();
                        return [3 /*break*/, 6];
                    case 4:
                        e_3 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_3), 'error');
                        return [3 /*break*/, 6];
                    case 5:
                        this.busy = false;
                        return [7 /*endfinally*/];
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    CommunityDetailsPage.prototype.approve = function (u) {
        return __awaiter(this, void 0, void 0, function () {
            var e_4;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.data.approveMember(this.community, u.uid)];
                    case 1:
                        _a.sent();
                        this.memberKey = '';
                        return [3 /*break*/, 3];
                    case 2:
                        e_4 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_4), 'error');
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    CommunityDetailsPage.prototype.decline = function (u) {
        return __awaiter(this, void 0, void 0, function () {
            var e_5;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.data.declineMember(this.community, u.uid)];
                    case 1:
                        _a.sent();
                        this.memberKey = '';
                        return [3 /*break*/, 3];
                    case 2:
                        e_5 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_5), 'error');
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    CommunityDetailsPage.prototype.hostGame = function () { this.nav.push(__WEBPACK_IMPORTED_MODULE_8__create_game_create_game__["a" /* CreateGamePage */], { communityId: this.community.id }); };
    CommunityDetailsPage.prototype.newPost = function () { this.nav.push(__WEBPACK_IMPORTED_MODULE_9__create_post_create_post__["a" /* CreatePostPage */], { communityId: this.community.id }); };
    CommunityDetailsPage.prototype.openGame = function (g) { this.nav.push(__WEBPACK_IMPORTED_MODULE_6__game_details_game_details__["a" /* GameDetailsPage */], { id: typeof g === 'string' ? g : g.id }); };
    CommunityDetailsPage.prototype.openPlayer = function (uid) { if (uid !== this.auth.uid) {
        this.nav.push(__WEBPACK_IMPORTED_MODULE_7__player_profile_player_profile__["a" /* PlayerProfilePage */], { uid: uid });
    } };
    CommunityDetailsPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-community-details',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/community-details/community-details.html"*/'<ion-header no-border class="overlay-header">\n  <ion-navbar transparent></ion-navbar>\n</ion-header>\n\n<ion-content class="detail-page" fullscreen>\n  <div *ngIf="!community && !notFound" class="center-pad"><ion-spinner name="crescent"></ion-spinner></div>\n  <empty-state *ngIf="notFound" icon="alert" title="Community not found" text="It may have been removed."></empty-state>\n\n  <ng-container *ngIf="community">\n    <sport-cover [sport]="community.sport" [height]="220"></sport-cover>\n    <div class="sheet">\n      <div class="d-tag">{{ emoji }} {{ community.sport | uppercase }}<span *ngIf="community.isPrivate"> · PRIVATE</span></div>\n      <h1 class="d-title">{{ community.name }}</h1>\n      <div class="d-meta"><ion-icon name="pin"></ion-icon> {{ community.area }} · {{ (community.memberIds || []).length }} {{ (community.memberIds || []).length === 1 ? \'member\' : \'members\' }}<span *ngIf="community.schedule"> · {{ community.schedule }}</span></div>\n      <p class="d-desc">{{ community.description }}</p>\n\n      <button ion-button block round class="btn-primary" *ngIf="!isOwner" [class.btn-soft]="isMember || isPending" (click)="toggle()" [disabled]="busy">\n        <ion-spinner name="crescent" *ngIf="busy"></ion-spinner><span *ngIf="!busy">{{ btnText }}</span>\n      </button>\n\n      <div class="cta-row" *ngIf="isMember">\n        <button ion-button round outline small class="btn-outline grow" (click)="newPost()"><ion-icon name="create" start></ion-icon> Post</button>\n        <button ion-button round outline small class="btn-outline grow" (click)="hostGame()"><ion-icon name="calendar" start></ion-icon> Host game</button>\n      </div>\n\n      <div class="card" *ngIf="isOwner && pending.length">\n        <h4><ion-icon name="person-add"></ion-icon> Join requests ({{ pending.length }})</h4>\n        <div class="req-row" *ngFor="let u of pending">\n          <pa-avatar [name]="u.name" [photo]="u.photoURL" [size]="36"></pa-avatar>\n          <span class="grow">{{ u.name }}</span>\n          <button ion-button small round class="btn-small" (click)="approve(u)">Approve</button>\n          <button ion-button small round outline color="danger" (click)="decline(u)">Decline</button>\n        </div>\n      </div>\n\n      <div class="locked" *ngIf="locked">\n        <ion-icon name="lock"></ion-icon>\n        <p>This is a private community. Request access to see its posts, games and members.</p>\n      </div>\n\n      <ng-container *ngIf="!locked">\n        <ion-segment [(ngModel)]="segment" class="pa-segment">\n          <ion-segment-button value="posts">Posts</ion-segment-button>\n          <ion-segment-button value="games">Games</ion-segment-button>\n          <ion-segment-button value="members">Members</ion-segment-button>\n        </ion-segment>\n\n        <div *ngIf="segment === \'posts\'">\n          <post-card *ngFor="let p of posts" [post]="p" (openGame)="openGame($event)"></post-card>\n          <empty-state *ngIf="!posts.length" icon="chatbubbles" title="No posts yet" text="Be the first to post."></empty-state>\n        </div>\n        <div *ngIf="segment === \'games\'">\n          <game-card *ngFor="let g of games" [game]="g" (open)="openGame($event)"></game-card>\n          <empty-state *ngIf="!games.length" icon="calendar" title="No games scheduled" text="Host one for this community."></empty-state>\n        </div>\n        <div *ngIf="segment === \'members\'">\n          <div class="list-card" *ngFor="let m of members" (click)="openPlayer(m.uid)" tappable>\n            <pa-avatar [name]="m.name" [photo]="m.photoURL" [size]="44"></pa-avatar>\n            <div class="lc-main"><div class="lc-title">{{ m.name }} <small *ngIf="m.uid === community.ownerId" class="owner">Organiser</small></div>\n              <div class="lc-sub">{{ m.area }} · {{ m.level }}</div></div>\n          </div>\n        </div>\n      </ng-container>\n    </div>\n    <button ion-button block clear color="danger" *ngIf="isOwner" (click)="remove()" [disabled]="busy">\n      <ion-spinner name="crescent" *ngIf="busy"></ion-spinner><span *ngIf="!busy"><ion-icon name="trash"></ion-icon>&nbsp; Delete community</span>\n    </button>\n    <div class="nav-clearance"></div>\n  </ng-container>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/community-details/community-details.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["k" /* NavParams */], __WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */],
            __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], CommunityDetailsPage);
    return CommunityDetailsPage;
}());

//# sourceMappingURL=community-details.js.map

/***/ }),

/***/ 35:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "d", function() { return SPORTS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return LEVELS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return AREAS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "c", function() { return PRICES; });
var SPORTS = [
    { key: 'Football', emoji: '⚽', icon: 'football', color: '#2f6b3f' },
    { key: 'Padel', emoji: '🎾', icon: 'tennisball', color: '#7d9a1e' },
    { key: 'Basketball', emoji: '🏀', icon: 'basketball', color: '#c2551a' },
    { key: 'Volleyball', emoji: '🏐', icon: 'baseball', color: '#2b7a9b' }
];
var LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
var AREAS = [
    { name: 'Manama', lat: 26.2285, lng: 50.5860 },
    { name: 'Seef', lat: 26.2380, lng: 50.5330 },
    { name: 'Juffair', lat: 26.2150, lng: 50.6040 },
    { name: 'Riffa', lat: 26.1300, lng: 50.5550 },
    { name: 'Muharraq', lat: 26.2570, lng: 50.6110 },
    { name: 'Amwaj', lat: 26.2900, lng: 50.6600 },
    { name: 'Saar', lat: 26.1880, lng: 50.4900 },
    { name: 'Isa Town', lat: 26.1730, lng: 50.5470 }
];
var PRICES = [0, 2, 3, 5, 8];
//# sourceMappingURL=models.js.map

/***/ }),

/***/ 353:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return LoginPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__angular_forms__ = __webpack_require__(18);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__register_register__ = __webpack_require__(354);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__forgot_password_forgot_password__ = __webpack_require__(355);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};







var LoginPage = /** @class */ (function () {
    function LoginPage(nav, fb, auth, ui) {
        this.nav = nav;
        this.auth = auth;
        this.ui = ui;
        this.showPass = false;
        this.busy = false;
        this.submitted = false;
        this.form = fb.group({
            email: ['', [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required, __WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]],
            password: ['', [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required, __WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].minLength(6)]]
        });
    }
    LoginPage.prototype.login = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.submitted = true;
                        if (this.form.invalid || this.busy) {
                            return [2 /*return*/];
                        }
                        this.busy = true;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, 4, 5]);
                        return [4 /*yield*/, this.auth.login(this.form.value.email, this.form.value.password)];
                    case 2:
                        _a.sent();
                        return [3 /*break*/, 5];
                    case 3:
                        e_1 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_3__providers_auth__["a" /* AuthProvider */].message(e_1), 'error');
                        return [3 /*break*/, 5];
                    case 4:
                        this.busy = false;
                        return [7 /*endfinally*/];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    LoginPage.prototype.register = function () { this.nav.push(__WEBPACK_IMPORTED_MODULE_5__register_register__["a" /* RegisterPage */]); };
    LoginPage.prototype.forgot = function () { this.nav.push(__WEBPACK_IMPORTED_MODULE_6__forgot_password_forgot_password__["a" /* ForgotPasswordPage */], { email: this.form.value.email }); };
    LoginPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-login',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/login/login.html"*/'<ion-content class="auth-page" padding>\n  <div class="auth-hero">\n    <div class="auth-logo"><ion-icon name="football"></ion-icon></div>\n    <h1>Play<span>AT</span></h1>\n    <p>Find. Match. <b>Play.</b></p>\n  </div>\n\n  <form [formGroup]="form" (ngSubmit)="login()" novalidate class="auth-card">\n    <h2>Welcome back</h2>\n    <p class="auth-sub">Log in to join games near you.</p>\n\n    <label class="pa-label">Email</label>\n    <div class="pa-field" [class.invalid]="submitted && form.controls.email.invalid">\n      <ion-icon name="mail"></ion-icon>\n      <ion-input type="email" formControlName="email" placeholder="you@example.com" autocomplete="email"></ion-input>\n    </div>\n    <div class="pa-error" *ngIf="submitted && form.controls.email.invalid">Enter a valid email address.</div>\n\n    <label class="pa-label">Password</label>\n    <div class="pa-field" [class.invalid]="submitted && form.controls.password.invalid">\n      <ion-icon name="lock"></ion-icon>\n      <ion-input [type]="showPass ? \'text\' : \'password\'" formControlName="password" placeholder="••••••••" autocomplete="current-password"></ion-input>\n      <button type="button" class="pa-eye" (click)="showPass = !showPass">\n        <ion-icon [name]="showPass ? \'eye-off\' : \'eye\'"></ion-icon>\n      </button>\n    </div>\n    <div class="pa-error" *ngIf="submitted && form.controls.password.invalid">Password must be at least 6 characters.</div>\n\n    <div class="auth-forgot"><a (click)="forgot()">Forgot password?</a></div>\n\n    <button ion-button block round class="btn-primary" type="submit" [disabled]="busy">\n      <ion-spinner name="crescent" *ngIf="busy"></ion-spinner>\n      <span *ngIf="!busy">Log in</span>\n    </button>\n  </form>\n\n  <p class="auth-switch">New to PlayAT? <a (click)="register()">Create an account</a></p>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/login/login.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_2__angular_forms__["a" /* FormBuilder */], __WEBPACK_IMPORTED_MODULE_3__providers_auth__["a" /* AuthProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], LoginPage);
    return LoginPage;
}());

//# sourceMappingURL=login.js.map

/***/ }),

/***/ 354:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return RegisterPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__angular_forms__ = __webpack_require__(18);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__models_models__ = __webpack_require__(35);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};






function matchPasswords(c) {
    return c.get('password').value === c.get('confirm').value ? null : { mismatch: true };
}
var RegisterPage = /** @class */ (function () {
    function RegisterPage(nav, fb, auth, ui) {
        this.nav = nav;
        this.auth = auth;
        this.ui = ui;
        this.sports = __WEBPACK_IMPORTED_MODULE_5__models_models__["d" /* SPORTS */];
        this.levels = __WEBPACK_IMPORTED_MODULE_5__models_models__["b" /* LEVELS */];
        this.areas = __WEBPACK_IMPORTED_MODULE_5__models_models__["a" /* AREAS */];
        this.selected = ['Football'];
        this.level = 'Intermediate';
        this.showPass = false;
        this.busy = false;
        this.submitted = false;
        this.form = fb.group({
            name: ['', [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required, __WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].minLength(2)]],
            email: ['', [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required, __WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]],
            area: ['Manama', __WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required],
            password: ['', [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required, __WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].minLength(6)]],
            confirm: ['', __WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required]
        }, { validator: matchPasswords });
    }
    RegisterPage.prototype.toggleSport = function (s) {
        var i = this.selected.indexOf(s);
        if (i > -1) {
            this.selected.splice(i, 1);
        }
        else {
            this.selected.push(s);
        }
    };
    RegisterPage.prototype.register = function () {
        return __awaiter(this, void 0, void 0, function () {
            var v, e_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.submitted = true;
                        if (this.form.invalid || this.busy) {
                            return [2 /*return*/];
                        }
                        if (!this.selected.length) {
                            this.ui.toast('Pick at least one sport.', 'error');
                            return [2 /*return*/];
                        }
                        this.busy = true;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, 4, 5]);
                        v = this.form.value;
                        return [4 /*yield*/, this.auth.register({
                                name: v.name, email: v.email, password: v.password, area: v.area,
                                level: this.level, sports: this.selected.slice()
                            })];
                    case 2:
                        _a.sent();
                        this.ui.toast('Welcome to PlayAT! 🎉', 'success');
                        return [3 /*break*/, 5];
                    case 3:
                        e_1 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_3__providers_auth__["a" /* AuthProvider */].message(e_1), 'error');
                        return [3 /*break*/, 5];
                    case 4:
                        this.busy = false;
                        return [7 /*endfinally*/];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    RegisterPage.prototype.back = function () { this.nav.pop(); };
    RegisterPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-register',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/register/register.html"*/'<ion-header no-border class="overlay-header">\n  <ion-navbar transparent>\n    <ion-title></ion-title>\n  </ion-navbar>\n</ion-header>\n\n<ion-content class="auth-page" padding fullscreen>\n  <div class="auth-hero small">\n    <h1>Create account</h1>\n    <p>Join Bahrain\'s sports community.</p>\n  </div>\n\n  <form [formGroup]="form" (ngSubmit)="register()" novalidate class="auth-card">\n    <label class="pa-label">Full name</label>\n    <div class="pa-field" [class.invalid]="submitted && form.controls.name.invalid">\n      <ion-icon name="person"></ion-icon>\n      <ion-input type="text" formControlName="name" placeholder="Ali Hasan"></ion-input>\n    </div>\n    <div class="pa-error" *ngIf="submitted && form.controls.name.invalid">Please enter your name.</div>\n\n    <label class="pa-label">Email</label>\n    <div class="pa-field" [class.invalid]="submitted && form.controls.email.invalid">\n      <ion-icon name="mail"></ion-icon>\n      <ion-input type="email" formControlName="email" placeholder="you@example.com"></ion-input>\n    </div>\n    <div class="pa-error" *ngIf="submitted && form.controls.email.invalid">Enter a valid email address.</div>\n\n    <label class="pa-label">Password</label>\n    <div class="pa-field" [class.invalid]="submitted && form.controls.password.invalid">\n      <ion-icon name="lock"></ion-icon>\n      <ion-input [type]="showPass ? \'text\' : \'password\'" formControlName="password" placeholder="Min. 6 characters"></ion-input>\n      <button type="button" class="pa-eye" (click)="showPass = !showPass">\n        <ion-icon [name]="showPass ? \'eye-off\' : \'eye\'"></ion-icon>\n      </button>\n    </div>\n    <div class="pa-error" *ngIf="submitted && form.controls.password.invalid">Password must be at least 6 characters.</div>\n\n    <label class="pa-label">Confirm password</label>\n    <div class="pa-field" [class.invalid]="submitted && (form.controls.confirm.invalid || form.errors?.mismatch)">\n      <ion-icon name="lock"></ion-icon>\n      <ion-input [type]="showPass ? \'text\' : \'password\'" formControlName="confirm" placeholder="Repeat password"></ion-input>\n    </div>\n    <div class="pa-error" *ngIf="submitted && form.errors?.mismatch">Passwords do not match.</div>\n\n    <label class="pa-label">Your area</label>\n    <div class="pa-field">\n      <ion-icon name="pin"></ion-icon>\n      <ion-select formControlName="area" interface="action-sheet" cancelText="Cancel">\n        <ion-option *ngFor="let a of areas" [value]="a.name">{{ a.name }}</ion-option>\n      </ion-select>\n    </div>\n\n    <label class="pa-label">Skill level</label>\n    <div class="chip-row wrap">\n      <button type="button" class="pa-chip" *ngFor="let l of levels" [class.active]="level === l" (click)="level = l">{{ l }}</button>\n    </div>\n\n    <label class="pa-label">Sports you play</label>\n    <div class="chip-row wrap">\n      <button type="button" class="pa-chip" *ngFor="let s of sports" [class.active]="selected.indexOf(s.key) > -1" (click)="toggleSport(s.key)">\n        <span class="em">{{ s.emoji }}</span>{{ s.key }}</button>\n    </div>\n\n    <button ion-button block round class="btn-primary mt" type="submit" [disabled]="busy">\n      <ion-spinner name="crescent" *ngIf="busy"></ion-spinner>\n      <span *ngIf="!busy">Create account</span>\n    </button>\n  </form>\n\n  <p class="auth-switch">Already have an account? <a (click)="back()">Log in</a></p>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/register/register.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_2__angular_forms__["a" /* FormBuilder */], __WEBPACK_IMPORTED_MODULE_3__providers_auth__["a" /* AuthProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], RegisterPage);
    return RegisterPage;
}());

//# sourceMappingURL=register.js.map

/***/ }),

/***/ 355:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ForgotPasswordPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__angular_forms__ = __webpack_require__(18);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};





var ForgotPasswordPage = /** @class */ (function () {
    function ForgotPasswordPage(nav, params, fb, auth, ui) {
        this.nav = nav;
        this.auth = auth;
        this.ui = ui;
        this.busy = false;
        this.submitted = false;
        this.sent = false;
        this.form = fb.group({
            email: [params.get('email') || '', [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required, __WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]]
        });
    }
    ForgotPasswordPage.prototype.send = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.submitted = true;
                        if (this.form.invalid || this.busy) {
                            return [2 /*return*/];
                        }
                        this.busy = true;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, 4, 5]);
                        return [4 /*yield*/, this.auth.resetPassword(this.form.value.email)];
                    case 2:
                        _a.sent();
                        this.sent = true;
                        return [3 /*break*/, 5];
                    case 3:
                        e_1 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_3__providers_auth__["a" /* AuthProvider */].message(e_1), 'error');
                        return [3 /*break*/, 5];
                    case 4:
                        this.busy = false;
                        return [7 /*endfinally*/];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    ForgotPasswordPage.prototype.back = function () { this.nav.pop(); };
    ForgotPasswordPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-forgot-password',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/forgot-password/forgot-password.html"*/'<ion-header no-border class="overlay-header">\n  <ion-navbar transparent></ion-navbar>\n</ion-header>\n\n<ion-content class="auth-page" padding fullscreen>\n  <div class="auth-hero small">\n    <div class="auth-logo"><ion-icon name="key"></ion-icon></div>\n    <h1>Forgot password?</h1>\n    <p>We\'ll email you a link to reset it.</p>\n  </div>\n\n  <form *ngIf="!sent" [formGroup]="form" (ngSubmit)="send()" novalidate class="auth-card">\n    <label class="pa-label">Email</label>\n    <div class="pa-field" [class.invalid]="submitted && form.controls.email.invalid">\n      <ion-icon name="mail"></ion-icon>\n      <ion-input type="email" formControlName="email" placeholder="you@example.com"></ion-input>\n    </div>\n    <div class="pa-error" *ngIf="submitted && form.controls.email.invalid">Enter a valid email address.</div>\n\n    <button ion-button block round class="btn-primary mt" type="submit" [disabled]="busy">\n      <ion-spinner name="crescent" *ngIf="busy"></ion-spinner>\n      <span *ngIf="!busy">Send reset link</span>\n    </button>\n  </form>\n\n  <div *ngIf="sent" class="auth-card center">\n    <ion-icon name="checkmark-circle" class="big-ok"></ion-icon>\n    <h2>Check your inbox</h2>\n    <p class="auth-sub">If an account exists for <b>{{ form.value.email }}</b>, a password reset link is on its way. Check your spam folder too.</p>\n    <button ion-button block round class="btn-primary mt" (click)="back()">Back to log in</button>\n  </div>\n\n  <p class="auth-switch" *ngIf="!sent">Remembered it? <a (click)="back()">Log in</a></p>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/forgot-password/forgot-password.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["k" /* NavParams */], __WEBPACK_IMPORTED_MODULE_2__angular_forms__["a" /* FormBuilder */],
            __WEBPACK_IMPORTED_MODULE_3__providers_auth__["a" /* AuthProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], ForgotPasswordPage);
    return ForgotPasswordPage;
}());

//# sourceMappingURL=forgot-password.js.map

/***/ }),

/***/ 356:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return TabsPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__home_home__ = __webpack_require__(357);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__discover_discover__ = __webpack_require__(359);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__community_community__ = __webpack_require__(360);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__profile_profile__ = __webpack_require__(361);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__create_game_create_game__ = __webpack_require__(62);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__create_post_create_post__ = __webpack_require__(63);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__create_community_create_community__ = __webpack_require__(121);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__game_details_game_details__ = __webpack_require__(23);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_10__providers_ui__ = __webpack_require__(9);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};











var TabsPage = /** @class */ (function () {
    function TabsPage(actionSheetCtrl, app, ui) {
        this.actionSheetCtrl = actionSheetCtrl;
        this.app = app;
        this.ui = ui;
        this.home = __WEBPACK_IMPORTED_MODULE_2__home_home__["a" /* HomePage */];
        this.discover = __WEBPACK_IMPORTED_MODULE_3__discover_discover__["a" /* DiscoverPage */];
        this.community = __WEBPACK_IMPORTED_MODULE_4__community_community__["a" /* CommunityPage */];
        this.profile = __WEBPACK_IMPORTED_MODULE_5__profile_profile__["a" /* ProfilePage */];
        this.lastIndex = 0;
    }
    TabsPage.prototype.ionViewDidEnter = function () {
        var _this = this;
        var id = this.ui.takePendingGame();
        if (id) {
            setTimeout(function () { return _this.app.getRootNavs()[0].push(__WEBPACK_IMPORTED_MODULE_9__game_details_game_details__["a" /* GameDetailsPage */], { id: id }); }, 0);
        }
    };
    TabsPage.prototype.onChange = function (tab) {
        if (tab && tab.index !== 2) {
            this.lastIndex = tab.index;
        }
    };
    /** The centre "+" button: shows an action sheet and keeps the previous tab selected. */
    TabsPage.prototype.create = function () {
        var _this = this;
        setTimeout(function () { return _this.tabs.select(_this.lastIndex); }, 0);
        var root = this.app.getRootNavs()[0];
        this.actionSheetCtrl.create({
            title: 'Create',
            cssClass: 'create-sheet',
            buttons: [
                { text: 'Create Post', icon: 'create', handler: function () { root.push(__WEBPACK_IMPORTED_MODULE_7__create_post_create_post__["a" /* CreatePostPage */]); } },
                { text: 'Create Game', icon: 'calendar', handler: function () { root.push(__WEBPACK_IMPORTED_MODULE_6__create_game_create_game__["a" /* CreateGamePage */]); } },
                { text: 'Create Community', icon: 'people', handler: function () { root.push(__WEBPACK_IMPORTED_MODULE_8__create_community_create_community__["a" /* CreateCommunityPage */]); } },
                { text: 'Cancel', role: 'cancel', icon: 'close' }
            ]
        }).present();
    };
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["_8" /* ViewChild */])('tabs'),
        __metadata("design:type", __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["m" /* Tabs */])
    ], TabsPage.prototype, "tabs", void 0);
    TabsPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-tabs',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/tabs/tabs.html"*/'<ion-tabs #tabs tabsPlacement="bottom" class="floating-tabs" (ionChange)="onChange($event)">\n  <ion-tab [root]="home" tabTitle="Home" tabIcon="home"></ion-tab>\n  <ion-tab [root]="discover" tabTitle="Discover" tabIcon="compass"></ion-tab>\n  <ion-tab tabIcon="add" (ionSelect)="create()" tabsHideOnSubPages="false" class="tab-create"></ion-tab>\n  <ion-tab [root]="community" tabTitle="Community" tabIcon="people"></ion-tab>\n  <ion-tab [root]="profile" tabTitle="Profile" tabIcon="person"></ion-tab>\n</ion-tabs>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/tabs/tabs.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["a" /* ActionSheetController */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["c" /* App */], __WEBPACK_IMPORTED_MODULE_10__providers_ui__["a" /* UiProvider */]])
    ], TabsPage);
    return TabsPage;
}());

//# sourceMappingURL=tabs.js.map

/***/ }),

/***/ 357:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return HomePage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__models_models__ = __webpack_require__(35);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__providers_utils__ = __webpack_require__(15);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__attendance_attendance__ = __webpack_require__(117);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__rate_players_rate_players__ = __webpack_require__(118);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__game_details_game_details__ = __webpack_require__(23);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_10__my_games_my_games__ = __webpack_require__(120);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_11__notifications_notifications__ = __webpack_require__(358);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_12__community_details_community_details__ = __webpack_require__(30);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_13__player_profile_player_profile__ = __webpack_require__(29);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};














var HomePage = /** @class */ (function () {
    function HomePage(nav, app, auth, data, ui) {
        this.nav = nav;
        this.app = app;
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.sports = __WEBPACK_IMPORTED_MODULE_5__models_models__["d" /* SPORTS */];
        this.games = [];
        this.recommended = [];
        this.myUpcoming = [];
        this.posts = [];
        this.unread = 0;
        this.loading = true;
        this.played = [];
        this.mine = null;
        this.subs = [];
    }
    HomePage.prototype.ionViewDidLoad = function () {
        var _this = this;
        this.subs.push(this.auth.profile$.subscribe(function (p) { _this.me = p; _this.recompute(); }));
        this.subs.push(this.data.watchUpcomingGames().subscribe(function (g) {
            _this.games = g;
            _this.loading = false;
            _this.recompute();
        }, function (e) { _this.loading = false; _this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e), 'error'); }));
        this.subs.push(this.data.watchMyGames(this.auth.uid).subscribe(function (g) { return _this.played = g; }, function () { }));
        this.subs.push(this.data.watchMyRatings().subscribe(function (r) { return _this.mine = Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["q" /* ratingMap */])(r); }, function () { }));
        this.subs.push(this.data.watchPosts().subscribe(function (p) { _this.posts = p; }, function () { }));
        this.subs.push(this.data.watchNotifications(this.auth.uid).subscribe(function (n) { _this.unread = n.filter(function (x) { return !x.read; }).length; }, function () { }));
    };
    HomePage.prototype.ngOnDestroy = function () { this.subs.forEach(function (s) { return s.unsubscribe(); }); };
    HomePage.prototype.recompute = function () {
        var me = this.me;
        if (!me) {
            return;
        }
        var open = this.games.filter(function (g) { return !Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["i" /* gameEnded */])(g); });
        var upcoming = open.filter(function (g) { return g.playerIds.indexOf(me.uid) > -1; });
        this.myUpcoming = upcoming;
        var score = function (g) {
            var s = 0;
            if (me.sports.indexOf(g.sport) > -1) {
                s += 5;
            }
            if (g.level === me.level) {
                s += 3;
            }
            s -= Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["a" /* areaDistance */])(me.area, g.area) / 5;
            return s;
        };
        this.recommended = open
            .filter(function (g) { return g.playerIds.indexOf(me.uid) === -1 && Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["u" /* spotsLeft */])(g) > 0; })
            .sort(function (a, b) { return score(b) - score(a); }).slice(0, 6);
    };
    Object.defineProperty(HomePage.prototype, "firstName", {
        get: function () { return this.me ? this.me.name.split(' ')[0] : ''; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(HomePage.prototype, "nextGame", {
        get: function () { return this.myUpcoming[0]; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(HomePage.prototype, "feed", {
        get: function () {
            var ids = this.me ? this.me.followingIds.concat([this.me.uid]) : [];
            var f = this.posts.filter(function (p) { return ids.indexOf(p.authorId) > -1; });
            return (f.length ? f : this.posts).slice(0, 3);
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(HomePage.prototype, "feedIsFollowing", {
        get: function () {
            var ids = this.me ? this.me.followingIds.concat([this.me.uid]) : [];
            return this.posts.some(function (p) { return ids.indexOf(p.authorId) > -1; });
        },
        enumerable: true,
        configurable: true
    });
    HomePage.prototype.when = function (g) { return Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["k" /* gameWhen */])(g.startAt); };
    HomePage.prototype.price = function (g) { return Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["o" /* priceLabel */])(g.price); };
    HomePage.prototype.emoji = function (g) { return Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["t" /* sportInfo */])(g.sport).emoji; };
    Object.defineProperty(HomePage.prototype, "todos", {
        /** Games of the last two weeks that still need my attendance marks or ratings, newest first. */
        get: function () {
            var _this = this;
            var since = Date.now() - 14 * 86400000;
            return this.played
                .filter(function (g) { return Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["w" /* toDate */])(g.startAt).getTime() > since; })
                .map(function (game) { return ({ game: game, task: Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["n" /* pendingTask */])(game, _this.auth.uid, _this.mine) }); })
                .filter(function (t) { return !!t.task; })
                .sort(function (a, b) { return Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["w" /* toDate */])(b.game.startAt).getTime() - Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["w" /* toDate */])(a.game.startAt).getTime(); });
        },
        enumerable: true,
        configurable: true
    });
    HomePage.prototype.openTodo = function (t) {
        this.nav.push(t.task === 'attendance' ? __WEBPACK_IMPORTED_MODULE_7__attendance_attendance__["a" /* AttendancePage */] : __WEBPACK_IMPORTED_MODULE_8__rate_players_rate_players__["a" /* RatePlayersPage */], { id: t.game.id });
    };
    HomePage.prototype.tabs = function () { return this.nav.parent; };
    HomePage.prototype.goDiscover = function (sport) {
        this.ui.pendingSport = sport || null;
        this.tabs().select(1);
    };
    HomePage.prototype.goCommunity = function () { this.tabs().select(3); };
    HomePage.prototype.goProfile = function () { this.tabs().select(4); };
    HomePage.prototype.openGame = function (g) { this.nav.push(__WEBPACK_IMPORTED_MODULE_9__game_details_game_details__["a" /* GameDetailsPage */], { id: typeof g === 'string' ? g : g.id }); };
    HomePage.prototype.openMyGames = function () { this.nav.push(__WEBPACK_IMPORTED_MODULE_10__my_games_my_games__["a" /* MyGamesPage */]); };
    HomePage.prototype.openNotifications = function () { this.nav.push(__WEBPACK_IMPORTED_MODULE_11__notifications_notifications__["a" /* NotificationsPage */]); };
    HomePage.prototype.openCommunity = function (p) { if (p.communityId) {
        this.nav.push(__WEBPACK_IMPORTED_MODULE_12__community_details_community_details__["a" /* CommunityDetailsPage */], { id: p.communityId });
    } };
    HomePage.prototype.openAuthor = function (p) {
        if (p.authorId === this.auth.uid) {
            this.goProfile();
        }
        else {
            this.nav.push(__WEBPACK_IMPORTED_MODULE_13__player_profile_player_profile__["a" /* PlayerProfilePage */], { uid: p.authorId });
        }
    };
    HomePage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-home',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/home/home.html"*/'<ion-content class="tab-page">\n  <div class="home-top">\n    <div class="ht-user" (click)="goProfile()" tappable>\n      <pa-avatar [name]="me?.name" [photo]="me?.photoURL" [size]="46"></pa-avatar>\n      <div>\n        <div class="ht-hey">Hey, {{ firstName }}</div>\n        <div class="ht-sub">Ready to play today? 👋</div>\n      </div>\n    </div>\n    <button class="round-btn" (click)="openNotifications()" aria-label="Notifications">\n      <ion-icon name="notifications"></ion-icon>\n      <span class="dot" *ngIf="unread > 0"></span>\n    </button>\n  </div>\n\n  <h1 class="hero-title">Find. Match.<br><span>Play.</span></h1>\n\n  <div class="search-pill" (click)="goDiscover()" tappable>\n    <ion-icon name="search"></ion-icon><span>Search games in Bahrain</span>\n  </div>\n\n  <div class="chip-row scroll">\n    <button class="pa-chip" *ngFor="let s of sports" (click)="goDiscover(s.key)"><span class="em">{{ s.emoji }}</span>{{ s.key }}</button>\n  </div>\n\n  <div class="forest-banner" (click)="openMyGames()" tappable>\n    <div class="fb-icon"><ion-icon name="calendar"></ion-icon></div>\n    <div class="fb-text">\n      <b>My Games</b>\n      <span *ngIf="myUpcoming.length">{{ myUpcoming.length }} upcoming · next: {{ nextGame.title }}</span>\n      <span *ngIf="!myUpcoming.length">No upcoming games yet</span>\n    </div>\n    <ion-icon name="arrow-forward" class="fb-arrow"></ion-icon>\n  </div>\n\n  <div class="todo-banner" *ngIf="todos[0] as t" (click)="openTodo(t)" tappable>\n    <div class="tb-icon"><ion-icon [name]="t.task === \'attendance\' ? \'checkmark-circle\' : \'star\'"></ion-icon></div>\n    <div class="tb-text">\n      <b>{{ t.task === \'attendance\' ? \'Mark attendance\' : \'Rate your team mates\' }}</b>\n      <span>{{ t.game.title }}<span *ngIf="todos.length > 1"> · +{{ todos.length - 1 }} more</span></span>\n    </div>\n    <ion-icon name="arrow-forward" class="tb-arrow"></ion-icon>\n  </div>\n\n  <div class="sec-head"><h3>Recommended for you</h3><a (click)="goDiscover()">See all</a></div>\n  <div *ngIf="loading" class="center-pad"><ion-spinner name="crescent"></ion-spinner></div>\n  <div class="hscroll" *ngIf="recommended.length">\n    <div class="rec-card" *ngFor="let g of recommended" (click)="openGame(g)" tappable>\n      <sport-cover [sport]="g.sport" [height]="230"></sport-cover>\n      <div class="rc-tag">{{ g.sport }} · {{ g.level }}</div>\n      <div class="rc-price">{{ price(g) }}</div>\n      <div class="rc-info">\n        <h4>{{ g.title }}</h4>\n        <p><ion-icon name="pin"></ion-icon> {{ g.venue }}</p>\n        <div class="rc-foot">\n          <div class="avatar-stack">\n            <pa-avatar *ngFor="let p of g.players | slice:0:3" [name]="p.name" [photo]="p.photoURL" [size]="24"></pa-avatar>\n          </div>\n          <span>{{ when(g) }}</span>\n        </div>\n      </div>\n    </div>\n  </div>\n  <empty-state *ngIf="!loading && !recommended.length" icon="football" title="No games to recommend"\n    text="Be the first to host one — tap the + button."></empty-state>\n\n  <div class="sec-head"><h3>Upcoming games</h3><a (click)="openMyGames()">My Games</a></div>\n  <game-card *ngFor="let g of myUpcoming | slice:0:3" [game]="g" (open)="openGame($event)"></game-card>\n  <empty-state *ngIf="!loading && !myUpcoming.length" icon="calendar" title="Nothing booked"\n    text="Join a game from Discover and it will show up here."></empty-state>\n\n  <div class="sec-head"><h3>{{ feedIsFollowing ? \'From players you follow\' : \'Latest from the community\' }}</h3><a (click)="goCommunity()">Open feed</a></div>\n  <post-card *ngFor="let p of feed" [post]="p" (openGame)="openGame($event)" (openAuthor)="openAuthor($event)"\n    (openCommunity)="openCommunity($event)"></post-card>\n  <empty-state *ngIf="!feed.length" icon="chatbubbles" title="No posts yet" text="Share a moment from the + button."></empty-state>\n\n  <div class="nav-clearance"></div>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/home/home.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["c" /* App */], __WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */],
            __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], HomePage);
    return HomePage;
}());

//# sourceMappingURL=home.js.map

/***/ }),

/***/ 358:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return NotificationsPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__providers_utils__ = __webpack_require__(15);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__game_details_game_details__ = __webpack_require__(23);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__community_details_community_details__ = __webpack_require__(30);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__player_profile_player_profile__ = __webpack_require__(29);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};









var ICONS = {
    join: 'person-add', leave: 'exit', follow: 'person-add', like: 'heart', comment: 'chatbubbles', community: 'people', info: 'information-circle',
    attendance: 'checkmark-circle', rating: 'star'
};
var NotificationsPage = /** @class */ (function () {
    function NotificationsPage(nav, auth, data, ui) {
        var _this = this;
        this.nav = nav;
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.items = [];
        this.loading = true;
        this.sub = this.data.watchNotifications(this.auth.uid).subscribe(function (n) { _this.items = n; _this.loading = false; }, function (e) { _this.loading = false; _this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e), 'error'); });
    }
    NotificationsPage.prototype.ngOnDestroy = function () { if (this.sub) {
        this.sub.unsubscribe();
    } };
    Object.defineProperty(NotificationsPage.prototype, "unread", {
        get: function () { return this.items.filter(function (i) { return !i.read; }).length; },
        enumerable: true,
        configurable: true
    });
    NotificationsPage.prototype.icon = function (n) { return ICONS[n.type] || 'notifications'; };
    NotificationsPage.prototype.ago = function (n) { return n.createdAt ? Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["v" /* timeAgo */])(n.createdAt) : 'now'; };
    NotificationsPage.prototype.markAll = function () { this.data.markAllRead(this.auth.uid, this.items).catch(function () { }); };
    NotificationsPage.prototype.remove = function (n, ev) {
        var _this = this;
        ev.stopPropagation();
        this.data.deleteNotification(this.auth.uid, n.id).catch(function (e) { return _this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e), 'error'); });
    };
    NotificationsPage.prototype.clearAll = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.ui.confirm('Delete all notifications', 'All your notifications will be removed permanently.', 'Delete all', true)];
                    case 1:
                        if (!(_a.sent())) {
                            return [2 /*return*/];
                        }
                        this.data.clearNotifications(this.auth.uid).catch(function (e) { return _this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e), 'error'); });
                        return [2 /*return*/];
                }
            });
        });
    };
    NotificationsPage.prototype.open = function (n) {
        this.data.markAllRead(this.auth.uid, [n]).catch(function () { });
        if (!n.link) {
            return;
        }
        if (n.link.page === 'game') {
            this.nav.push(__WEBPACK_IMPORTED_MODULE_6__game_details_game_details__["a" /* GameDetailsPage */], { id: n.link.id });
        }
        else if (n.link.page === 'community') {
            this.nav.push(__WEBPACK_IMPORTED_MODULE_7__community_details_community_details__["a" /* CommunityDetailsPage */], { id: n.link.id });
        }
        else if (n.link.page === 'player') {
            this.nav.push(__WEBPACK_IMPORTED_MODULE_8__player_profile_player_profile__["a" /* PlayerProfilePage */], { uid: n.link.id });
        }
        else if (n.link.page === 'profile' && this.nav.parent) {
            // my own profile lives in the Profile tab
            var tabs_1 = this.nav.parent;
            this.nav.popToRoot().then(function () { return tabs_1.select(4); });
        }
    };
    NotificationsPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-notifications',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/notifications/notifications.html"*/'<ion-header no-border class="tab-header">\n  <ion-navbar transparent>\n    <ion-title class="big-title">Notifications</ion-title>\n    <ion-buttons end>\n      <button ion-button clear small color="primary" [disabled]="!unread" (click)="markAll()">Mark all read</button>\n    </ion-buttons>\n  </ion-navbar>\n</ion-header>\n\n<ion-content class="tab-page">\n  <div *ngIf="loading" class="center-pad"><ion-spinner name="crescent"></ion-spinner></div>\n  <div class="list-card" *ngFor="let n of items" [class.unread]="!n.read" (click)="open(n)" tappable>\n    <div class="lc-icon"><ion-icon [name]="icon(n)"></ion-icon></div>\n    <div class="lc-main">\n      <div class="lc-title normal">{{ n.text }}</div>\n      <div class="lc-sub small">{{ ago(n) }}</div>\n    </div>\n    <span class="unread-dot" *ngIf="!n.read"></span>\n    <button ion-button clear icon-only small color="medium" (click)="remove(n, $event)" aria-label="Delete notification">\n      <ion-icon name="trash"></ion-icon></button>\n  </div>\n  <button ion-button block clear color="danger" *ngIf="items.length" (click)="clearAll()">Delete all</button>\n  <empty-state *ngIf="!loading && !items.length" icon="notifications-off" title="All caught up"\n    text="You\'ll be notified when players join your games, follow you or comment."></empty-state>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/notifications/notifications.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */], __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], NotificationsPage);
    return NotificationsPage;
}());

//# sourceMappingURL=notifications.js.map

/***/ }),

/***/ 359:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return DiscoverPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__models_models__ = __webpack_require__(35);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__providers_utils__ = __webpack_require__(15);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__game_details_game_details__ = __webpack_require__(23);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__player_profile_player_profile__ = __webpack_require__(29);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__community_details_community_details__ = __webpack_require__(30);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};










var DiscoverPage = /** @class */ (function () {
    function DiscoverPage(nav, auth, data, ui) {
        this.nav = nav;
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.segment = 'games';
        this.sports = __WEBPACK_IMPORTED_MODULE_5__models_models__["d" /* SPORTS */];
        this.levels = __WEBPACK_IMPORTED_MODULE_5__models_models__["b" /* LEVELS */];
        this.areas = __WEBPACK_IMPORTED_MODULE_5__models_models__["a" /* AREAS */];
        this.query = '';
        this.sport = '';
        this.level = '';
        this.area = '';
        this.venueFilter = '';
        this.games = [];
        this.players = [];
        this.communities = [];
        this.venues = [];
        this.loading = true;
        this.subs = [];
    }
    DiscoverPage.prototype.ionViewDidLoad = function () {
        var _this = this;
        var err = function (e) { _this.loading = false; _this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e), 'error'); };
        this.subs.push(this.auth.profile$.subscribe(function (p) { return _this.me = p; }));
        this.subs.push(this.data.watchUpcomingGames().subscribe(function (g) { _this.games = g; _this.loading = false; }, err));
        this.subs.push(this.data.watchPlayers().subscribe(function (p) { return _this.players = p.filter(function (x) { return x.uid !== _this.auth.uid; }); }, function () { }));
        this.subs.push(this.data.watchCommunities().subscribe(function (c) { return _this.communities = c; }, function () { }));
        this.subs.push(this.data.watchVenues().subscribe(function (v) { return _this.venues = v; }, function () { }));
    };
    DiscoverPage.prototype.ionViewWillEnter = function () {
        if (this.ui.pendingSport !== null) {
            this.segment = 'games';
            this.sport = this.ui.pendingSport;
            this.ui.pendingSport = null;
        }
    };
    DiscoverPage.prototype.ngOnDestroy = function () { this.subs.forEach(function (s) { return s.unsubscribe(); }); };
    DiscoverPage.prototype.setSport = function (s) { this.sport = s; };
    DiscoverPage.prototype.setLevel = function (l) { this.level = l; };
    DiscoverPage.prototype.setArea = function (a) { this.area = a; };
    DiscoverPage.prototype.segmentChanged = function () { };
    DiscoverPage.prototype.q = function () {
        var fields = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            fields[_i] = arguments[_i];
        }
        var t = this.query.trim().toLowerCase();
        return !t || fields.some(function (f) { return (f || '').toLowerCase().indexOf(t) > -1; });
    };
    Object.defineProperty(DiscoverPage.prototype, "fGames", {
        get: function () {
            var _this = this;
            return this.games.filter(function (g) { return !Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["i" /* gameEnded */])(g) &&
                (!_this.sport || g.sport === _this.sport) && (!_this.level || g.level === _this.level) &&
                (!_this.area || g.area === _this.area) && (!_this.venueFilter || g.venue === _this.venueFilter) &&
                _this.q(g.title, g.venue, g.area, g.sport); });
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(DiscoverPage.prototype, "fPlayers", {
        get: function () {
            var _this = this;
            return this.players.filter(function (p) {
                return (!_this.sport || (p.sports || []).indexOf(_this.sport) > -1) && (!_this.level || p.level === _this.level) &&
                    (!_this.area || p.area === _this.area) && _this.q(p.name, p.handle, p.area);
            });
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(DiscoverPage.prototype, "fCommunities", {
        get: function () {
            var _this = this;
            return this.communities.filter(function (c) {
                return (!_this.sport || c.sport === _this.sport) && (!_this.area || c.area === _this.area) &&
                    (!_this.level || c.level === _this.level) && _this.q(c.name, c.description, c.area);
            });
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(DiscoverPage.prototype, "fVenues", {
        get: function () {
            var _this = this;
            return this.venues.filter(function (v) {
                return (!_this.sport || v.sport === _this.sport) && (!_this.area || v.area === _this.area) && _this.q(v.name, v.area);
            });
        },
        enumerable: true,
        configurable: true
    });
    DiscoverPage.prototype.emoji = function (s) { return Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["t" /* sportInfo */])(s).emoji; };
    DiscoverPage.prototype.isFollowing = function (p) { return this.me && (this.me.followingIds || []).indexOf(p.uid) > -1; };
    DiscoverPage.prototype.isMember = function (c) { return (c.memberIds || []).indexOf(this.auth.uid) > -1; };
    DiscoverPage.prototype.isPending = function (c) { return (c.pendingIds || []).indexOf(this.auth.uid) > -1; };
    DiscoverPage.prototype.toggleFollow = function (p, ev) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, e_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        ev.stopPropagation();
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 6, , 7]);
                        if (!this.isFollowing(p)) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.data.unfollow(p)];
                    case 2:
                        _a = _b.sent();
                        return [3 /*break*/, 5];
                    case 3: return [4 /*yield*/, this.data.follow(p)];
                    case 4:
                        _a = _b.sent();
                        _b.label = 5;
                    case 5:
                        _a;
                        return [3 /*break*/, 7];
                    case 6:
                        e_1 = _b.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_1), 'error');
                        return [3 /*break*/, 7];
                    case 7: return [2 /*return*/];
                }
            });
        });
    };
    DiscoverPage.prototype.joinCommunity = function (c, ev) {
        return __awaiter(this, void 0, void 0, function () {
            var e_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        ev.stopPropagation();
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 5, , 6]);
                        if (!(this.isMember(c) || this.isPending(c))) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.data.leaveCommunity(c)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                    case 3: return [4 /*yield*/, this.data.joinCommunity(c)];
                    case 4:
                        _a.sent();
                        this.ui.toast(c.isPrivate ? 'Request sent to the organiser' : 'You joined ' + c.name, 'success');
                        return [3 /*break*/, 6];
                    case 5:
                        e_2 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_2), 'error');
                        return [3 /*break*/, 6];
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    DiscoverPage.prototype.viewVenue = function (v) { this.venueFilter = v.name; this.segment = 'games'; this.sport = ''; this.area = ''; };
    DiscoverPage.prototype.clearVenue = function () { this.venueFilter = ''; };
    DiscoverPage.prototype.openGame = function (g) { this.nav.push(__WEBPACK_IMPORTED_MODULE_7__game_details_game_details__["a" /* GameDetailsPage */], { id: g.id }); };
    DiscoverPage.prototype.rating = function (p) { return Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["c" /* averageRating */])(p).toFixed(1); };
    DiscoverPage.prototype.openPlayer = function (p) { this.nav.push(__WEBPACK_IMPORTED_MODULE_8__player_profile_player_profile__["a" /* PlayerProfilePage */], { uid: p.uid }); };
    DiscoverPage.prototype.openCommunity = function (c) { this.nav.push(__WEBPACK_IMPORTED_MODULE_9__community_details_community_details__["a" /* CommunityDetailsPage */], { id: c.id }); };
    DiscoverPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-discover',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/discover/discover.html"*/'<ion-header no-border class="tab-header">\n  <ion-toolbar transparent>\n    <ion-title class="big-title">Discover</ion-title>\n  </ion-toolbar>\n  <ion-toolbar transparent class="seg-bar">\n    <ion-segment [(ngModel)]="segment" (ionChange)="segmentChanged()" class="pa-segment">\n      <ion-segment-button value="games">Games</ion-segment-button>\n      <ion-segment-button value="players">Players</ion-segment-button>\n      <ion-segment-button value="communities">Communities</ion-segment-button>\n      <ion-segment-button value="venues">Venues</ion-segment-button>\n    </ion-segment>\n  </ion-toolbar>\n  <ion-toolbar transparent class="search-bar">\n    <ion-searchbar [(ngModel)]="query" [placeholder]="\'Search \' + segment + \'…\'" [showCancelButton]="false" debounce="200"></ion-searchbar>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content class="tab-page">\n  <div class="filters">\n    <div class="f-label">SPORT</div>\n    <div class="chip-row scroll">\n      <button class="pa-chip" [class.active]="!sport" (click)="setSport(\'\')">All</button>\n      <button class="pa-chip" *ngFor="let s of sports" [class.active]="sport === s.key" (click)="setSport(s.key)"><span class="em">{{ s.emoji }}</span>{{ s.key }}</button>\n    </div>\n    <ng-container *ngIf="segment === \'games\' || segment === \'players\' || segment === \'communities\'">\n      <div class="f-label">SKILL</div>\n      <div class="chip-row scroll">\n        <button class="pa-chip" [class.active]="!level" (click)="setLevel(\'\')">Any</button>\n        <button class="pa-chip" *ngFor="let l of levels" [class.active]="level === l" (click)="setLevel(l)">{{ l }}</button>\n      </div>\n    </ng-container>\n    <div class="f-label">LOCATION</div>\n    <div class="chip-row scroll">\n      <button class="pa-chip" [class.active]="!area" (click)="setArea(\'\')">All Bahrain</button>\n      <button class="pa-chip" *ngFor="let a of areas" [class.active]="area === a.name" (click)="setArea(a.name)">{{ a.name }}</button>\n    </div>\n    <div class="chip-row" *ngIf="venueFilter && segment === \'games\'">\n      <button class="pa-chip active" (click)="clearVenue()"><ion-icon name="pin"></ion-icon> {{ venueFilter }} <ion-icon name="close"></ion-icon></button>\n    </div>\n  </div>\n\n  <div *ngIf="loading" class="center-pad"><ion-spinner name="crescent"></ion-spinner></div>\n\n  <!-- GAMES -->\n  <div *ngIf="segment === \'games\'">\n    <div class="count">{{ fGames.length }} game{{ fGames.length === 1 ? \'\' : \'s\' }} found</div>\n    <game-card *ngFor="let g of fGames" [game]="g" (open)="openGame($event)"></game-card>\n    <empty-state *ngIf="!loading && !fGames.length" icon="search" title="No games match" text="Try different filters or host your own game."></empty-state>\n  </div>\n\n  <!-- PLAYERS -->\n  <div *ngIf="segment === \'players\'">\n    <div class="count">{{ fPlayers.length }} player{{ fPlayers.length === 1 ? \'\' : \'s\' }} found</div>\n    <div class="list-card" *ngFor="let p of fPlayers" (click)="openPlayer(p)" tappable>\n      <pa-avatar [name]="p.name" [photo]="p.photoURL" [size]="52"></pa-avatar>\n      <div class="lc-main">\n        <div class="lc-title">{{ p.name }}</div>\n        <div class="lc-sub">{{ p.area }} · {{ p.level }}</div>\n        <div class="lc-sub small">{{ (p.sports || []).join(\' · \') }}<span *ngIf="p.ratingCount"> · <span class="lc-star">★ {{ rating(p) }}</span></span></div>\n      </div>\n      <button ion-button small round [outline]="isFollowing(p)" class="btn-small" (click)="toggleFollow(p, $event)">\n        {{ isFollowing(p) ? \'Following\' : \'Follow\' }}</button>\n    </div>\n    <empty-state *ngIf="!fPlayers.length" icon="people" title="No players found" text="Try different filters."></empty-state>\n  </div>\n\n  <!-- COMMUNITIES -->\n  <div *ngIf="segment === \'communities\'">\n    <div class="count">{{ fCommunities.length }} communities</div>\n    <div class="list-card" *ngFor="let c of fCommunities" (click)="openCommunity(c)" tappable>\n      <div class="lc-emoji">{{ emoji(c.sport) }}</div>\n      <div class="lc-main">\n        <div class="lc-title">{{ c.name }} <ion-icon name="lock" *ngIf="c.isPrivate" class="lock"></ion-icon></div>\n        <div class="lc-sub">{{ c.area }} · {{ (c.memberIds || []).length }} {{ (c.memberIds || []).length === 1 ? \'member\' : \'members\' }}</div>\n      </div>\n      <button ion-button small round [outline]="isMember(c) || isPending(c)" class="btn-small" *ngIf="c.ownerId !== me?.uid" (click)="joinCommunity(c, $event)">\n        {{ isMember(c) ? \'Joined\' : isPending(c) ? \'Requested\' : (c.isPrivate ? \'Request access\' : \'Join\') }}</button>\n    </div>\n    <empty-state *ngIf="!fCommunities.length" icon="people" title="No communities" text="Start one from the + button."></empty-state>\n  </div>\n\n  <!-- VENUES -->\n  <div *ngIf="segment === \'venues\'">\n    <div class="count">{{ fVenues.length }} venues</div>\n    <div class="list-card" *ngFor="let v of fVenues">\n      <div class="lc-emoji">{{ emoji(v.sport) }}</div>\n      <div class="lc-main">\n        <div class="lc-title">{{ v.name }}</div>\n        <div class="lc-sub">{{ v.area }} · {{ v.sport }}</div>\n      </div>\n      <button ion-button small round outline class="btn-small" (click)="viewVenue(v)">View games</button>\n    </div>\n    <empty-state *ngIf="!fVenues.length" icon="pin" title="No venues" text="Venues will appear here."></empty-state>\n  </div>\n\n  <div class="nav-clearance"></div>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/discover/discover.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */], __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */],
            __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], DiscoverPage);
    return DiscoverPage;
}());

//# sourceMappingURL=discover.js.map

/***/ }),

/***/ 360:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return CommunityPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__models_models__ = __webpack_require__(35);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__providers_utils__ = __webpack_require__(15);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__create_post_create_post__ = __webpack_require__(63);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__create_community_create_community__ = __webpack_require__(121);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__community_details_community_details__ = __webpack_require__(30);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_10__game_details_game_details__ = __webpack_require__(23);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_11__player_profile_player_profile__ = __webpack_require__(29);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};












var CommunityPage = /** @class */ (function () {
    function CommunityPage(nav, auth, data, ui) {
        this.nav = nav;
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.segment = 'feed';
        this.feedMode = 'following';
        this.sports = __WEBPACK_IMPORTED_MODULE_5__models_models__["d" /* SPORTS */];
        this.areas = __WEBPACK_IMPORTED_MODULE_5__models_models__["a" /* AREAS */];
        this.sport = '';
        this.area = '';
        this.query = '';
        this.posts = [];
        this.communities = [];
        this.loading = true;
        this.subs = [];
    }
    CommunityPage.prototype.ionViewDidLoad = function () {
        var _this = this;
        this.subs.push(this.auth.profile$.subscribe(function (p) { return _this.me = p; }));
        this.subs.push(this.data.watchPosts().subscribe(function (p) { _this.posts = p; _this.loading = false; }, function (e) { _this.loading = false; _this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e), 'error'); }));
        this.subs.push(this.data.watchCommunities().subscribe(function (c) { return _this.communities = c; }, function () { }));
    };
    CommunityPage.prototype.ngOnDestroy = function () { this.subs.forEach(function (s) { return s.unsubscribe(); }); };
    Object.defineProperty(CommunityPage.prototype, "feed", {
        get: function () {
            var _this = this;
            if (this.feedMode === 'everyone' || !this.me) {
                return this.posts;
            }
            var ids = (this.me.followingIds || []).concat([this.me.uid]);
            var mine = (this.me.sports || []);
            var memberOf = this.communities.filter(function (c) { return (c.memberIds || []).indexOf(_this.me.uid) > -1; }).map(function (c) { return c.id; });
            void mine;
            return this.posts.filter(function (p) { return ids.indexOf(p.authorId) > -1 || memberOf.indexOf(p.communityId) > -1; });
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(CommunityPage.prototype, "recommended", {
        /** Communities the user is not in, ranked by the simulated match score. */
        get: function () {
            var _this = this;
            if (!this.me) {
                return [];
            }
            return this.communities
                .filter(function (c) { return (c.memberIds || []).indexOf(_this.me.uid) === -1 && (c.pendingIds || []).indexOf(_this.me.uid) === -1; })
                .map(function (c) { return ({ c: c, m: Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["f" /* communityMatch */])(c, _this.me) }); })
                .sort(function (a, b) { return b.m.score - a.m.score; }).slice(0, 5);
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(CommunityPage.prototype, "filtered", {
        get: function () {
            var _this = this;
            var t = this.query.trim().toLowerCase();
            return this.communities.filter(function (c) {
                return (!_this.sport || c.sport === _this.sport) && (!_this.area || c.area === _this.area) &&
                    (!t || (c.name + ' ' + c.description + ' ' + c.area).toLowerCase().indexOf(t) > -1);
            });
        },
        enumerable: true,
        configurable: true
    });
    CommunityPage.prototype.emoji = function (s) { return Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["t" /* sportInfo */])(s).emoji; };
    CommunityPage.prototype.isMember = function (c) { return (c.memberIds || []).indexOf(this.auth.uid) > -1; };
    CommunityPage.prototype.isPending = function (c) { return (c.pendingIds || []).indexOf(this.auth.uid) > -1; };
    CommunityPage.prototype.join = function (c, ev) {
        return __awaiter(this, void 0, void 0, function () {
            var e_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        ev.stopPropagation();
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 5, , 6]);
                        if (!(this.isMember(c) || this.isPending(c))) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.data.leaveCommunity(c)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                    case 3: return [4 /*yield*/, this.data.joinCommunity(c)];
                    case 4:
                        _a.sent();
                        this.ui.toast(c.isPrivate ? 'Request sent to the organiser' : 'You joined ' + c.name, 'success');
                        return [3 /*break*/, 6];
                    case 5:
                        e_1 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_1), 'error');
                        return [3 /*break*/, 6];
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    CommunityPage.prototype.newPost = function () { this.nav.push(__WEBPACK_IMPORTED_MODULE_7__create_post_create_post__["a" /* CreatePostPage */]); };
    CommunityPage.prototype.newCommunity = function () { this.nav.push(__WEBPACK_IMPORTED_MODULE_8__create_community_create_community__["a" /* CreateCommunityPage */]); };
    CommunityPage.prototype.openCommunity = function (c) { this.nav.push(__WEBPACK_IMPORTED_MODULE_9__community_details_community_details__["a" /* CommunityDetailsPage */], { id: c.id }); };
    CommunityPage.prototype.openCommunityOfPost = function (p) { if (p.communityId) {
        this.nav.push(__WEBPACK_IMPORTED_MODULE_9__community_details_community_details__["a" /* CommunityDetailsPage */], { id: p.communityId });
    } };
    CommunityPage.prototype.openGame = function (id) { this.nav.push(__WEBPACK_IMPORTED_MODULE_10__game_details_game_details__["a" /* GameDetailsPage */], { id: id }); };
    CommunityPage.prototype.openAuthor = function (p) {
        if (p.authorId === this.auth.uid) {
            this.nav.parent.select(4);
        }
        else {
            this.nav.push(__WEBPACK_IMPORTED_MODULE_11__player_profile_player_profile__["a" /* PlayerProfilePage */], { uid: p.authorId });
        }
    };
    CommunityPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-community',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/community/community.html"*/'<ion-header no-border class="tab-header">\n  <ion-toolbar transparent>\n    <ion-title class="big-title">Community</ion-title>\n    <ion-buttons end>\n      <button ion-button icon-only class="round-fab" (click)="newCommunity()"><ion-icon name="add"></ion-icon></button>\n    </ion-buttons>\n  </ion-toolbar>\n  <ion-toolbar transparent class="seg-bar">\n    <ion-segment [(ngModel)]="segment" class="pa-segment">\n      <ion-segment-button value="feed">Feed</ion-segment-button>\n      <ion-segment-button value="communities">Communities</ion-segment-button>\n    </ion-segment>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content class="tab-page">\n  <!-- FEED -->\n  <div *ngIf="segment === \'feed\'">\n    <div class="composer" (click)="newPost()" tappable>\n      <pa-avatar [name]="me?.name" [photo]="me?.photoURL" [size]="38"></pa-avatar>\n      <span>Share a game moment…</span>\n      <ion-icon name="image"></ion-icon>\n    </div>\n    <div class="chip-row">\n      <button class="pa-chip" [class.active]="feedMode === \'following\'" (click)="feedMode = \'following\'">Following</button>\n      <button class="pa-chip" [class.active]="feedMode === \'everyone\'" (click)="feedMode = \'everyone\'">Everyone</button>\n    </div>\n    <div *ngIf="loading" class="center-pad"><ion-spinner name="crescent"></ion-spinner></div>\n    <post-card *ngFor="let p of feed" [post]="p" (openGame)="openGame($event)" (openAuthor)="openAuthor($event)"\n      (openCommunity)="openCommunityOfPost($event)"></post-card>\n    <empty-state *ngIf="!loading && !feed.length" icon="chatbubbles" title="Nothing here yet"\n      text="Follow players, join communities or switch to Everyone."></empty-state>\n  </div>\n\n  <!-- COMMUNITIES -->\n  <div *ngIf="segment === \'communities\'">\n    <ng-container *ngIf="recommended.length">\n      <div class="sec-head"><h3>Recommended Communities</h3></div>\n      <p class="sub-note"><ion-icon name="sparkles"></ion-icon> Simulated AI matches based on your sports, level, area &amp; availability</p>\n      <div class="hscroll">\n        <div class="match-card" *ngFor="let r of recommended" (click)="openCommunity(r.c)" tappable>\n          <div class="mc-cover" [ngClass]="\'sc-\' + r.c.sport.toLowerCase()">\n            <span class="mc-badge">{{ r.m.score }}% match</span>\n            <span class="mc-emoji">{{ emoji(r.c.sport) }}</span>\n            <h4>{{ r.c.name }}</h4>\n          </div>\n          <div class="mc-body">\n            <div class="mc-why">WHY THIS MATCH?</div>\n            <p>{{ r.m.reasons }}</p>\n            <button ion-button small round class="btn-small" (click)="join(r.c, $event)">{{ r.c.isPrivate ? \'Request access\' : \'Join\' }}</button>\n          </div>\n        </div>\n      </div>\n    </ng-container>\n\n    <div class="sec-head"><h3>Discover communities</h3></div>\n    <ion-searchbar [(ngModel)]="query" placeholder="Search communities…" debounce="200" class="inline-search"></ion-searchbar>\n    <div class="chip-row scroll">\n      <button class="pa-chip" [class.active]="!sport" (click)="sport = \'\'">All sports</button>\n      <button class="pa-chip" *ngFor="let s of sports" [class.active]="sport === s.key" (click)="sport = s.key"><span class="em">{{ s.emoji }}</span>{{ s.key }}</button>\n    </div>\n    <div class="chip-row scroll">\n      <button class="pa-chip" [class.active]="!area" (click)="area = \'\'">All Bahrain</button>\n      <button class="pa-chip" *ngFor="let a of areas" [class.active]="area === a.name" (click)="area = a.name">{{ a.name }}</button>\n    </div>\n    <div class="count">{{ filtered.length }} communities</div>\n    <div class="list-card" *ngFor="let c of filtered" (click)="openCommunity(c)" tappable>\n      <div class="lc-emoji">{{ emoji(c.sport) }}</div>\n      <div class="lc-main">\n        <div class="lc-title">{{ c.name }} <ion-icon name="lock" *ngIf="c.isPrivate" class="lock"></ion-icon></div>\n        <div class="lc-sub">{{ c.area }} · {{ (c.memberIds || []).length }} {{ (c.memberIds || []).length === 1 ? \'member\' : \'members\' }}</div>\n      </div>\n      <button ion-button small round [outline]="isMember(c) || isPending(c)" class="btn-small" *ngIf="c.ownerId !== me?.uid" (click)="join(c, $event)">\n        {{ isMember(c) ? \'Joined\' : isPending(c) ? \'Requested\' : (c.isPrivate ? \'Request access\' : \'Join\') }}</button>\n    </div>\n    <empty-state *ngIf="!filtered.length" icon="people" title="No communities" text="Start one with the + button."></empty-state>\n  </div>\n  <div class="nav-clearance"></div>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/community/community.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */], __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */],
            __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], CommunityPage);
    return CommunityPage;
}());

//# sourceMappingURL=community.js.map

/***/ }),

/***/ 361:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ProfilePage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__providers_utils__ = __webpack_require__(15);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__my_games_my_games__ = __webpack_require__(120);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__edit_profile_edit_profile__ = __webpack_require__(362);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__settings_settings__ = __webpack_require__(363);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__follow_list_follow_list__ = __webpack_require__(119);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_10__game_details_game_details__ = __webpack_require__(23);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_11__community_details_community_details__ = __webpack_require__(30);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};












var ProfilePage = /** @class */ (function () {
    function ProfilePage(nav, auth, data, ui, actionSheetCtrl) {
        this.nav = nav;
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.actionSheetCtrl = actionSheetCtrl;
        this.segment = 'posts';
        this.posts = [];
        this.games = [];
        this.mine = null;
        this.subs = [];
    }
    ProfilePage.prototype.ionViewDidLoad = function () {
        var _this = this;
        this.subs.push(this.auth.profile$.subscribe(function (p) { return _this.me = p; }));
        var uid = this.auth.uid;
        this.subs.push(this.data.watchUserPosts(uid).subscribe(function (p) { return _this.posts = p.sort(function (a, b) { return Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["w" /* toDate */])(b.createdAt).getTime() - Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["w" /* toDate */])(a.createdAt).getTime(); }); }, function () { }));
        this.subs.push(this.data.watchMyGames(uid).subscribe(function (g) { return _this.games = g; }, function () { }));
        this.subs.push(this.data.watchMyRatings().subscribe(function (r) { return _this.mine = Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["q" /* ratingMap */])(r); }, function () { }));
    };
    ProfilePage.prototype.ngOnDestroy = function () { this.subs.forEach(function (s) { return s.unsubscribe(); }); };
    Object.defineProperty(ProfilePage.prototype, "past", {
        get: function () {
            return this.games.filter(function (g) { return Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["i" /* gameEnded */])(g); })
                .sort(function (a, b) { return Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["w" /* toDate */])(b.startAt).getTime() - Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["w" /* toDate */])(a.startAt).getTime(); });
        },
        enumerable: true,
        configurable: true
    });
    ProfilePage.prototype.badge = function (g) { return Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["g" /* gameBadge */])(g, this.auth.uid, this.mine); };
    ProfilePage.prototype.openMyGames = function () { this.nav.push(__WEBPACK_IMPORTED_MODULE_6__my_games_my_games__["a" /* MyGamesPage */]); };
    ProfilePage.prototype.edit = function () { this.nav.push(__WEBPACK_IMPORTED_MODULE_7__edit_profile_edit_profile__["a" /* EditProfilePage */]); };
    ProfilePage.prototype.settings = function () { this.nav.push(__WEBPACK_IMPORTED_MODULE_8__settings_settings__["a" /* SettingsPage */]); };
    ProfilePage.prototype.openGame = function (g) { this.nav.push(__WEBPACK_IMPORTED_MODULE_10__game_details_game_details__["a" /* GameDetailsPage */], { id: typeof g === 'string' ? g : g.id }); };
    ProfilePage.prototype.openCommunity = function (p) { if (p.communityId) {
        this.nav.push(__WEBPACK_IMPORTED_MODULE_11__community_details_community_details__["a" /* CommunityDetailsPage */], { id: p.communityId });
    } };
    ProfilePage.prototype.openFollows = function (mode) { this.nav.push(__WEBPACK_IMPORTED_MODULE_9__follow_list_follow_list__["a" /* FollowListPage */], { uid: this.auth.uid, mode: mode }); };
    /** Avatar tap: pick a photo straight away, or offer change / remove when there is one. */
    ProfilePage.prototype.photoMenu = function (file) {
        var _this = this;
        if (!this.me || !this.me.photoURL) {
            file.click();
            return;
        }
        this.actionSheetCtrl.create({
            title: 'Profile photo',
            buttons: [
                { text: 'Change photo', icon: 'camera', handler: function () { file.click(); } },
                { text: 'Remove photo', icon: 'trash', role: 'destructive', handler: function () { _this.removePhoto(); } },
                { text: 'Cancel', role: 'cancel', icon: 'close' }
            ]
        }).present();
    };
    ProfilePage.prototype.removePhoto = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.ui.confirm('Remove photo', 'Go back to the default avatar?', 'Remove', true)];
                    case 1:
                        if (!(_a.sent())) {
                            return [2 /*return*/];
                        }
                        this.ui.showLoading('Removing photo…');
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, 5, 6]);
                        return [4 /*yield*/, this.data.removeProfilePhoto()];
                    case 3:
                        _a.sent();
                        this.ui.toast('Profile photo removed', 'success');
                        return [3 /*break*/, 6];
                    case 4:
                        e_1 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_1), 'error');
                        return [3 /*break*/, 6];
                    case 5:
                        this.ui.hideLoading();
                        return [7 /*endfinally*/];
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    ProfilePage.prototype.changePhoto = function (ev) {
        return __awaiter(this, void 0, void 0, function () {
            var file, url, e_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        file = ev.target.files && ev.target.files[0];
                        ev.target.value = '';
                        if (!file) {
                            return [2 /*return*/];
                        }
                        this.ui.showLoading('Uploading photo…');
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 4, 5, 6]);
                        return [4 /*yield*/, this.data.uploadImage('avatars/' + this.auth.uid + '.jpg', file, 512)];
                    case 2:
                        url = _a.sent();
                        return [4 /*yield*/, this.data.updateProfile({ photoURL: url })];
                    case 3:
                        _a.sent();
                        this.ui.toast('Profile photo updated', 'success');
                        return [3 /*break*/, 6];
                    case 4:
                        e_2 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_2), 'error');
                        return [3 /*break*/, 6];
                    case 5:
                        this.ui.hideLoading();
                        return [7 /*endfinally*/];
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    ProfilePage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-profile',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/profile/profile.html"*/'<ion-header no-border class="tab-header">\n  <ion-toolbar transparent>\n    <ion-title class="big-title">Profile</ion-title>\n    <ion-buttons end>\n      <button ion-button icon-only class="round-fab light" (click)="settings()"><ion-icon name="settings"></ion-icon></button>\n    </ion-buttons>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content class="tab-page">\n  <input #file type="file" accept="image/*" hidden (change)="changePhoto($event)">\n  <profile-card [user]="me" [games]="games" [editable]="true" (avatarTap)="photoMenu(file)"\n    (followersTap)="openFollows(\'followers\')" (followingTap)="openFollows(\'following\')">\n    <button ion-button small round class="btn-small" (click)="openMyGames()"><ion-icon name="calendar" start></ion-icon> My Games</button>\n  </profile-card>\n  <button ion-button block round outline class="btn-outline mt" (click)="edit()"><ion-icon name="create" start></ion-icon> Edit profile</button>\n\n  <ion-segment [(ngModel)]="segment" class="pa-segment mt">\n    <ion-segment-button value="posts">Posts ({{ posts.length }})</ion-segment-button>\n    <ion-segment-button value="history">Game history</ion-segment-button>\n  </ion-segment>\n\n  <div *ngIf="segment === \'posts\'">\n    <post-card *ngFor="let p of posts" [post]="p" (openGame)="openGame($event)" (openCommunity)="openCommunity($event)"></post-card>\n    <empty-state *ngIf="!posts.length" icon="images" title="No posts yet" text="Share a moment from the + button."></empty-state>\n  </div>\n  <div *ngIf="segment === \'history\'">\n    <game-card *ngFor="let g of past" [game]="g" [badge]="badge(g)" (open)="openGame($event)"></game-card>\n    <empty-state *ngIf="!past.length" icon="time" title="No past games" text="Games you played will be listed here."></empty-state>\n  </div>\n  <div class="nav-clearance"></div>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/profile/profile.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */], __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */],
            __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["a" /* ActionSheetController */]])
    ], ProfilePage);
    return ProfilePage;
}());

//# sourceMappingURL=profile.js.map

/***/ }),

/***/ 362:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return EditProfilePage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__models_models__ = __webpack_require__(35);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__providers_utils__ = __webpack_require__(15);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__providers_handles__ = __webpack_require__(116);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};








var EditProfilePage = /** @class */ (function () {
    function EditProfilePage(nav, auth, data, ui) {
        this.nav = nav;
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.sports = __WEBPACK_IMPORTED_MODULE_5__models_models__["d" /* SPORTS */];
        this.levels = __WEBPACK_IMPORTED_MODULE_5__models_models__["b" /* LEVELS */];
        this.areas = __WEBPACK_IMPORTED_MODULE_5__models_models__["a" /* AREAS */];
        this.name = '';
        this.handle = '';
        this.bio = '';
        this.area = 'Manama';
        this.level = 'Intermediate';
        this.selected = [];
        this.busy = false;
        this.submitted = false;
        this.handleState = '';
        this.checkNo = 0;
        var p = this.auth.profile;
        if (p) {
            this.name = p.name;
            this.handle = p.handle;
            this.bio = p.bio || '';
            this.area = p.area;
            this.level = p.level;
            this.selected = (p.sports || []).slice();
        }
    }
    EditProfilePage.prototype.ngOnDestroy = function () { clearTimeout(this.timer); this.checkNo++; };
    Object.defineProperty(EditProfilePage.prototype, "cleanedHandle", {
        get: function () { return Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["e" /* cleanHandle */])(this.handle); },
        enumerable: true,
        configurable: true
    });
    /** Live availability check while the player types. */
    EditProfilePage.prototype.checkHandle = function () {
        var _this = this;
        clearTimeout(this.timer);
        var handle = this.cleanedHandle;
        var no = ++this.checkNo;
        var current = this.auth.profile ? this.auth.profile.handle : '';
        if (handle === current) {
            this.handleState = '';
            return;
        }
        if (handle.length < 3) {
            this.handleState = 'invalid';
            return;
        }
        this.handleState = 'checking';
        this.timer = setTimeout(function () { return _this.data.isHandleTaken(handle)
            .then(function (taken) { if (no === _this.checkNo) {
            _this.handleState = taken ? 'taken' : 'free';
        } })
            .catch(function () { if (no === _this.checkNo) {
            _this.handleState = '';
        } }); }, 400);
    };
    EditProfilePage.prototype.toggle = function (s) {
        var i = this.selected.indexOf(s);
        if (i > -1) {
            this.selected.splice(i, 1);
        }
        else {
            this.selected.push(s);
        }
    };
    EditProfilePage.prototype.save = function () {
        return __awaiter(this, void 0, void 0, function () {
            var handle, e_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.submitted = true;
                        if (this.name.trim().length < 2 || this.busy) {
                            return [2 /*return*/];
                        }
                        if (!this.selected.length) {
                            this.ui.toast('Pick at least one sport.', 'error');
                            return [2 /*return*/];
                        }
                        handle = this.cleanedHandle;
                        if (handle.length < 3) {
                            this.handleState = 'invalid';
                            this.ui.toast('Username needs at least 3 English letters or numbers.', 'error');
                            return [2 /*return*/];
                        }
                        this.busy = true;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, 4, 5]);
                        return [4 /*yield*/, this.data.updateProfile({
                                name: this.name.trim(), handle: handle, bio: this.bio.trim(),
                                area: this.area, level: this.level, sports: this.selected
                            })];
                    case 2:
                        _a.sent();
                        this.ui.toast('Profile saved', 'success');
                        this.nav.pop();
                        return [3 /*break*/, 5];
                    case 3:
                        e_1 = _a.sent();
                        if (e_1.message === __WEBPACK_IMPORTED_MODULE_7__providers_handles__["a" /* HANDLE_TAKEN */]) {
                            this.handleState = 'taken';
                        }
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_1), 'error');
                        return [3 /*break*/, 5];
                    case 4:
                        this.busy = false;
                        return [7 /*endfinally*/];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    EditProfilePage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-edit-profile',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/edit-profile/edit-profile.html"*/'<ion-header no-border class="tab-header">\n  <ion-navbar transparent>\n    <ion-title>Edit profile</ion-title>\n    <ion-buttons end><button ion-button clear (click)="save()" [disabled]="busy">Save</button></ion-buttons>\n  </ion-navbar>\n</ion-header>\n\n<ion-content class="form-page" padding-horizontal>\n  <label class="pa-label">NAME</label>\n  <div class="pa-field" [class.invalid]="submitted && name.trim().length < 2">\n    <ion-input type="text" [(ngModel)]="name" maxlength="40"></ion-input>\n  </div>\n\n  <label class="pa-label">USERNAME</label>\n  <div class="pa-field" [class.invalid]="handleState === \'taken\' || handleState === \'invalid\'"><span class="at">@</span><ion-input type="text" [(ngModel)]="handle" (ngModelChange)="checkHandle()" maxlength="24" autocapitalize="off"></ion-input></div>\n  <div class="pa-hint" *ngIf="handleState === \'checking\'">Checking availability…</div>\n  <div class="pa-hint ok" *ngIf="handleState === \'free\'">@{{ cleanedHandle }} is available</div>\n  <div class="pa-error" *ngIf="handleState === \'taken\'">@{{ cleanedHandle }} is already taken.</div>\n  <div class="pa-error" *ngIf="handleState === \'invalid\'">Use at least 3 English letters or numbers.</div>\n\n  <label class="pa-label">BIO</label>\n  <div class="pa-field area"><ion-textarea [(ngModel)]="bio" rows="3" maxlength="160" placeholder="Tell players about yourself"></ion-textarea></div>\n\n  <label class="pa-label">AREA</label>\n  <div class="chip-row scroll">\n    <button class="pa-chip" *ngFor="let a of areas" [class.active]="area === a.name" (click)="area = a.name">{{ a.name }}</button>\n  </div>\n\n  <label class="pa-label">SKILL LEVEL</label>\n  <div class="chip-row">\n    <button class="pa-chip" *ngFor="let l of levels" [class.active]="level === l" (click)="level = l">{{ l }}</button>\n  </div>\n\n  <label class="pa-label">FAVORITE SPORTS</label>\n  <div class="chip-row wrap">\n    <button class="pa-chip" *ngFor="let s of sports" [class.active]="selected.indexOf(s.key) > -1" (click)="toggle(s.key)"><span class="em">{{ s.emoji }}</span>{{ s.key }}</button>\n  </div>\n\n  <button ion-button block round class="btn-primary mt" (click)="save()" [disabled]="busy">\n    <ion-spinner name="crescent" *ngIf="busy"></ion-spinner><span *ngIf="!busy">Save changes</span>\n  </button>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/edit-profile/edit-profile.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */], __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], EditProfilePage);
    return EditProfilePage;
}());

//# sourceMappingURL=edit-profile.js.map

/***/ }),

/***/ 363:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SettingsPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};





var SettingsPage = /** @class */ (function () {
    function SettingsPage(auth, data, ui, alertCtrl) {
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.alertCtrl = alertCtrl;
        this.email = '';
        this.email = this.auth.profile ? this.auth.profile.email : '';
    }
    SettingsPage.prototype.changePassword = function () {
        var _this = this;
        this.alertCtrl.create({
            title: 'Change password',
            inputs: [
                { name: 'current', type: 'password', placeholder: 'Current password' },
                { name: 'next', type: 'password', placeholder: 'New password (min 6)' }
            ],
            buttons: [
                { text: 'Cancel', role: 'cancel' },
                {
                    text: 'Update', handler: function (d) {
                        if (!d.current || !d.next || d.next.length < 6) {
                            _this.ui.toast('Enter your current and a new password (6+ chars).', 'error');
                            return false;
                        }
                        _this.ui.showLoading();
                        _this.auth.changePassword(d.current, d.next)
                            .then(function () { return _this.ui.toast('Password updated', 'success'); })
                            .catch(function (e) { return _this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e), 'error'); })
                            .then(function () { return _this.ui.hideLoading(); });
                        return true;
                    }
                }
            ]
        }).present();
    };
    SettingsPage.prototype.seed = function () {
        return __awaiter(this, void 0, void 0, function () {
            var e_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.ui.confirm('Load demo data', 'Adds sample venues, communities, games and posts to your Firebase project. Use on a test project only.', 'Load')];
                    case 1:
                        if (!(_a.sent())) {
                            return [2 /*return*/];
                        }
                        this.ui.showLoading('Loading demo data…');
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 5, 6, 7]);
                        return [4 /*yield*/, this.data.hasData()];
                    case 3:
                        if (_a.sent()) {
                            this.ui.toast('Demo data already exists.', 'info');
                            return [2 /*return*/];
                        }
                        return [4 /*yield*/, this.data.seedDemoData()];
                    case 4:
                        _a.sent();
                        this.ui.toast('Demo data loaded 🎉', 'success');
                        return [3 /*break*/, 7];
                    case 5:
                        e_1 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_1), 'error');
                        return [3 /*break*/, 7];
                    case 6:
                        this.ui.hideLoading();
                        return [7 /*endfinally*/];
                    case 7: return [2 /*return*/];
                }
            });
        });
    };
    SettingsPage.prototype.logout = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.ui.confirm('Log out', 'Are you sure you want to log out?', 'Log out', true)];
                    case 1:
                        if (_a.sent()) {
                            this.auth.logout().catch(function (e) { return _this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e), 'error'); });
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    SettingsPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-settings',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/settings/settings.html"*/'<ion-header no-border class="tab-header">\n  <ion-navbar transparent><ion-title class="big-title">Settings</ion-title></ion-navbar>\n</ion-header>\n\n<ion-content class="tab-page">\n  <div class="settings-card">\n    <ion-list no-lines>\n      <ion-item><ion-icon name="mail" item-start></ion-icon><h3>Email</h3><p>{{ email }}</p></ion-item>\n      <button ion-item detail-none (click)="changePassword()"><ion-icon name="key" item-start></ion-icon>Change password<ion-icon name="arrow-forward" item-end></ion-icon></button>\n      <button *ngIf="false" ion-item detail-none (click)="seed()"><ion-icon name="cloud-upload" item-start></ion-icon>Load demo data<ion-icon name="arrow-forward" item-end></ion-icon></button>\n    </ion-list>\n  </div>\n  <button ion-button block round outline color="danger" class="mt" (click)="logout()"><ion-icon name="log-out" start></ion-icon> Log out</button>\n  <p class="version">PlayAT v1.0.0</p>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/settings/settings.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */], __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["b" /* AlertController */]])
    ], SettingsPage);
    return SettingsPage;
}());

//# sourceMappingURL=settings.js.map

/***/ }),

/***/ 364:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return CommentsPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__providers_utils__ = __webpack_require__(15);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};






var CommentsPage = /** @class */ (function () {
    function CommentsPage(view, params, auth, data, ui) {
        var _this = this;
        this.view = view;
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.comments = [];
        this.text = '';
        this.busy = false;
        this.loading = true;
        this.post = params.get('post');
        this.sub = this.data.watchComments(this.post.id).subscribe(function (c) { _this.comments = c; _this.loading = false; }, function () { _this.loading = false; });
    }
    CommentsPage.prototype.ngOnDestroy = function () { if (this.sub) {
        this.sub.unsubscribe();
    } };
    CommentsPage.prototype.ago = function (c) { return c.createdAt ? Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["v" /* timeAgo */])(c.createdAt) : 'now'; };
    CommentsPage.prototype.close = function () { this.view.dismiss(); };
    CommentsPage.prototype.isMine = function (c) { return c.authorId === this.auth.uid; };
    CommentsPage.prototype.remove = function (c) {
        return __awaiter(this, void 0, void 0, function () {
            var e_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.ui.confirm('Delete comment', 'This comment will be removed permanently.', 'Delete', true)];
                    case 1:
                        if (!(_a.sent())) {
                            return [2 /*return*/];
                        }
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, this.data.deleteComment(this.post.id, c.id)];
                    case 3:
                        _a.sent();
                        return [3 /*break*/, 5];
                    case 4:
                        e_1 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_1), 'error');
                        return [3 /*break*/, 5];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    CommentsPage.prototype.send = function () {
        return __awaiter(this, void 0, void 0, function () {
            var t, e_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        t = this.text.trim();
                        if (!t || this.busy) {
                            return [2 /*return*/];
                        }
                        this.busy = true;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, 4, 5]);
                        return [4 /*yield*/, this.data.addComment(this.post, t)];
                    case 2:
                        _a.sent();
                        this.text = '';
                        return [3 /*break*/, 5];
                    case 3:
                        e_2 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_2), 'error');
                        return [3 /*break*/, 5];
                    case 4:
                        this.busy = false;
                        return [7 /*endfinally*/];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    CommentsPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-comments',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/comments/comments.html"*/'<ion-header no-border>\n  <ion-toolbar transparent>\n    <ion-title>Comments</ion-title>\n    <ion-buttons end><button ion-button clear (click)="close()">Close</button></ion-buttons>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content class="tab-page">\n  <div class="cm-post"><b>{{ post.authorName }}</b> {{ post.text }}</div>\n  <div *ngIf="loading" class="center-pad"><ion-spinner name="crescent"></ion-spinner></div>\n  <div class="cm-row" *ngFor="let c of comments">\n    <pa-avatar [name]="c.authorName" [photo]="c.authorPhoto" [size]="34"></pa-avatar>\n    <div class="cm-bubble"><b>{{ c.authorName }}</b> <small>{{ ago(c) }}</small><p>{{ c.text }}</p></div>\n    <button ion-button clear icon-only small color="medium" *ngIf="isMine(c)" (click)="remove(c)" aria-label="Delete comment">\n      <ion-icon name="trash"></ion-icon></button>\n  </div>\n  <empty-state *ngIf="!loading && !comments.length" icon="chatbubbles" title="No comments yet" text="Start the conversation."></empty-state>\n</ion-content>\n\n<ion-footer>\n  <form class="cm-input" (ngSubmit)="send()">\n    <ion-input name="text" [(ngModel)]="text" placeholder="Add a comment…" maxlength="300"></ion-input>\n    <button ion-button round small type="submit" class="btn-small" [disabled]="!text.trim() || busy"><ion-icon name="send"></ion-icon></button>\n  </form>\n</ion-footer>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/comments/comments.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["o" /* ViewController */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["k" /* NavParams */], __WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */],
            __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], CommentsPage);
    return CommentsPage;
}());

//# sourceMappingURL=comments.js.map

/***/ }),

/***/ 365:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_platform_browser_dynamic__ = __webpack_require__(366);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__app_module__ = __webpack_require__(387);


Object(__WEBPACK_IMPORTED_MODULE_0__angular_platform_browser_dynamic__["a" /* platformBrowserDynamic */])().bootstrapModule(__WEBPACK_IMPORTED_MODULE_1__app_module__["a" /* AppModule */]);
//# sourceMappingURL=main.js.map

/***/ }),

/***/ 387:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return AppModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_platform_browser__ = __webpack_require__(42);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__ionic_native_splash_screen__ = __webpack_require__(213);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__ionic_native_status_bar__ = __webpack_require__(216);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__ionic_storage__ = __webpack_require__(436);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__app_component__ = __webpack_require__(438);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_10__components_components__ = __webpack_require__(456);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_11__pages_login_login__ = __webpack_require__(353);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_12__pages_register_register__ = __webpack_require__(354);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_13__pages_forgot_password_forgot_password__ = __webpack_require__(355);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_14__pages_tabs_tabs__ = __webpack_require__(356);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_15__pages_home_home__ = __webpack_require__(357);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_16__pages_discover_discover__ = __webpack_require__(359);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_17__pages_community_community__ = __webpack_require__(360);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_18__pages_profile_profile__ = __webpack_require__(361);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_19__pages_game_details_game_details__ = __webpack_require__(23);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_20__pages_my_games_my_games__ = __webpack_require__(120);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_21__pages_create_game_create_game__ = __webpack_require__(62);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_22__pages_create_post_create_post__ = __webpack_require__(63);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_23__pages_create_community_create_community__ = __webpack_require__(121);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_24__pages_community_details_community_details__ = __webpack_require__(30);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_25__pages_player_profile_player_profile__ = __webpack_require__(29);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_26__pages_notifications_notifications__ = __webpack_require__(358);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_27__pages_comments_comments__ = __webpack_require__(364);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_28__pages_edit_profile_edit_profile__ = __webpack_require__(362);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_29__pages_settings_settings__ = __webpack_require__(363);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_30__pages_follow_list_follow_list__ = __webpack_require__(119);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_31__pages_attendance_attendance__ = __webpack_require__(117);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_32__pages_rate_players_rate_players__ = __webpack_require__(118);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};







// providers



// shared components

// pages






















var PAGES = [
    __WEBPACK_IMPORTED_MODULE_11__pages_login_login__["a" /* LoginPage */], __WEBPACK_IMPORTED_MODULE_12__pages_register_register__["a" /* RegisterPage */], __WEBPACK_IMPORTED_MODULE_13__pages_forgot_password_forgot_password__["a" /* ForgotPasswordPage */], __WEBPACK_IMPORTED_MODULE_14__pages_tabs_tabs__["a" /* TabsPage */], __WEBPACK_IMPORTED_MODULE_15__pages_home_home__["a" /* HomePage */], __WEBPACK_IMPORTED_MODULE_16__pages_discover_discover__["a" /* DiscoverPage */], __WEBPACK_IMPORTED_MODULE_17__pages_community_community__["a" /* CommunityPage */], __WEBPACK_IMPORTED_MODULE_18__pages_profile_profile__["a" /* ProfilePage */],
    __WEBPACK_IMPORTED_MODULE_19__pages_game_details_game_details__["a" /* GameDetailsPage */], __WEBPACK_IMPORTED_MODULE_20__pages_my_games_my_games__["a" /* MyGamesPage */], __WEBPACK_IMPORTED_MODULE_21__pages_create_game_create_game__["a" /* CreateGamePage */], __WEBPACK_IMPORTED_MODULE_22__pages_create_post_create_post__["a" /* CreatePostPage */], __WEBPACK_IMPORTED_MODULE_23__pages_create_community_create_community__["a" /* CreateCommunityPage */], __WEBPACK_IMPORTED_MODULE_24__pages_community_details_community_details__["a" /* CommunityDetailsPage */],
    __WEBPACK_IMPORTED_MODULE_25__pages_player_profile_player_profile__["a" /* PlayerProfilePage */], __WEBPACK_IMPORTED_MODULE_26__pages_notifications_notifications__["a" /* NotificationsPage */], __WEBPACK_IMPORTED_MODULE_27__pages_comments_comments__["a" /* CommentsPage */], __WEBPACK_IMPORTED_MODULE_28__pages_edit_profile_edit_profile__["a" /* EditProfilePage */], __WEBPACK_IMPORTED_MODULE_29__pages_settings_settings__["a" /* SettingsPage */], __WEBPACK_IMPORTED_MODULE_30__pages_follow_list_follow_list__["a" /* FollowListPage */],
    __WEBPACK_IMPORTED_MODULE_31__pages_attendance_attendance__["a" /* AttendancePage */], __WEBPACK_IMPORTED_MODULE_32__pages_rate_players_rate_players__["a" /* RatePlayersPage */]
];
var AppModule = /** @class */ (function () {
    function AppModule() {
    }
    AppModule = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_1__angular_core__["I" /* NgModule */])({
            declarations: [
                __WEBPACK_IMPORTED_MODULE_6__app_component__["a" /* MyApp */],
                __WEBPACK_IMPORTED_MODULE_10__components_components__["a" /* AvatarComponent */], __WEBPACK_IMPORTED_MODULE_10__components_components__["f" /* SportCoverComponent */], __WEBPACK_IMPORTED_MODULE_10__components_components__["c" /* GameCardComponent */], __WEBPACK_IMPORTED_MODULE_10__components_components__["d" /* PostCardComponent */], __WEBPACK_IMPORTED_MODULE_10__components_components__["e" /* ProfileCardComponent */], __WEBPACK_IMPORTED_MODULE_10__components_components__["b" /* EmptyStateComponent */],
                __WEBPACK_IMPORTED_MODULE_10__components_components__["g" /* StarRatingComponent */]
            ].concat(PAGES),
            imports: [
                __WEBPACK_IMPORTED_MODULE_0__angular_platform_browser__["a" /* BrowserModule */],
                __WEBPACK_IMPORTED_MODULE_2_ionic_angular__["f" /* IonicModule */].forRoot(__WEBPACK_IMPORTED_MODULE_6__app_component__["a" /* MyApp */], {
                    mode: 'ios',
                    backButtonText: '',
                    tabsHideOnSubPages: true,
                    tabsPlacement: 'bottom',
                    statusbarPadding: false,
                    scrollAssist: true,
                    autoFocusAssist: false
                }, {
                    links: []
                }),
                __WEBPACK_IMPORTED_MODULE_5__ionic_storage__["a" /* IonicStorageModule */].forRoot()
            ],
            bootstrap: [__WEBPACK_IMPORTED_MODULE_2_ionic_angular__["d" /* IonicApp */]],
            entryComponents: [__WEBPACK_IMPORTED_MODULE_6__app_component__["a" /* MyApp */]].concat(PAGES),
            providers: [
                __WEBPACK_IMPORTED_MODULE_4__ionic_native_status_bar__["a" /* StatusBar */],
                __WEBPACK_IMPORTED_MODULE_3__ionic_native_splash_screen__["a" /* SplashScreen */],
                { provide: __WEBPACK_IMPORTED_MODULE_1__angular_core__["u" /* ErrorHandler */], useClass: __WEBPACK_IMPORTED_MODULE_2_ionic_angular__["e" /* IonicErrorHandler */] },
                __WEBPACK_IMPORTED_MODULE_7__providers_auth__["a" /* AuthProvider */],
                __WEBPACK_IMPORTED_MODULE_8__providers_data__["a" /* DataProvider */],
                __WEBPACK_IMPORTED_MODULE_9__providers_ui__["a" /* UiProvider */]
            ]
        })
    ], AppModule);
    return AppModule;
}());

//# sourceMappingURL=app.module.js.map

/***/ }),

/***/ 438:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return MyApp; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__ionic_native_status_bar__ = __webpack_require__(216);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__ionic_native_splash_screen__ = __webpack_require__(213);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__pages_login_login__ = __webpack_require__(353);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__pages_tabs_tabs__ = __webpack_require__(356);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};







var MyApp = /** @class */ (function () {
    function MyApp(platform, statusBar, splash, auth) {
        var _this = this;
        this.platform = platform;
        this.statusBar = statusBar;
        this.splash = splash;
        this.auth = auth;
        this.rootPage = null;
        this.ready = false;
        this.current = '';
        this.platform.ready().then(function () {
            _this.statusBar.styleDefault();
            _this.splash.hide();
        });
        // Route according to the Firebase auth state (also restores the session on app start).
        this.auth.user$.subscribe(function (user) {
            if (user === undefined) {
                return;
            }
            var state = user ? 'in' : 'out';
            if (state === _this.current) {
                return;
            }
            _this.current = state;
            var page = user ? __WEBPACK_IMPORTED_MODULE_6__pages_tabs_tabs__["a" /* TabsPage */] : __WEBPACK_IMPORTED_MODULE_5__pages_login_login__["a" /* LoginPage */];
            if (!_this.ready) {
                _this.rootPage = page;
                _this.ready = true;
            }
            else if (_this.nav) {
                _this.nav.setRoot(page);
            }
        });
    }
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["_8" /* ViewChild */])(__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["i" /* Nav */]),
        __metadata("design:type", __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["i" /* Nav */])
    ], MyApp.prototype, "nav", void 0);
    MyApp = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/app/app.html"*/'<div class="app-splash" *ngIf="!ready">\n  <div class="auth-logo"><ion-icon name="football"></ion-icon></div>\n  <h1>Play<span>AT</span></h1>\n  <ion-spinner name="crescent"></ion-spinner>\n</div>\n<ion-nav #nav [root]="rootPage" swipeBackEnabled="true"></ion-nav>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/app/app.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["l" /* Platform */], __WEBPACK_IMPORTED_MODULE_2__ionic_native_status_bar__["a" /* StatusBar */], __WEBPACK_IMPORTED_MODULE_3__ionic_native_splash_screen__["a" /* SplashScreen */],
            __WEBPACK_IMPORTED_MODULE_4__providers_auth__["a" /* AuthProvider */]])
    ], MyApp);
    return MyApp;
}());

//# sourceMappingURL=app.component.js.map

/***/ }),

/***/ 455:
/***/ (function(module, exports, __webpack_require__) {

var map = {
	"./af": 221,
	"./af.js": 221,
	"./ar": 222,
	"./ar-dz": 223,
	"./ar-dz.js": 223,
	"./ar-kw": 224,
	"./ar-kw.js": 224,
	"./ar-ly": 225,
	"./ar-ly.js": 225,
	"./ar-ma": 226,
	"./ar-ma.js": 226,
	"./ar-sa": 227,
	"./ar-sa.js": 227,
	"./ar-tn": 228,
	"./ar-tn.js": 228,
	"./ar.js": 222,
	"./az": 229,
	"./az.js": 229,
	"./be": 230,
	"./be.js": 230,
	"./bg": 231,
	"./bg.js": 231,
	"./bm": 232,
	"./bm.js": 232,
	"./bn": 233,
	"./bn.js": 233,
	"./bo": 234,
	"./bo.js": 234,
	"./br": 235,
	"./br.js": 235,
	"./bs": 236,
	"./bs.js": 236,
	"./ca": 237,
	"./ca.js": 237,
	"./cs": 238,
	"./cs.js": 238,
	"./cv": 239,
	"./cv.js": 239,
	"./cy": 240,
	"./cy.js": 240,
	"./da": 241,
	"./da.js": 241,
	"./de": 242,
	"./de-at": 243,
	"./de-at.js": 243,
	"./de-ch": 244,
	"./de-ch.js": 244,
	"./de.js": 242,
	"./dv": 245,
	"./dv.js": 245,
	"./el": 246,
	"./el.js": 246,
	"./en-au": 247,
	"./en-au.js": 247,
	"./en-ca": 248,
	"./en-ca.js": 248,
	"./en-gb": 249,
	"./en-gb.js": 249,
	"./en-ie": 250,
	"./en-ie.js": 250,
	"./en-il": 251,
	"./en-il.js": 251,
	"./en-in": 252,
	"./en-in.js": 252,
	"./en-nz": 253,
	"./en-nz.js": 253,
	"./en-sg": 254,
	"./en-sg.js": 254,
	"./eo": 255,
	"./eo.js": 255,
	"./es": 256,
	"./es-do": 257,
	"./es-do.js": 257,
	"./es-us": 258,
	"./es-us.js": 258,
	"./es.js": 256,
	"./et": 259,
	"./et.js": 259,
	"./eu": 260,
	"./eu.js": 260,
	"./fa": 261,
	"./fa.js": 261,
	"./fi": 262,
	"./fi.js": 262,
	"./fil": 263,
	"./fil.js": 263,
	"./fo": 264,
	"./fo.js": 264,
	"./fr": 265,
	"./fr-ca": 266,
	"./fr-ca.js": 266,
	"./fr-ch": 267,
	"./fr-ch.js": 267,
	"./fr.js": 265,
	"./fy": 268,
	"./fy.js": 268,
	"./ga": 269,
	"./ga.js": 269,
	"./gd": 270,
	"./gd.js": 270,
	"./gl": 271,
	"./gl.js": 271,
	"./gom-deva": 272,
	"./gom-deva.js": 272,
	"./gom-latn": 273,
	"./gom-latn.js": 273,
	"./gu": 274,
	"./gu.js": 274,
	"./he": 275,
	"./he.js": 275,
	"./hi": 276,
	"./hi.js": 276,
	"./hr": 277,
	"./hr.js": 277,
	"./hu": 278,
	"./hu.js": 278,
	"./hy-am": 279,
	"./hy-am.js": 279,
	"./id": 280,
	"./id.js": 280,
	"./is": 281,
	"./is.js": 281,
	"./it": 282,
	"./it-ch": 283,
	"./it-ch.js": 283,
	"./it.js": 282,
	"./ja": 284,
	"./ja.js": 284,
	"./jv": 285,
	"./jv.js": 285,
	"./ka": 286,
	"./ka.js": 286,
	"./kk": 287,
	"./kk.js": 287,
	"./km": 288,
	"./km.js": 288,
	"./kn": 289,
	"./kn.js": 289,
	"./ko": 290,
	"./ko.js": 290,
	"./ku": 291,
	"./ku.js": 291,
	"./ky": 292,
	"./ky.js": 292,
	"./lb": 293,
	"./lb.js": 293,
	"./lo": 294,
	"./lo.js": 294,
	"./lt": 295,
	"./lt.js": 295,
	"./lv": 296,
	"./lv.js": 296,
	"./me": 297,
	"./me.js": 297,
	"./mi": 298,
	"./mi.js": 298,
	"./mk": 299,
	"./mk.js": 299,
	"./ml": 300,
	"./ml.js": 300,
	"./mn": 301,
	"./mn.js": 301,
	"./mr": 302,
	"./mr.js": 302,
	"./ms": 303,
	"./ms-my": 304,
	"./ms-my.js": 304,
	"./ms.js": 303,
	"./mt": 305,
	"./mt.js": 305,
	"./my": 306,
	"./my.js": 306,
	"./nb": 307,
	"./nb.js": 307,
	"./ne": 308,
	"./ne.js": 308,
	"./nl": 309,
	"./nl-be": 310,
	"./nl-be.js": 310,
	"./nl.js": 309,
	"./nn": 311,
	"./nn.js": 311,
	"./oc-lnc": 312,
	"./oc-lnc.js": 312,
	"./pa-in": 313,
	"./pa-in.js": 313,
	"./pl": 314,
	"./pl.js": 314,
	"./pt": 315,
	"./pt-br": 316,
	"./pt-br.js": 316,
	"./pt.js": 315,
	"./ro": 317,
	"./ro.js": 317,
	"./ru": 318,
	"./ru.js": 318,
	"./sd": 319,
	"./sd.js": 319,
	"./se": 320,
	"./se.js": 320,
	"./si": 321,
	"./si.js": 321,
	"./sk": 322,
	"./sk.js": 322,
	"./sl": 323,
	"./sl.js": 323,
	"./sq": 324,
	"./sq.js": 324,
	"./sr": 325,
	"./sr-cyrl": 326,
	"./sr-cyrl.js": 326,
	"./sr.js": 325,
	"./ss": 327,
	"./ss.js": 327,
	"./sv": 328,
	"./sv.js": 328,
	"./sw": 329,
	"./sw.js": 329,
	"./ta": 330,
	"./ta.js": 330,
	"./te": 331,
	"./te.js": 331,
	"./tet": 332,
	"./tet.js": 332,
	"./tg": 333,
	"./tg.js": 333,
	"./th": 334,
	"./th.js": 334,
	"./tl-ph": 335,
	"./tl-ph.js": 335,
	"./tlh": 336,
	"./tlh.js": 336,
	"./tr": 337,
	"./tr.js": 337,
	"./tzl": 338,
	"./tzl.js": 338,
	"./tzm": 339,
	"./tzm-latn": 340,
	"./tzm-latn.js": 340,
	"./tzm.js": 339,
	"./ug-cn": 341,
	"./ug-cn.js": 341,
	"./uk": 342,
	"./uk.js": 342,
	"./ur": 343,
	"./ur.js": 343,
	"./uz": 344,
	"./uz-latn": 345,
	"./uz-latn.js": 345,
	"./uz.js": 344,
	"./vi": 346,
	"./vi.js": 346,
	"./x-pseudo": 347,
	"./x-pseudo.js": 347,
	"./yo": 348,
	"./yo.js": 348,
	"./zh-cn": 349,
	"./zh-cn.js": 349,
	"./zh-hk": 350,
	"./zh-hk.js": 350,
	"./zh-mo": 351,
	"./zh-mo.js": 351,
	"./zh-tw": 352,
	"./zh-tw.js": 352
};
function webpackContext(req) {
	return __webpack_require__(webpackContextResolve(req));
};
function webpackContextResolve(req) {
	var id = map[req];
	if(!(id + 1)) // check for number or string
		throw new Error("Cannot find module '" + req + "'.");
	return id;
};
webpackContext.keys = function webpackContextKeys() {
	return Object.keys(map);
};
webpackContext.resolve = webpackContextResolve;
module.exports = webpackContext;
webpackContext.id = 455;

/***/ }),

/***/ 456:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return AvatarComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "g", function() { return StarRatingComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "f", function() { return SportCoverComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "c", function() { return GameCardComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "d", function() { return PostCardComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "e", function() { return ProfileCardComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return EmptyStateComponent; });
/* unused harmony export priceText */
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__pages_comments_comments__ = __webpack_require__(364);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__providers_utils__ = __webpack_require__(15);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};







/** Round avatar: shows the photo, or the user's initials. */
var AvatarComponent = /** @class */ (function () {
    function AvatarComponent() {
        this.size = 40;
        this.broken = '';
    }
    Object.defineProperty(AvatarComponent.prototype, "ini", {
        get: function () { return Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["l" /* initials */])(this.name); },
        enumerable: true,
        configurable: true
    });
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", String)
    ], AvatarComponent.prototype, "name", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", String)
    ], AvatarComponent.prototype, "photo", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", Number)
    ], AvatarComponent.prototype, "size", void 0);
    AvatarComponent = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'pa-avatar',
            template: "<div class=\"pa-avatar\" [style.width.px]=\"size\" [style.height.px]=\"size\" [style.font-size.px]=\"size * 0.38\">\n      <img *ngIf=\"photo && photo !== broken\" [src]=\"photo\" (error)=\"broken = photo\"><span *ngIf=\"!photo || photo === broken\">{{ ini }}</span></div>"
        })
    ], AvatarComponent);
    return AvatarComponent;
}());

/** Five stars: read only (halves allowed), or tappable when `editable`. */
var StarRatingComponent = /** @class */ (function () {
    function StarRatingComponent() {
        this.value = 0;
        this.editable = false;
        this.size = 18;
        this.valueChange = new __WEBPACK_IMPORTED_MODULE_0__angular_core__["v" /* EventEmitter */]();
        this.list = [1, 2, 3, 4, 5];
    }
    StarRatingComponent.prototype.icon = function (n) { return this.value >= n - 0.25 ? 'star' : this.value >= n - 0.75 ? 'star-half' : 'star-outline'; };
    StarRatingComponent.prototype.pick = function (n) { if (this.editable) {
        this.valueChange.emit(n);
    } };
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", Number)
    ], StarRatingComponent.prototype, "value", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", Boolean)
    ], StarRatingComponent.prototype, "editable", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", Number)
    ], StarRatingComponent.prototype, "size", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["O" /* Output */])(),
        __metadata("design:type", Object)
    ], StarRatingComponent.prototype, "valueChange", void 0);
    StarRatingComponent = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'star-rating',
            template: "<div class=\"stars\" [class.editable]=\"editable\" [style.font-size.px]=\"size\">\n      <button type=\"button\" *ngFor=\"let n of list\" [disabled]=\"!editable\" [class.on]=\"value >= n - 0.75\" (click)=\"pick(n)\"\n        [attr.aria-label]=\"n + (n > 1 ? ' stars' : ' star')\"><ion-icon [name]=\"icon(n)\"></ion-icon></button></div>"
        })
    ], StarRatingComponent);
    return StarRatingComponent;
}());

/** Sport themed cover (gradient + big emoji), used instead of photos. */
var SportCoverComponent = /** @class */ (function () {
    function SportCoverComponent() {
        this.height = 120;
    }
    Object.defineProperty(SportCoverComponent.prototype, "info", {
        get: function () { return Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["t" /* sportInfo */])(this.sport); },
        enumerable: true,
        configurable: true
    });
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", String)
    ], SportCoverComponent.prototype, "sport", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", Number)
    ], SportCoverComponent.prototype, "height", void 0);
    SportCoverComponent = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'sport-cover',
            template: "<div class=\"sport-cover\" [ngClass]=\"'sc-' + sport?.toLowerCase()\" [style.height.px]=\"height\">\n      <span class=\"sc-emoji\">{{ info.emoji }}</span></div>"
        })
    ], SportCoverComponent);
    return SportCoverComponent;
}());

var GameCardComponent = /** @class */ (function () {
    function GameCardComponent(auth) {
        this.auth = auth;
        this.open = new __WEBPACK_IMPORTED_MODULE_0__angular_core__["v" /* EventEmitter */]();
    }
    Object.defineProperty(GameCardComponent.prototype, "when", {
        get: function () { return Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["k" /* gameWhen */])(this.game.startAt); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameCardComponent.prototype, "ended", {
        get: function () { return Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["i" /* gameEnded */])(this.game); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameCardComponent.prototype, "left", {
        get: function () { return Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["u" /* spotsLeft */])(this.game); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameCardComponent.prototype, "pct", {
        get: function () { return Math.min(100, ((this.game.playerIds || []).length / this.game.maxPlayers) * 100); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(GameCardComponent.prototype, "distance", {
        get: function () {
            return this.auth.profile ? Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["a" /* areaDistance */])(this.auth.profile.area, this.game.area) : 0;
        },
        enumerable: true,
        configurable: true
    });
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", Object)
    ], GameCardComponent.prototype, "game", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", String)
    ], GameCardComponent.prototype, "status", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", Object)
    ], GameCardComponent.prototype, "badge", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["O" /* Output */])(),
        __metadata("design:type", Object)
    ], GameCardComponent.prototype, "open", void 0);
    GameCardComponent = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'game-card',
            template: "\n  <div class=\"game-card\" [class.ended]=\"ended\" (click)=\"open.emit(game)\" tappable>\n    <sport-cover [sport]=\"game.sport\" [height]=\"92\" class=\"gc-thumb\"></sport-cover>\n    <div class=\"gc-body\">\n      <div class=\"gc-top\">\n        <span class=\"gc-sport\">{{ game.sport | uppercase }}</span>\n        <span class=\"gc-meta finished\" *ngIf=\"ended\">Finished</span>\n        <span class=\"gc-meta\" *ngIf=\"!ended && status\">{{ status }}</span>\n        <span class=\"gc-meta\" *ngIf=\"!ended && !status && distance\">{{ distance }} km</span>\n      </div>\n      <div class=\"gc-title\">{{ game.title }}</div>\n      <div class=\"gc-when\"><ion-icon name=\"time\"></ion-icon> {{ when }} \u00B7 {{ game.area }}</div>\n      <span class=\"gc-badge\" *ngIf=\"ended && badge\" [ngClass]=\"badge.kind\">{{ badge.text }}</span>\n      <div class=\"gc-bar\" *ngIf=\"!ended\">\n        <div class=\"progress\"><div [style.width.%]=\"pct\"></div></div>\n        <span class=\"gc-left\">{{ left > 0 ? left + ' left' : 'Full' }}</span>\n      </div>\n    </div>\n  </div>"
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */]])
    ], GameCardComponent);
    return GameCardComponent;
}());

/** A single feed post with like + comment actions. */
var PostCardComponent = /** @class */ (function () {
    function PostCardComponent(auth, data, ui, modalCtrl) {
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.modalCtrl = modalCtrl;
        this.openGame = new __WEBPACK_IMPORTED_MODULE_0__angular_core__["v" /* EventEmitter */]();
        this.openAuthor = new __WEBPACK_IMPORTED_MODULE_0__angular_core__["v" /* EventEmitter */]();
        this.openCommunity = new __WEBPACK_IMPORTED_MODULE_0__angular_core__["v" /* EventEmitter */]();
    }
    Object.defineProperty(PostCardComponent.prototype, "uid", {
        get: function () { return this.auth.uid; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PostCardComponent.prototype, "ago", {
        get: function () { return this.post.createdAt ? Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["v" /* timeAgo */])(this.post.createdAt) : 'now'; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PostCardComponent.prototype, "liked", {
        get: function () { return (this.post.likedBy || []).indexOf(this.auth.uid) > -1; },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PostCardComponent.prototype, "likes", {
        get: function () { return (this.post.likedBy || []).length; },
        enumerable: true,
        configurable: true
    });
    PostCardComponent.prototype.like = function () {
        var _this = this;
        this.data.toggleLike(this.post).catch(function (e) { return _this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e), 'error'); });
    };
    PostCardComponent.prototype.comments = function () { this.modalCtrl.create(__WEBPACK_IMPORTED_MODULE_5__pages_comments_comments__["a" /* CommentsPage */], { post: this.post }).present(); };
    PostCardComponent.prototype.remove = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.ui.confirm('Delete post', 'This post will be removed permanently.', 'Delete', true)];
                    case 1:
                        if (_a.sent()) {
                            this.data.deletePost(this.post.id).catch(function (e) { return _this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e), 'error'); });
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", Object)
    ], PostCardComponent.prototype, "post", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["O" /* Output */])(),
        __metadata("design:type", Object)
    ], PostCardComponent.prototype, "openGame", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["O" /* Output */])(),
        __metadata("design:type", Object)
    ], PostCardComponent.prototype, "openAuthor", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["O" /* Output */])(),
        __metadata("design:type", Object)
    ], PostCardComponent.prototype, "openCommunity", void 0);
    PostCardComponent = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'post-card',
            template: "\n  <div class=\"post-card\">\n    <div class=\"pc-head\">\n      <pa-avatar [name]=\"post.authorName\" [photo]=\"post.authorPhoto\" [size]=\"40\" (click)=\"openAuthor.emit(post)\"></pa-avatar>\n      <div class=\"pc-who\">\n        <div class=\"pc-name\">{{ post.authorName }}</div>\n        <div class=\"pc-sub\">@{{ post.authorHandle }} \u00B7 {{ ago }}<span *ngIf=\"post.communityName\"> \u00B7 <b class=\"pc-comm\" (click)=\"openCommunity.emit(post)\">{{ post.communityName }}</b></span></div>\n      </div>\n      <button ion-button clear icon-only small color=\"medium\" *ngIf=\"post.authorId === uid\" (click)=\"remove()\">\n        <ion-icon name=\"trash\"></ion-icon></button>\n    </div>\n    <p class=\"pc-text\" *ngIf=\"post.text\">{{ post.text }}</p>\n    <img class=\"pc-photo\" *ngIf=\"post.photoURL\" [src]=\"post.photoURL\">\n    <div class=\"pc-game\" *ngIf=\"post.gameId\" (click)=\"openGame.emit(post.gameId)\" tappable>\n      <div class=\"pcg-info\"><b>{{ post.gameTitle }}</b><span>{{ post.gameInfo }}</span></div>\n      <span class=\"pcg-btn\">View</span>\n    </div>\n    <div class=\"pc-actions\">\n      <button class=\"pc-act\" [class.liked]=\"liked\" (click)=\"like()\">\n        <ion-icon [name]=\"liked ? 'heart' : 'heart-outline'\"></ion-icon> {{ likes }}</button>\n      <button class=\"pc-act\" (click)=\"comments()\"><ion-icon name=\"chatbubbles\"></ion-icon> {{ post.commentsCount || 0 }}</button>\n    </div>\n  </div>"
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */], __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["h" /* ModalController */]])
    ], PostCardComponent);
    return PostCardComponent;
}());

/** Profile header card + stats (used by the Profile tab and other players' profiles). */
var ProfileCardComponent = /** @class */ (function () {
    function ProfileCardComponent() {
        /** Every game this player joined; attendance is worked out from them. */
        this.games = [];
        this.editable = false;
        this.avatarTap = new __WEBPACK_IMPORTED_MODULE_0__angular_core__["v" /* EventEmitter */]();
        this.followersTap = new __WEBPACK_IMPORTED_MODULE_0__angular_core__["v" /* EventEmitter */]();
        this.followingTap = new __WEBPACK_IMPORTED_MODULE_0__angular_core__["v" /* EventEmitter */]();
    }
    Object.defineProperty(ProfileCardComponent.prototype, "rating", {
        get: function () { return Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["c" /* averageRating */])(this.user); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(ProfileCardComponent.prototype, "attendance", {
        get: function () { return Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["b" /* attendanceStats */])(this.games, this.user.uid); },
        enumerable: true,
        configurable: true
    });
    ProfileCardComponent.prototype.emoji = function (s) { return Object(__WEBPACK_IMPORTED_MODULE_6__providers_utils__["t" /* sportInfo */])(s).emoji; };
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", Object)
    ], ProfileCardComponent.prototype, "user", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", Array)
    ], ProfileCardComponent.prototype, "games", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", Boolean)
    ], ProfileCardComponent.prototype, "editable", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["O" /* Output */])(),
        __metadata("design:type", Object)
    ], ProfileCardComponent.prototype, "avatarTap", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["O" /* Output */])(),
        __metadata("design:type", Object)
    ], ProfileCardComponent.prototype, "followersTap", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["O" /* Output */])(),
        __metadata("design:type", Object)
    ], ProfileCardComponent.prototype, "followingTap", void 0);
    ProfileCardComponent = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'profile-card',
            template: "\n  <div class=\"profile-card\" *ngIf=\"user\">\n    <div class=\"pf-top\">\n      <div class=\"pf-avatar\" (click)=\"avatarTap.emit()\">\n        <pa-avatar [name]=\"user.name\" [photo]=\"user.photoURL\" [size]=\"84\"></pa-avatar>\n        <span class=\"pf-cam\" *ngIf=\"editable\"><ion-icon name=\"camera\"></ion-icon></span>\n      </div>\n      <div class=\"pf-id\">\n        <h2>{{ user.name }}</h2>\n        <div class=\"pf-handle\">@{{ user.handle }}</div>\n        <div class=\"pf-area\"><ion-icon name=\"pin\"></ion-icon> {{ user.area }}, Bahrain</div>\n        <span class=\"pf-level\">{{ user.level }}</span>\n      </div>\n    </div>\n    <p class=\"pf-bio\" *ngIf=\"user.bio\">{{ user.bio }}</p>\n    <div class=\"pf-row\">\n      <div class=\"pf-follow\" (click)=\"followersTap.emit()\" tappable><b>{{ user.followersCount || 0 }}</b><span>Followers</span></div>\n      <div class=\"pf-follow\" (click)=\"followingTap.emit()\" tappable><b>{{ (user.followingIds || []).length }}</b><span>Following</span></div>\n      <div class=\"pf-actions\"><ng-content></ng-content></div>\n    </div>\n    <div class=\"stat-row\">\n      <div class=\"stat\"><ion-icon name=\"trophy\"></ion-icon><b>{{ (games || []).length }}</b><span>Games</span></div>\n      <div class=\"stat\"><ion-icon name=\"star\"></ion-icon><b>{{ rating === null ? '\u2014' : rating.toFixed(1) }}</b><span>Rating</span></div>\n      <div class=\"stat\"><ion-icon name=\"checkmark-circle\"></ion-icon><b>{{ attendance.percent === null ? '\u2014' : attendance.percent + '%' }}</b><span>Reliable</span></div>\n    </div>\n  </div>\n  <div class=\"rating-card\" *ngIf=\"user\">\n    <div class=\"rc-score\" [class.none]=\"rating === null\">{{ rating === null ? '\u2014' : rating.toFixed(1) }}</div>\n    <div>\n      <b>Player rating</b>\n      <star-rating [value]=\"rating || 0\" [size]=\"20\"></star-rating>\n      <p *ngIf=\"user.ratingCount\">Average of {{ user.ratingCount }} rating{{ user.ratingCount > 1 ? 's' : '' }} from team mates.</p>\n      <p *ngIf=\"!user.ratingCount\">No ratings yet. Team mates can rate after a game.</p>\n    </div>\n  </div>\n  <div class=\"reliab-card\" *ngIf=\"user\">\n    <div class=\"ring-wrap\">\n      <svg viewBox=\"0 0 36 36\" class=\"ring\">\n        <circle cx=\"18\" cy=\"18\" r=\"15.9\" class=\"ring-bg\"></circle>\n        <circle cx=\"18\" cy=\"18\" r=\"15.9\" class=\"ring-fg\" *ngIf=\"attendance.percent\" [attr.stroke-dasharray]=\"attendance.percent + ' 100'\"></circle>\n      </svg>\n      <span>{{ attendance.percent === null ? '\u2014' : attendance.percent + '%' }}</span>\n    </div>\n    <div>\n      <b>Attendance reliability</b>\n      <p *ngIf=\"attendance.total\">Showed up to {{ attendance.attended }} of {{ attendance.total }} game{{ attendance.total > 1 ? 's' : '' }}.</p>\n      <p *ngIf=\"!attendance.total\">No attendance recorded yet. Hosts mark it after each game.</p>\n    </div>\n  </div>\n  <div class=\"sec-head\"><h3>Favorite sports</h3></div>\n  <div class=\"chip-row wrap\">\n    <span class=\"pa-chip static\" *ngFor=\"let s of (user?.sports || [])\">{{ emoji(s) }} {{ s }}</span>\n  </div>"
        })
    ], ProfileCardComponent);
    return ProfileCardComponent;
}());

/** Skeleton / empty-state helper. */
var EmptyStateComponent = /** @class */ (function () {
    function EmptyStateComponent() {
        this.icon = 'information-circle';
    }
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", String)
    ], EmptyStateComponent.prototype, "icon", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", String)
    ], EmptyStateComponent.prototype, "title", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", String)
    ], EmptyStateComponent.prototype, "text", void 0);
    EmptyStateComponent = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'empty-state',
            template: "<div class=\"empty-state\"><ion-icon [name]=\"icon\"></ion-icon><h4>{{ title }}</h4><p>{{ text }}</p><ng-content></ng-content></div>"
        })
    ], EmptyStateComponent);
    return EmptyStateComponent;
}());

var priceText = __WEBPACK_IMPORTED_MODULE_6__providers_utils__["o" /* priceLabel */];
//# sourceMappingURL=components.js.map

/***/ }),

/***/ 62:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return CreateGamePage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2_moment__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2_moment___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_2_moment__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__models_models__ = __webpack_require__(35);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__game_details_game_details__ = __webpack_require__(23);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8_firebase_app__ = __webpack_require__(60);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8_firebase_app___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_8_firebase_app__);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};









var CreateGamePage = /** @class */ (function () {
    function CreateGamePage(nav, params, auth, data, ui) {
        var _this = this;
        this.nav = nav;
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.sports = __WEBPACK_IMPORTED_MODULE_6__models_models__["d" /* SPORTS */];
        this.levels = __WEBPACK_IMPORTED_MODULE_6__models_models__["b" /* LEVELS */];
        this.areas = __WEBPACK_IMPORTED_MODULE_6__models_models__["a" /* AREAS */];
        this.prices = __WEBPACK_IMPORTED_MODULE_6__models_models__["c" /* PRICES */];
        this.durations = [60, 90, 120];
        this.sport = 'Football';
        this.title = '';
        this.date = __WEBPACK_IMPORTED_MODULE_2_moment___default()().add(1, 'day').format('YYYY-MM-DD');
        this.time = '20:00';
        this.minDate = __WEBPACK_IMPORTED_MODULE_2_moment___default()().format('YYYY-MM-DD');
        this.maxDate = __WEBPACK_IMPORTED_MODULE_2_moment___default()().add(1, 'year').format('YYYY-MM-DD');
        this.venue = '';
        this.area = 'Manama';
        this.level = 'Intermediate';
        this.price = 3;
        this.duration = 90;
        this.maxPlayers = 10;
        this.description = '';
        this.communityId = '';
        this.venues = [];
        this.myCommunities = [];
        this.submitted = false;
        this.busy = false;
        this.subs = [];
        var me = this.auth.profile;
        if (me) {
            this.area = me.area;
            this.level = me.level;
            if (me.sports.length) {
                this.sport = me.sports[0];
            }
        }
        if (params.get('communityId')) {
            this.communityId = params.get('communityId');
        }
        this.subs.push(this.data.watchVenues().subscribe(function (v) { return _this.venues = v; }, function () { }));
        this.subs.push(this.data.watchCommunities().subscribe(function (c) {
            _this.myCommunities = c.filter(function (x) { return (x.memberIds || []).indexOf(_this.auth.uid) > -1; });
        }, function () { }));
        this.title = this.sport + ' game';
    }
    CreateGamePage.prototype.ngOnDestroy = function () { this.subs.forEach(function (s) { return s.unsubscribe(); }); };
    Object.defineProperty(CreateGamePage.prototype, "suggestedVenues", {
        get: function () {
            var _this = this;
            return this.venues.filter(function (v) { return v.sport === _this.sport; }).slice(0, 4);
        },
        enumerable: true,
        configurable: true
    });
    CreateGamePage.prototype.pickVenue = function (v) { this.venue = v.name; this.area = v.area; };
    CreateGamePage.prototype.pickSport = function (s) {
        if (!this.title || this.title === this.sport + ' game') {
            this.title = s + ' game';
        }
        this.sport = s;
    };
    CreateGamePage.prototype.step = function (d) { this.maxPlayers = Math.max(2, Math.min(40, this.maxPlayers + d)); };
    Object.defineProperty(CreateGamePage.prototype, "startDate", {
        get: function () { return __WEBPACK_IMPORTED_MODULE_2_moment___default()(this.date + ' ' + this.time, 'YYYY-MM-DD HH:mm').toDate(); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(CreateGamePage.prototype, "invalid", {
        get: function () {
            return !this.title.trim() || !this.venue.trim() || !this.date || !this.time || this.startDate.getTime() < Date.now();
        },
        enumerable: true,
        configurable: true
    });
    CreateGamePage.prototype.publish = function () {
        return __awaiter(this, void 0, void 0, function () {
            var community, id, e_1;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.submitted = true;
                        if (this.invalid || this.busy) {
                            if (this.startDate.getTime() < Date.now()) {
                                this.ui.toast('Pick a date and time in the future.', 'error');
                            }
                            return [2 /*return*/];
                        }
                        this.busy = true;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 4, 5, 6]);
                        community = this.myCommunities.filter(function (c) { return c.id === _this.communityId; })[0];
                        return [4 /*yield*/, this.data.createGame({
                                sport: this.sport, title: this.title.trim(), startAt: __WEBPACK_IMPORTED_MODULE_8_firebase_app___default.a.firestore.Timestamp.fromDate(this.startDate),
                                durationMin: this.duration, area: this.area, venue: this.venue.trim(), level: this.level,
                                price: this.price, maxPlayers: this.maxPlayers, description: this.description.trim(),
                                communityId: community ? community.id : '', communityName: community ? community.name : ''
                            })];
                    case 2:
                        id = _a.sent();
                        this.ui.toast('Game published 🎉', 'success');
                        // replace this page with the new game
                        return [4 /*yield*/, this.nav.push(__WEBPACK_IMPORTED_MODULE_7__game_details_game_details__["a" /* GameDetailsPage */], { id: id })];
                    case 3:
                        // replace this page with the new game
                        _a.sent();
                        this.nav.remove(this.nav.length() - 2, 1);
                        return [3 /*break*/, 6];
                    case 4:
                        e_1 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_3__providers_auth__["a" /* AuthProvider */].message(e_1), 'error');
                        return [3 /*break*/, 6];
                    case 5:
                        this.busy = false;
                        return [7 /*endfinally*/];
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    CreateGamePage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-create-game',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/create-game/create-game.html"*/'<ion-header no-border class="tab-header">\n  <ion-navbar transparent>\n    <ion-title></ion-title>\n  </ion-navbar>\n</ion-header>\n\n<ion-content class="form-page" padding-horizontal>\n  <div class="form-title"><small>New game</small><h1>Host a game</h1></div>\n\n  <label class="pa-label">SPORT</label>\n  <div class="sport-grid">\n    <button class="sport-tile" *ngFor="let s of sports" [class.active]="sport === s.key" (click)="pickSport(s.key)">\n      <span>{{ s.emoji }}</span>{{ s.key }}</button>\n  </div>\n\n  <label class="pa-label">TITLE</label>\n  <div class="pa-field" [class.invalid]="submitted && !title.trim()">\n    <ion-input type="text" [(ngModel)]="title" placeholder="Friday Night Football" maxlength="60"></ion-input>\n  </div>\n\n  <label class="pa-label">WHEN</label>\n  <div class="two-col">\n    <div class="pa-field"><ion-icon name="calendar"></ion-icon>\n      <ion-datetime [(ngModel)]="date" displayFormat="DD/MM/YYYY" pickerFormat="DD MMM YYYY" [min]="minDate" [max]="maxDate"></ion-datetime></div>\n    <div class="pa-field"><ion-icon name="time"></ion-icon>\n      <ion-datetime [(ngModel)]="time" displayFormat="hh:mm A" pickerFormat="hh mm A" minuteValues="0,15,30,45"></ion-datetime></div>\n  </div>\n\n  <label class="pa-label">LOCATION</label>\n  <div class="pa-field" [class.invalid]="submitted && !venue.trim()">\n    <ion-icon name="pin"></ion-icon>\n    <ion-input type="text" [(ngModel)]="venue" placeholder="Venue name (e.g. Bahrain Sports City Turf)"></ion-input>\n  </div>\n  <div class="chip-row scroll" *ngIf="suggestedVenues.length">\n    <button class="pa-chip small" *ngFor="let v of suggestedVenues" (click)="pickVenue(v)">{{ v.name }}</button>\n  </div>\n  <div class="chip-row scroll">\n    <button class="pa-chip" *ngFor="let a of areas" [class.active]="area === a.name" (click)="area = a.name">{{ a.name }}</button>\n  </div>\n\n  <label class="pa-label">SKILL LEVEL</label>\n  <div class="chip-row">\n    <button class="pa-chip" *ngFor="let l of levels" [class.active]="level === l" (click)="level = l">{{ l }}</button>\n  </div>\n\n  <label class="pa-label">DURATION</label>\n  <div class="chip-row">\n    <button class="pa-chip" *ngFor="let d of durations" [class.active]="duration === d" (click)="duration = d">{{ d }} min</button>\n  </div>\n\n  <label class="pa-label">PRICE PER PLAYER (BD)</label>\n  <div class="chip-row scroll">\n    <button class="pa-chip" *ngFor="let p of prices" [class.active]="price === p" (click)="price = p">{{ p === 0 ? \'Free\' : \'BD \' + p }}</button>\n  </div>\n\n  <label class="pa-label">PLAYERS NEEDED</label>\n  <div class="stepper">\n    <button (click)="step(-1)"><ion-icon name="remove"></ion-icon></button>\n    <b>{{ maxPlayers }}</b>\n    <button (click)="step(1)"><ion-icon name="add"></ion-icon></button>\n  </div>\n\n  <ng-container *ngIf="myCommunities.length">\n    <label class="pa-label">COMMUNITY (OPTIONAL)</label>\n    <div class="pa-field">\n      <ion-icon name="people"></ion-icon>\n      <ion-select [(ngModel)]="communityId" interface="action-sheet" cancelText="Cancel">\n        <ion-option value="">None</ion-option>\n        <ion-option *ngFor="let c of myCommunities" [value]="c.id">{{ c.name }}</ion-option>\n      </ion-select>\n    </div>\n  </ng-container>\n\n  <label class="pa-label">DETAILS (OPTIONAL)</label>\n  <div class="pa-field area">\n    <ion-textarea [(ngModel)]="description" rows="3" placeholder="Bring shin pads, bibs provided…" maxlength="300"></ion-textarea>\n  </div>\n\n  <button ion-button block round class="btn-primary mt" (click)="publish()" [disabled]="busy">\n    <ion-spinner name="crescent" *ngIf="busy"></ion-spinner>\n    <span *ngIf="!busy">Publish game</span>\n  </button>\n  <div class="nav-clearance"></div>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/create-game/create-game.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["k" /* NavParams */], __WEBPACK_IMPORTED_MODULE_3__providers_auth__["a" /* AuthProvider */],
            __WEBPACK_IMPORTED_MODULE_4__providers_data__["a" /* DataProvider */], __WEBPACK_IMPORTED_MODULE_5__providers_ui__["a" /* UiProvider */]])
    ], CreateGamePage);
    return CreateGamePage;
}());

//# sourceMappingURL=create-game.js.map

/***/ }),

/***/ 63:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return CreatePostPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_auth__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_data__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_ui__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__providers_utils__ = __webpack_require__(15);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};






var CreatePostPage = /** @class */ (function () {
    function CreatePostPage(nav, params, auth, data, ui) {
        var _this = this;
        this.nav = nav;
        this.auth = auth;
        this.data = data;
        this.ui = ui;
        this.mode = 'photo';
        this.text = '';
        this.file = null;
        this.preview = '';
        this.myGames = [];
        this.myCommunities = [];
        this.gameId = '';
        this.communityId = '';
        this.busy = false;
        this.subs = [];
        if (params.get('communityId')) {
            this.communityId = params.get('communityId');
        }
        this.subs.push(this.data.watchMyGames(this.auth.uid).subscribe(function (g) { return _this.myGames = g; }, function () { }));
        this.subs.push(this.data.watchCommunities().subscribe(function (c) {
            _this.myCommunities = c.filter(function (x) { return (x.memberIds || []).indexOf(_this.auth.uid) > -1; });
        }, function () { }));
    }
    CreatePostPage.prototype.ngOnDestroy = function () { this.subs.forEach(function (s) { return s.unsubscribe(); }); };
    CreatePostPage.prototype.label = function (g) { return g.title + ' · ' + Object(__WEBPACK_IMPORTED_MODULE_5__providers_utils__["k" /* gameWhen */])(g.startAt); };
    CreatePostPage.prototype.pick = function (ev) {
        var _this = this;
        var f = ev.target.files && ev.target.files[0];
        if (!f) {
            return;
        }
        if (!/^image\//.test(f.type)) {
            this.ui.toast('Please choose an image.', 'error');
            return;
        }
        this.file = f;
        var r = new FileReader();
        r.onload = function () { return _this.preview = r.result; };
        r.readAsDataURL(f);
    };
    CreatePostPage.prototype.removePhoto = function () { this.file = null; this.preview = ''; };
    Object.defineProperty(CreatePostPage.prototype, "canPost", {
        get: function () {
            return !!this.text.trim() || !!this.file || (this.mode === 'game' && !!this.gameId);
        },
        enumerable: true,
        configurable: true
    });
    CreatePostPage.prototype.post = function () {
        return __awaiter(this, void 0, void 0, function () {
            var game, community, e_1;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!this.canPost || this.busy) {
                            return [2 /*return*/];
                        }
                        this.busy = true;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, 4, 5]);
                        game = this.mode === 'game' ? this.myGames.filter(function (g) { return g.id === _this.gameId; })[0] : undefined;
                        community = this.myCommunities.filter(function (c) { return c.id === _this.communityId; })[0];
                        return [4 /*yield*/, this.data.createPost({
                                text: this.text.trim(), photo: this.mode === 'photo' ? this.file : undefined, game: game, community: community
                            })];
                    case 2:
                        _a.sent();
                        this.ui.toast('Posted!', 'success');
                        this.nav.pop();
                        return [3 /*break*/, 5];
                    case 3:
                        e_1 = _a.sent();
                        this.ui.toast(__WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */].message(e_1), 'error');
                        return [3 /*break*/, 5];
                    case 4:
                        this.busy = false;
                        return [7 /*endfinally*/];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    CreatePostPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({ selector: 'page-create-post',template:/*ion-inline-start:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/create-post/create-post.html"*/'<ion-header no-border class="tab-header">\n  <ion-navbar transparent>\n    <ion-title>New post</ion-title>\n    <ion-buttons end>\n      <button ion-button class="btn-small" round small [disabled]="!canPost || busy" (click)="post()">Post</button>\n    </ion-buttons>\n  </ion-navbar>\n</ion-header>\n\n<ion-content class="form-page" padding-horizontal>\n  <ion-segment [(ngModel)]="mode" class="pa-segment">\n    <ion-segment-button value="photo"><ion-icon name="image"></ion-icon> Photo</ion-segment-button>\n    <ion-segment-button value="game"><ion-icon name="football"></ion-icon> Share a game</ion-segment-button>\n  </ion-segment>\n\n  <div class="pa-field area mt">\n    <ion-textarea [(ngModel)]="text" rows="5" maxlength="500" placeholder="Share a game moment…"></ion-textarea>\n  </div>\n  <div class="char-count">{{ text.length }}/500</div>\n\n  <div *ngIf="mode === \'photo\'">\n    <input #file type="file" accept="image/*" hidden (change)="pick($event)">\n    <div class="photo-drop" *ngIf="!preview" (click)="file.click()" tappable>\n      <ion-icon name="camera"></ion-icon><span>Add a photo</span>\n    </div>\n    <div class="photo-preview" *ngIf="preview">\n      <img [src]="preview">\n      <button class="round-btn" (click)="removePhoto()"><ion-icon name="close"></ion-icon></button>\n    </div>\n  </div>\n\n  <div *ngIf="mode === \'game\'">\n    <label class="pa-label">CHOOSE A GAME</label>\n    <div class="pa-field">\n      <ion-icon name="calendar"></ion-icon>\n      <ion-select [(ngModel)]="gameId" interface="action-sheet" cancelText="Cancel" placeholder="Pick one of your games">\n        <ion-option *ngFor="let g of myGames" [value]="g.id">{{ label(g) }}</ion-option>\n      </ion-select>\n    </div>\n    <p class="hint" *ngIf="!myGames.length">You haven\'t joined or hosted a game yet.</p>\n  </div>\n\n  <label class="pa-label">POST TO</label>\n  <div class="pa-field">\n    <ion-icon name="people"></ion-icon>\n    <ion-select [(ngModel)]="communityId" interface="action-sheet" cancelText="Cancel">\n      <ion-option value="">My followers</ion-option>\n      <ion-option *ngFor="let c of myCommunities" [value]="c.id">{{ c.name }}</ion-option>\n    </ion-select>\n  </div>\n\n  <button ion-button block round class="btn-primary mt" [disabled]="!canPost || busy" (click)="post()">\n    <ion-spinner name="crescent" *ngIf="busy"></ion-spinner><span *ngIf="!busy">Post</span>\n  </button>\n</ion-content>\n'/*ion-inline-end:"/Volumes/Macintosh HD/Users/aliabdulaal/Documents/my-files/i3bdulaal/customers/coding/playat/src/pages/create-post/create-post.html"*/ }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["k" /* NavParams */], __WEBPACK_IMPORTED_MODULE_2__providers_auth__["a" /* AuthProvider */],
            __WEBPACK_IMPORTED_MODULE_3__providers_data__["a" /* DataProvider */], __WEBPACK_IMPORTED_MODULE_4__providers_ui__["a" /* UiProvider */]])
    ], CreatePostPage);
    return CreatePostPage;
}());

//# sourceMappingURL=create-post.js.map

/***/ }),

/***/ 8:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return AuthProvider; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_rxjs_BehaviorSubject__ = __webpack_require__(439);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_rxjs_BehaviorSubject___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_1_rxjs_BehaviorSubject__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2_rxjs_add_operator_filter__ = __webpack_require__(440);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2_rxjs_add_operator_filter___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_2_rxjs_add_operator_filter__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3_rxjs_add_operator_first__ = __webpack_require__(443);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3_rxjs_add_operator_first___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_3_rxjs_add_operator_first__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_rxjs_add_operator_map__ = __webpack_require__(447);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_rxjs_add_operator_map___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_rxjs_add_operator_map__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_firebase_app__ = __webpack_require__(60);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_firebase_app___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_firebase_app__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_firebase_auth__ = __webpack_require__(448);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7_firebase_firestore__ = __webpack_require__(115);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8_firebase_storage__ = __webpack_require__(219);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__app_firebase_config__ = __webpack_require__(220);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_10__handles__ = __webpack_require__(116);
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};











var AuthProvider = /** @class */ (function () {
    function AuthProvider() {
        var _this = this;
        /** Emits the firebase user once the initial auth state is known (null = signed out). */
        this.user$ = new __WEBPACK_IMPORTED_MODULE_1_rxjs_BehaviorSubject__["BehaviorSubject"](undefined);
        this.profile = null;
        this.profile$ = new __WEBPACK_IMPORTED_MODULE_1_rxjs_BehaviorSubject__["BehaviorSubject"](null);
        this.reservedFor = '';
        this.registering = false;
        if (!__WEBPACK_IMPORTED_MODULE_5_firebase_app___default.a.apps.length) {
            // Dev only: open http://localhost:8100/?emu=1 to talk to the local Firebase emulators
            // (firebase emulators:start --only auth,firestore --project demo-playat).
            // Never used unless the query param is present.
            var emu = typeof location !== 'undefined' && /[?&]emu=1/.test(location.search);
            __WEBPACK_IMPORTED_MODULE_5_firebase_app___default.a.initializeApp(emu ? __assign({}, __WEBPACK_IMPORTED_MODULE_9__app_firebase_config__["b" /* FIREBASE_CONFIG */], { projectId: 'demo-playat', apiKey: 'demo-key' }) : __WEBPACK_IMPORTED_MODULE_9__app_firebase_config__["b" /* FIREBASE_CONFIG */]);
            if (emu) {
                __WEBPACK_IMPORTED_MODULE_5_firebase_app___default.a.auth().useEmulator('http://localhost:9099');
                __WEBPACK_IMPORTED_MODULE_5_firebase_app___default.a.firestore().settings({ host: 'localhost:8080', ssl: false });
            }
        }
        __WEBPACK_IMPORTED_MODULE_5_firebase_app___default.a.auth().setPersistence(__WEBPACK_IMPORTED_MODULE_5_firebase_app___default.a.auth.Auth.Persistence.LOCAL).catch(function () { });
        __WEBPACK_IMPORTED_MODULE_5_firebase_app___default.a.auth().onAuthStateChanged(function (user) {
            if (_this.unsubProfile) {
                _this.unsubProfile();
                _this.unsubProfile = null;
            }
            if (user) {
                _this.unsubProfile = __WEBPACK_IMPORTED_MODULE_5_firebase_app___default.a.firestore().collection('users').doc(user.uid)
                    .onSnapshot(function (snap) {
                    if (!snap.exists) {
                        if (_this.registering) {
                            return;
                        }
                        // account without a profile document (e.g. created in the console): create a default one
                        var name_1 = user.displayName || (user.email || 'Player').split('@')[0];
                        Object(__WEBPACK_IMPORTED_MODULE_10__handles__["b" /* createProfile */])(user.uid, {
                            uid: user.uid, name: name_1,
                            email: user.email || '', bio: '', area: 'Manama', level: 'Intermediate', sports: ['Football'],
                            photoURL: user.photoURL || '', followingIds: [], followersCount: 0, createdAt: __WEBPACK_IMPORTED_MODULE_5_firebase_app___default.a.firestore.FieldValue.serverTimestamp()
                        }).catch(function () { });
                        return;
                    }
                    _this.profile = __assign({ uid: snap.id }, snap.data());
                    _this.profile$.next(_this.profile);
                    if (_this.reservedFor !== snap.id && !_this.registering) {
                        _this.reservedFor = snap.id;
                        Object(__WEBPACK_IMPORTED_MODULE_10__handles__["d" /* reserveExistingHandle */])(snap.id, _this.profile.handle).catch(function () { });
                    }
                }, function () { });
            }
            else {
                _this.profile = null;
                _this.profile$.next(null);
            }
            _this.user$.next(user);
        });
    }
    Object.defineProperty(AuthProvider.prototype, "uid", {
        get: function () { var u = __WEBPACK_IMPORTED_MODULE_5_firebase_app___default.a.auth().currentUser; return u ? u.uid : ''; },
        enumerable: true,
        configurable: true
    });
    /** Resolves with the signed in user (or null) once Firebase finished restoring the session. */
    AuthProvider.prototype.whenReady = function () {
        var _this = this;
        return new Promise(function (resolve) {
            var sub = _this.user$.filter(function (u) { return u !== undefined; }).first().subscribe(function (u) { resolve(u); sub.unsubscribe(); });
        });
    };
    AuthProvider.prototype.login = function (email, password) {
        return __WEBPACK_IMPORTED_MODULE_5_firebase_app___default.a.auth().signInWithEmailAndPassword(email.trim(), password);
    };
    AuthProvider.prototype.register = function (data) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.registering = true;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, , 3, 4]);
                        return [4 /*yield*/, this.doRegister(data)];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3:
                        this.registering = false;
                        return [7 /*endfinally*/];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    AuthProvider.prototype.doRegister = function (data) {
        return __awaiter(this, void 0, void 0, function () {
            var cred, user, profile;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __WEBPACK_IMPORTED_MODULE_5_firebase_app___default.a.auth().createUserWithEmailAndPassword(data.email.trim(), data.password)];
                    case 1:
                        cred = _a.sent();
                        user = cred.user;
                        return [4 /*yield*/, user.updateProfile({ displayName: data.name })];
                    case 2:
                        _a.sent();
                        profile = {
                            uid: user.uid,
                            name: data.name.trim(),
                            handle: '',
                            email: user.email,
                            bio: '',
                            area: data.area,
                            level: data.level,
                            sports: data.sports,
                            photoURL: '',
                            followingIds: [],
                            followersCount: 0,
                            createdAt: __WEBPACK_IMPORTED_MODULE_5_firebase_app___default.a.firestore.FieldValue.serverTimestamp()
                        };
                        return [4 /*yield*/, Object(__WEBPACK_IMPORTED_MODULE_10__handles__["b" /* createProfile */])(user.uid, profile)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, user];
                }
            });
        });
    };
    AuthProvider.prototype.resetPassword = function (email) {
        return __WEBPACK_IMPORTED_MODULE_5_firebase_app___default.a.auth().sendPasswordResetEmail(email.trim());
    };
    AuthProvider.prototype.logout = function () { return __WEBPACK_IMPORTED_MODULE_5_firebase_app___default.a.auth().signOut(); };
    /** Re-authenticate with the current password and set a new one. */
    AuthProvider.prototype.changePassword = function (current, next) {
        return __awaiter(this, void 0, void 0, function () {
            var user, cred;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        user = __WEBPACK_IMPORTED_MODULE_5_firebase_app___default.a.auth().currentUser;
                        cred = __WEBPACK_IMPORTED_MODULE_5_firebase_app___default.a.auth.EmailAuthProvider.credential(user.email, current);
                        return [4 /*yield*/, user.reauthenticateWithCredential(cred)];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, user.updatePassword(next)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    /** Human readable message for Firebase auth/firestore error codes. */
    AuthProvider.message = function (err) {
        var code = (err && err.code) || '';
        var map = {
            'auth/invalid-email': 'That email address is not valid.',
            'auth/user-disabled': 'This account has been disabled.',
            'auth/user-not-found': 'No account found with this email.',
            'auth/wrong-password': 'Incorrect password. Please try again.',
            'auth/invalid-credential': 'Email or password is incorrect.',
            'auth/email-already-in-use': 'An account with this email already exists.',
            'auth/weak-password': 'Password is too weak (min 6 characters).',
            'auth/too-many-requests': 'Too many attempts. Try again in a few minutes.',
            'auth/network-request-failed': 'Network error. Check your connection.',
            'auth/requires-recent-login': 'Please log in again and retry.',
            'auth/api-key-not-valid.-please-pass-a-valid-api-key.': 'Firebase is not configured. Set your keys in src/app/firebase.config.ts.',
            'auth/invalid-api-key': 'Firebase is not configured. Set your keys in src/app/firebase.config.ts.',
            'permission-denied': 'You do not have permission to do that.',
            'unavailable': 'Service unavailable. Check your connection.'
        };
        return map[code] || (err && err.message) || 'Something went wrong. Please try again.';
    };
    AuthProvider = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["A" /* Injectable */])(),
        __metadata("design:paramtypes", [])
    ], AuthProvider);
    return AuthProvider;
}());

//# sourceMappingURL=auth.js.map

/***/ }),

/***/ 9:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return UiProvider; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(7);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};


var UiProvider = /** @class */ (function () {
    function UiProvider(toastCtrl, loadingCtrl, alertCtrl) {
        this.toastCtrl = toastCtrl;
        this.loadingCtrl = loadingCtrl;
        this.alertCtrl = alertCtrl;
        /** Sport chosen on the home screen, consumed by the Discover tab. */
        this.pendingSport = null;
        /** Game from a shared link (?game=ID), opened once the player is signed in. */
        this.pendingGame = (/[?&]game=([A-Za-z0-9_-]+)/.exec(location.search) || [])[1] || '';
    }
    /** Returns the shared game id once, and removes it from the address bar. */
    UiProvider.prototype.takePendingGame = function () {
        var id = this.pendingGame;
        this.pendingGame = '';
        if (id) {
            var query = location.search.replace(/([?&])game=[^&]*&?/, '$1').replace(/[?&]$/, '');
            history.replaceState(history.state, '', location.pathname + query + location.hash);
        }
        return id;
    };
    UiProvider.prototype.toast = function (message, kind) {
        if (kind === void 0) { kind = 'info'; }
        this.toastCtrl.create({
            message: message, duration: 2600, position: 'top', cssClass: 'toast-' + kind
        }).present();
    };
    UiProvider.prototype.showLoading = function (content) {
        if (content === void 0) { content = 'Please wait…'; }
        this.hideLoading();
        this.loader = this.loadingCtrl.create({ content: content, spinner: 'crescent' });
        this.loader.present();
    };
    UiProvider.prototype.hideLoading = function () {
        if (this.loader) {
            this.loader.dismiss().catch(function () { });
            this.loader = null;
        }
    };
    UiProvider.prototype.confirm = function (title, message, okText, destructive) {
        var _this = this;
        if (okText === void 0) { okText = 'Confirm'; }
        if (destructive === void 0) { destructive = false; }
        return new Promise(function (resolve) {
            _this.alertCtrl.create({
                title: title, message: message, cssClass: destructive ? 'alert-danger' : '',
                buttons: [
                    { text: 'Cancel', role: 'cancel', handler: function () { return resolve(false); } },
                    { text: okText, cssClass: destructive ? 'alert-btn-danger' : '', handler: function () { return resolve(true); } }
                ]
            }).present();
        });
    };
    UiProvider.prototype.alert = function (title, message) {
        this.alertCtrl.create({ title: title, message: message, buttons: ['OK'] }).present();
    };
    UiProvider = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["A" /* Injectable */])(),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["n" /* ToastController */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["g" /* LoadingController */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["b" /* AlertController */]])
    ], UiProvider);
    return UiProvider;
}());

//# sourceMappingURL=ui.js.map

/***/ })

},[365]);
//# sourceMappingURL=main.js.map