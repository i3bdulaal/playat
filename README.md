# PlayAT — Ionic 3 + Firebase

تطبيق "Find. Match. Play." لتنظيم مباريات (كرة قدم، بادل، سلة، طائرة) في البحرين.
مبني بـ **Ionic 3.9.9 / Angular 5** ومربوط بـ **Firebase** (Auth + Firestore + Storage).

## 1) إعداد Firebase
1. أنشئ مشروع في Firebase Console وأضف Web app.
2. انسخ الـ config إلى `src/app/firebase.config.ts`.
3. فعّل: **Authentication → Email/Password**، **Firestore Database**، **Storage**.
4. انشر القواعد:
   ```bash
   firebase deploy --only firestore:rules,storage
   ```
   (القواعد في `firestore.rules` و `storage.rules`).

## 2) التشغيل
```bash
npm install
npm start            # ionic-app-scripts serve  → http://localhost:8100
npm run build -- --prod   # AOT build
```
Node 14 مناسب لهذا المشروع (Ionic 3).

بعد أول تسجيل دخول: **Profile → ⚙️ Settings → Load demo data** لتحميل أماكن/مجتمعات/ألعاب/منشورات تجريبية.
(القواعد تسمح بالـ `seed_*` للـ demo فقط — احذف `isSeed` من `firestore.rules` في الإنتاج.)

## 3) الاختبار محلياً بدون Firebase حقيقي (Emulators)
يحتاج Node ≥ 20 للـ CLI و Java 11+:
```bash
firebase emulators:start --only auth,firestore --project demo-playat
```
ثم افتح `http://localhost:8100/?emu=1` (الباراميتر `?emu=1` يوجّه التطبيق للـ emulators فقط).

## الشاشات
| الشاشة | الوصف |
|---|---|
| Login / Register / Forgot password | Firebase Auth (إيميل + باسوورد، إعادة تعيين بالإيميل) |
| Home | تحية، بحث، رياضات، My Games، ألعاب مقترحة (ترتيب حسب الرياضة/المستوى/القرب)، فيد المتابَعين |
| Discover | Games / Players / Communities / Venues + فلاتر الرياضة والمستوى والمنطقة + بحث |
| Game details | الانضمام/المغادرة (Transaction)، اللاعبين، المشاركة، إلغاء اللعبة للمضيف |
| Create Game / Post / Community | زر **+** في الـ Tabs (ActionSheet) |
| Community | Feed (Following/Everyone) + مجتمعات موصى بها (نسبة تطابق محسوبة) |
| Community details | Posts / Games / Members، طلبات الانضمام للمجتمعات الخاصة (موافقة/رفض) |
| Attendance | المضيف يحدد بعد المباراة من حضر ومن غاب (للمباريات التي فيها لاعبان على الأقل) |
| Rate players | تقييم من 1 إلى 5 نجوم لمن لعبت معه في مباراة منتهية |
| Profile / Player profile | إحصائيات، متوسط التقييم، موثوقية الحضور، متابعة، تعديل البروفايل، صورة شخصية (Storage) |
| My Games | Upcoming / Hosting / Past |
| Notifications | إشعارات داخل التطبيق (انضمام، متابعة، إعجاب، تعليق، مجتمع) |
| Comments | تعليقات على المنشورات (modal) |
| Settings | تغيير كلمة المرور، تحميل بيانات تجريبية، تسجيل الخروج |

## هيكل Firestore
`ratings/{gameId_raterId_ratedId}` · `users/{uid}` (+ `notifications`) · `games/{id}` · `communities/{id}` · `posts/{id}` (+ `comments`) · `venues/{id}`

## ملاحظات
- **التقييم:** يفتح بعد انتهاء المباراة لمن شارك فيها (ومن لم يُحدَّد غائباً). التقييم خاص بصاحبه، والبروفايل يعرض المتوسط فقط (`ratingSum / ratingCount`).
- **موثوقية الحضور:** تُحسب من حقل `attendance` في المباريات. المباريات الملغاة تُحذف فلا تُحتسب، والمباراة المنتهية لا يمكن إلغاؤها.
- لم أرفع `google-services.json` / `GoogleService-Info.plist`: الـ Firebase JS SDK يعمل داخل الـ WebView ولا يحتاجها. (إشعارات Push تحتاج plugin FCM منفصل.)
- الإشعارات داخل التطبيق فقط (Firestore)، وليست Push.
- لبناء Android/iOS: `ionic cordova platform add android` ثم `ionic cordova build android`.
