// ==UserScript==
// @name         クマコマ
// @namespace    kumakoma
// @version      0.23.0
// @description  熊大の Moodle を見やすくする非公式ツール（時間割・提出物・カレンダー・日付順のコースページ）
// @author       shiro3
// @homepageURL  https://by-shiro3.github.io/kumakoma/
// @updateURL    https://by-shiro3.github.io/kumakoma/kumakoma.user.js
// @downloadURL  https://by-shiro3.github.io/kumakoma/kumakoma.user.js
// @match        https://md.kumamoto-u.ac.jp/*
// @run-at       document-start
// @inject-into  content
// @noframes
// @grant        GM.getValue
// @grant        GM.setValue
// ==/UserScript==

(() => {
  'use strict';
  if (window.__moodlePlus) return;
  window.__moodlePlus = true;

  const ROOT = location.origin;

  // ---------- 言語 ----------
  // Moodle を英語（日本語以外）で表示している人には、クマコマの文字も英語で出す。鍵は日本語の文そのもの。{0} には値が入る
  let en = false;
  const EN = {
    '期限切れ': 'Overdue',
    'あと{0}分': '{0} min left',
    'あと{0}時間': '{0}h left',
    'あと{0}日': '{0}d left',
    '{0}分後に公開': 'Opens in {0} min',
    '{0}時間後に公開': 'Opens in {0}h',
    '{0}日後に公開': 'Opens in {0}d',
    '受付終了': 'Closed',
    '（相互評価）': ' (peer assessment)',
    '今日 {0}': 'Today, {0}',
    '明日 {0}': 'Tomorrow, {0}',
    '一覧に戻す': 'Put back on the list',
    '一覧から消す（あとで戻せます）': 'Hide from the list (you can put it back)',
    '一覧から消す': 'Hide from the list',
    '{0} を{1}': '{0}: {1}',
    '戻す': 'Undo',
    'ほか{0}件': '{0} more',
    '近い締切なし': 'No upcoming deadlines',
    '期限切れ（{0}）': 'Overdue ({0})',
    '受付終了（{0}）': 'Closed ({0})',
    '先の予定（{0}）': 'Later ({0})',
    '提出済みなら、開くと消えます。× でも消せます': 'Already submitted? Open it once and it goes away. × also hides it.',
    '公開前（{0}）': 'Not open yet ({0})',
    '消したもの（{0}）': 'Hidden ({0})',
    '提出物（期限順）': 'Deadlines',
    '提出物': 'Deadlines',
    '最新の状態を読み込む': 'Load the latest',
    '更新': 'Refresh',
    '読み込み中…': 'Loading…',
    '予定': 'Event',
    'カレンダー　{0}〜{1}': 'Calendar {0} – {1}',
    '前の4週間': 'Previous 4 weeks',
    '今週': 'This week',
    '次の4週間': 'Next 4 weeks',
    '読み込めませんでした': 'Could not load',
    '予定なし': 'No events',
    '他{0}件': '{0} more',
    '色付き：提出できる　赤線：期限切れ　灰色：対応済み・不要': 'Coloured: to do / Red line: overdue / Grey: done or not needed',
    'コース': 'Course',
    '時間割をコピーしました。メモ帳などに貼って保管してください。': 'Timetable copied. Paste it into a notes app to keep it.',
    '下の文字を全部コピーして保管してください': 'Copy all of the text below and keep it',
    'コピーしておいたバックアップを貼り付けてください': 'Paste the backup you copied',
    '読み込めませんでした。コピーした文字をそのまま貼り付けてください。': 'Could not read it. Please paste the copied text exactly as it was.',
    '時間割 ': 'Timetable ',
    '学期': 'Term',
    '時間割 {0}': 'Timetable {0}',
    '完了': 'Done',
    '編集': 'Edit',
    '他の学期も選ぶ': 'Show other terms',
    '時間割をテキストとしてコピーします。メモ帳などに貼って保管できます': 'Copies the timetable as text so you can keep it in a notes app',
    'バックアップ': 'Back up',
    '復元': 'Restore',
    '{0}曜{1}限': '{0}, period {1}',
    '学期の印がないもの': 'No term shown',
    '曜日': 'Day',
    '{0}限': 'Period {0}',
    '授業を読み込めませんでした。ページを開き直してください': 'Could not load your courses. Please reopen the page.',
    '新しい学期です。{0}の時間割を登録してください。': 'A new term has started. Set up your timetable for {0}.',
    '一度登録すると、ここから授業を開けます。': 'Set it up once, then open your courses from here.',
    '時間割を登録する': 'Set up timetable',
    '時間割外（{0}）・その他（{1}）': 'Not in timetable ({0}) / Other ({1})',
    'その他（{0}）': 'Other ({0})',
    '期限切れ{0}': '{0} overdue',
    '{0}他{1}件': '{0}{1} more',
    'Homeで見る →': 'See on Home →',
    'コースカテゴリ': 'Course categories',
    '課題': 'Assignment',
    '小テスト': 'Quiz',
    'ファイル': 'File',
    'フォルダ': 'Folder',
    'リンク': 'Link',
    'ページ': 'Page',
    '掲示板': 'Forum',
    'アンケート': 'Survey',
    '投票': 'Choice',
    'レッスン': 'Lesson',
    '教材': 'Materials',
    'ワークショップ': 'Workshop',
    '用語集': 'Glossary',
    '外部ツール': 'External tool',
    '資料': 'Material',
    '動画など': 'Video, etc.',
    '説明': 'Description',
    'その他': 'Other',
    '昨日': 'Yesterday',
    '授業・課題・資料の名前': 'Course, assignment or file name',
    '検索': 'Search',
    '言葉を入力してください': 'Type something to search',
    '授業': 'Courses',
    '資料・課題': 'Materials',
    '見つかりません': 'Nothing found',
    '本文も探す': 'Search inside pages too',
    '検索中…': 'Searching…',
    '本文': 'Inside pages',
    '本文にもありません': 'Nothing found inside pages',
    '検索できませんでした': 'Search failed',
    '締切 {0}': 'Due {0}',
    '公開 {0}': 'Opens {0}',
    '締切': 'Deadlines',
    '公開': 'Opening',
    '教材の更新': 'Materials',
    '変更': 'Changed',
    '追加': 'Added',
    '提出・採点': 'Submission / grade',
    '提出しました': 'Submitted',
    '提出': 'Submissions',
    'すべて': 'All',
    '（{0}件）': ' ({0})',
    '通知の種類': 'Type of notification',
    '通知なし': 'No notifications',
    'すべて既読': 'Mark all as read',
    '過去の通知': 'Past notifications',
    '（名前なし）': '(no name)',
    '自分: ': 'You: ',
    'メッセージなし': 'No messages',
    'プロフィール': 'Profile',
    '成績一覧': 'Grades',
    '自分のファイル': 'My files',
    'ログアウト': 'Log out',
    '通知': 'Notifications',
    'メッセージ': 'Messages',
    '自分のメニュー': 'My menu',
    '（新着{0}件）': ' ({0} new)',
    '閉じる': 'Close',
    '読み込めません。開き直してください': 'Could not load. Please open it again.',
    '← 一覧': '← All messages',
    '設定': 'Preferences',
    '隠す': 'Hide',
    'ほかの項目': 'More',
    'クマコマ（Homeへ）': 'Kumakoma (go to Home)',
    '今日': 'Today',
    'Homeへ': 'Go to Home',
    'クマコマ {0}（非公式）': 'Kumakoma {0} (unofficial)',
    '更新を確認': 'Check for updates',
    '新しい版があります': 'A new version is out',
    '更新する': 'Update',
    'この版のお知らせを消す': 'Hide this notice',
    '元の{0}': 'Original: {0}',
    '元の画面': 'Original page',
    '元の画面を隠す': 'Hide original page',
    'マイコース': 'My courses',
    'ダッシュボード': 'Dashboard',
    '更新できませんでした。前回の内容です': 'Could not refresh. Showing what was loaded last time.',
    '出席': 'Present',
    '合格': 'Passed',
    '欠席': 'Absent',
    '不合格': 'Not passed',
    '成績': 'Grade',
    '採点済み': 'Graded',
    '点数のつく項目なし': 'Nothing with a score',
    '平均': 'Average',
    '合計': 'Total',
    '満点は非公開': 'Maximum score not shown',
    '評定': 'Grades',
    '{0}（{1}）': '{0} ({1})',
    '未採点': 'Not graded yet',
    '採点対象外': 'No score',
    '評定表': 'grade table',
    '休講': 'No class',
    '解答例': 'Answers',
    '課題・テスト': 'Assignments and quizzes',
    'お知らせ・その他': 'News and other',
    '最新': 'Latest',
    '第{0}回': 'No. {0}',
    '今後の授業（{0}）': 'Coming up ({0})',
    '資料なし': 'No materials',
    '今週・締切前だけ開く': 'Open only this week and what is due',
    '\n（タイトルに日付がないので、この回の課題の締切日を表示しています）': '\n(No date in the title, so this shows when its assignment is due)',
    'この回の課題の締切日': 'When the assignment for this class is due',
    '回へ移動': 'Jump to',
    '受付中の課題なし': 'Nothing open to submit',
    '✓ 未提出なし': '✓ Nothing to submit',
    '未提出・{0}': 'Not submitted, {0}',
    '日付順': 'By date',
    '先生の並び': 'Teacher\'s order',
    '{0} まで': 'Until {0}',
    '合計なし': 'No total',
    '点数なし（{0}）': 'No score yet ({0})',
    '返信 ': 'Replies ',
  };
  function T(s, ...v) {
    const key = typeof s === 'string' ? s : s.reduce((a, b, i) => `${a}{${i - 1}}${b}`);
    return ((en && EN[key]) || key).replace(/\{(\d)\}/g, (m, i) => (i in v ? v[i] : m));
  }
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthNo = (name) => MONTHS.findIndex((m) => name.toLowerCase().startsWith(m.toLowerCase())) + 1; // わからなければ 0
  const dowName = (i) => (en ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][i] : '日月火水木金土'[i]);
  // 英語では「1/5」が 5月1日 とも読めるので、月は名前で書く
  const mdOnly = (d) => (en ? `${MONTHS[d.getMonth()]} ${d.getDate()}` : `${d.getMonth() + 1}/${d.getDate()}`);
  const mdDow = (d) => (en ? `${mdOnly(d)} (${dowName(d.getDay())})` : `${mdOnly(d)}(${dowName(d.getDay())})`);

  const isPhone = () => matchMedia('(max-width:700px)').matches;
  // Home では、元の画面が一瞬見えてから切りかわるのを防ぐ（うまく動かないときも 2.5 秒で必ず元に戻す）
  const isHomePath = /^\/my\/(index\.php)?$/.test(location.pathname);
  const waitStyle = document.createElement('style');
  const showPage = () => waitStyle.remove();
  if (isHomePath) {
    waitStyle.textContent = '#page-header,#region-main{visibility:hidden}';
    (document.head || document.documentElement).append(waitStyle);
    setTimeout(showPage, 2500);
  }

  // ---------- 小物 ----------
  const LS = {
    get(k, d) { try { const v = localStorage.getItem('mp:' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) {
      try { localStorage.setItem('mp:' + k, JSON.stringify(v)); } catch { /* 保存できなくても動く */ }
      if (KEEP.includes(k)) {
        const t = Date.now(); // どの保存が一番新しいかを、あとで見分けるための時刻
        try { localStorage.setItem('mp:at:' + k, String(t)); } catch { /* なし */ }
        backupPut(k, { __mp: 1, t, v });
      }
    },
  };

  // 時間割などの設定は、Moodle 側の保存領域が消されても残るように
  // ① 拡張機能（Userscripts / Tampermonkey）の保存領域（サイトからは消せない）
  // ② IndexedDB　③ localStorage の3か所に同じものを書いておく
  const KEEP = ['timetable', 'ttTerms', 'ttNames', 'autoCollapse', 'courseView', 'hidden'];
  const hasGM = typeof GM !== 'undefined' && GM && typeof GM.setValue === 'function';
  function idb() {
    return new Promise((ok, ng) => {
      const r = indexedDB.open('moodle-plus', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => ok(r.result);
      r.onerror = () => ng(r.error);
    });
  }
  async function idbPut(k, v) {
    try {
      const db = await idb();
      db.transaction('kv', 'readwrite').objectStore('kv').put(v, k);
    } catch (e) { console.warn('[クマコマ] IndexedDB に保存できませんでした', e); }
  }
  // 読めたら { t, v }、保存がなければ null、読めなかったら（準備中など）undefined を返す
  const unwrap = (x) => (x == null ? null : x.__mp === 1 ? { t: x.t, v: x.v } : { t: 0, v: x });
  async function idbGet(k) {
    try {
      const db = await idb();
      return await new Promise((ok) => {
        const r = db.transaction('kv').objectStore('kv').get(k);
        r.onsuccess = () => ok(unwrap(r.result));
        r.onerror = () => ok(undefined);
      });
    } catch { return undefined; }
  }
  async function gmPut(k, v) {
    if (!hasGM) return;
    try { await GM.setValue('mp:' + k, JSON.stringify(v)); } catch (e) { console.warn('[クマコマ] 拡張機能に保存できませんでした', e); }
  }
  async function gmGet(k) {
    if (!hasGM) return null;
    try { const v = await GM.getValue('mp:' + k); return v == null ? null : unwrap(JSON.parse(v)); } catch { return undefined; }
  }
  function lsGet(k) {
    try {
      const v = localStorage.getItem('mp:' + k);
      return v === null ? null : { t: +localStorage.getItem('mp:at:' + k) || 0, v: JSON.parse(v) };
    } catch { return null; }
  }
  function backupPut(k, v) { idbPut(k, v); gmPut(k, v); }
  const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const within = (p, ms) => Promise.race([p, sleep(ms)]); // 返事がなければ undefined
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  // 3か所のうち一番新しいものにそろえる。読めなかった場所には、古い内容を書かないように何もしない
  async function restoreKey(k) {
    const [g, i] = await Promise.all([within(gmGet(k), 1500), within(idbGet(k), 1500)]);
    const l = lsGet(k); // 待っている間に本人が編集していることもあるので、最後に読む
    let best = null;
    for (const c of [g, i, l]) if (c && (!best || c.t > best.t)) best = c;
    const failed = g === undefined || i === undefined;
    if (!best) return { found: false, failed, changed: false };
    const changed = !l || !same(l.v, best.v);
    try {
      if (changed) localStorage.setItem('mp:' + k, JSON.stringify(best.v));
      localStorage.setItem('mp:at:' + k, String(best.t));
    } catch { /* なし */ }
    const pack = { __mp: 1, t: best.t, v: best.v };
    if (g === null || (g && !same(g, best))) gmPut(k, pack);
    if (i === null || (i && !same(i, best))) idbPut(k, pack);
    return { found: true, failed, changed };
  }
  // iPhone では開いた直後に拡張機能の保存がまだ読めないことがあるので、読めるまで何度か試す
  let settled = false;
  async function restoreSettings() {
    const tell = () => document.dispatchEvent(new CustomEvent('mp-restored'));
    for (const wait of [0, 300, 900, 2500]) {
      if (wait) await sleep(wait);
      const rs = await Promise.all(KEEP.map(restoreKey));
      const found = rs[KEEP.indexOf('timetable')].found || rs[KEEP.indexOf('ttTerms')].found;
      const failed = rs.some((r) => r.failed);
      if (!failed) moveOldTT();
      const first = found && !settled; // 今の学期の分がまだ空のときも、「読み込み中」から進めるために知らせる
      if (found) settled = true;
      if (first || rs.some((r) => r.changed)) tell();
      if (!failed && (found || wait >= 900)) break;
    }
    if (!settled) { settled = true; tell(); }
  }

  const el = (tag, attrs = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === false || v == null) continue;
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) e.append(kid.nodeType ? kid : document.createTextNode(kid));
    return e;
  };

  let sesskeyMemo = '';
  const sesskey = () => (sesskeyMemo = sesskeyMemo
    || (window.M && M.cfg && M.cfg.sesskey)
    || (document.documentElement.innerHTML.match(/"sesskey"\s*:\s*"([^"]+)"/) || [])[1]
    || (document.querySelector('input[name="sesskey"]') || {}).value || '');

  const isLoggedIn = () => !!document.querySelector('#user-menu-toggle, .usermenu .userbutton');

  async function api(method, args) {
    const res = await fetch(`${ROOT}/lib/ajax/service.php?sesskey=${sesskey()}&info=${method}`, {
      method: 'POST',
      credentials: 'include', // 送り先は今開いている Moodle だけ。Firefox の拡張機能の中からでもログイン状態が伝わるように
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify([{ index: 0, methodname: method, args }]),
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const json = await res.json();
    if (!json || !json[0] || json[0].error) throw new Error((json[0] && json[0].exception && json[0].exception.message) || 'API error');
    return json[0].data;
  }

  // 同じブラウザで別の人がログインしたら、覚えていた締切などを消す（時間割などの設定は残す）
  function forgetOthers() {
    const id = userId();
    if (!id) return;
    const before = LS.get('uid', 0);
    if (before && before !== id) {
      try { for (const k of Object.keys(localStorage)) if (k.startsWith('mp:cache:')) localStorage.removeItem(k); } catch { /* なし */ }
    }
    if (before !== id) LS.set('uid', id);
  }

  // 前に取った内容（古くてもよい）。まず出しておいて、あとから新しいものに替える
  const peek = (key) => LS.get('cache:' + key, null);
  const running = new Map(); // 同じものを同時に何度も取りに行かない
  async function cached(key, ttlMs, fn, force) {
    const c = peek(key);
    if (!force && c && Date.now() - c.t < ttlMs) return c.v;
    if (!running.has(key)) {
      running.set(key, (async () => {
        try {
          const v = await fn();
          LS.set('cache:' + key, { t: Date.now(), v });
          return v;
        } finally { running.delete(key); }
      })());
    }
    return running.get(key);
  }

  // 「見本の授業(2026-00-00000)」→「見本の授業」
  const shortName = (n) => (n || '').replace(/\s*\(\d{4}-[\w-]+\)\s*/g, ' ').replace(/\s+/g, ' ').trim();

  const cleanEventName = (n) => (n || '')
    .replace(/^「(.*)」の提出期限$/, '$1')
    .replace(/^「(.*)」終了$/, '$1')
    .replace(/\s*[（(]アンケート終了[）)]$/, '') // 「この日に終わる」という意味で、終わったように見えてしまう
    .replace(/\s*要完了$/, '')
    // Moodle を英語で表示しているとき
    .replace(/ deadline for assessment$/, T('（相互評価）'))
    .replace(/ deadline for submissions$/, '')
    .replace(/\s*\(?Questionnaire Closes\)?$/i, '')
    .replace(/ (?:is due(?: to be graded)?|closes|should be completed)$/, '')
    .replace(/\s*の受験可能期間の終了$/, '')
    .replace(/\s+評価期限$/, T('（相互評価）')) // ワークショップ：自分の提出と、ほかの人の評価の2つの締切がある
    .replace(/\s+提出期限$/, '')
    .trim();

  const pad = (n) => String(n).padStart(2, '0');
  const hm = (t) => { const d = new Date(t * 1000); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const dayKey = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  const md = (d) => mdDow(d);
  const fmtDate = (t) => `${md(new Date(t * 1000))} ${hm(t)}`;
  function dayLabel(t) {
    const d = new Date(t * 1000);
    const today = new Date();
    const tomorrow = new Date(); tomorrow.setDate(today.getDate() + 1);
    if (dayKey(d) === dayKey(today)) return T`今日 ${md(d)}`;
    if (dayKey(d) === dayKey(tomorrow)) return T`明日 ${md(d)}`;
    return md(d);
  }

  function remain(t) {
    const s = t - Date.now() / 1000;
    if (s < 0) return { text: T('期限切れ'), level: 'over' };
    const h = s / 3600;
    const level = h < 24 ? 'urgent' : h < 72 ? 'soon' : 'later';
    const text = h < 1 ? T`あと${Math.max(1, Math.floor(s / 60))}分`
      : h < 24 ? T`あと${Math.floor(h)}時間`
      : T`あと${Math.floor(h / 24)}日`;
    return { text, level };
  }

  // 公開（開始）予定は締切ではないので「○分後に公開」と出す
  function untilOpen(t) {
    const s = Math.max(0, t - Date.now() / 1000);
    const h = s / 3600;
    const text = h < 1 ? T`${Math.max(1, Math.floor(s / 60))}分後に公開`
      : h < 24 ? T`${Math.floor(h)}時間後に公開`
      : T`${Math.floor(h / 24)}日後に公開`;
    return { text, level: 'open' };
  }
  const isDue = (e) => e.kind !== 'open';
  // 小テストとアンケートは、終了時刻を過ぎるともう出せない。「期限切れ」と急かさず、別に分ける
  const isClosed = (e) => e.etype === 'close' && /^(quiz|questionnaire|feedback|choice)$/.test(e.mod) && e.time <= Date.now() / 1000;
  const timeInfo = (e) => (isClosed(e) ? { text: T('受付終了'), level: 'later' } : isDue(e) ? remain(e.time) : untilOpen(e.time));
  // 「1/12 00:00 締切」は、実際には 1/11 の夜まで。前の日の 24:00 として出す
  const endsAtMidnight = (e) => isDue(e) && /^(due|close|closesubmission|closeassessment)$/.test(e.etype || '') && hm(e.time) === '00:00';
  const shownTime = (e) => (endsAtMidnight(e) ? e.time - 1 : e.time); // どの日に出すか
  const hmOf = (e) => (endsAtMidnight(e) ? '24:00' : hm(e.time));
  const dateOf = (e) => `${md(new Date(shownTime(e) * 1000))} ${hmOf(e)}`;

  // 本人が一覧から消した提出物（id → 消したときの締切）。Moodle には何も送らない。締切が延びたら、また出す
  const hiddenMap = () => LS.get('hidden', {});
  const isHidden = (e) => { const t = hiddenMap()[e.id]; return t != null && e.time <= t; };
  function setHidden(e, on) {
    const old = Date.now() / 1000 - 86400 * 60;
    const h = Object.fromEntries(Object.entries(hiddenMap()).filter(([, t]) => t > old));
    if (on) h[e.id] = e.time; else delete h[e.id];
    LS.set('hidden', h);
    document.dispatchEvent(new CustomEvent('mp-hidden'));
  }
  // 消した・戻したとき（ほかの保存場所から読み戻したときも）に呼ぶ
  function onHidden(fn) {
    let was = JSON.stringify(hiddenMap());
    const run = () => { const now = JSON.stringify(hiddenMap()); if (now !== was) { was = now; fn(); } };
    document.addEventListener('mp-hidden', run);
    document.addEventListener('mp-restored', run);
  }
  const OPEN_NAME = /(受験可能期間の開始|アンケート開始|開始\)?|公開| opens(?: for (?:submissions|assessment))?|Questionnaire Opens\)?)$/;

  // 今の学期のカテゴリ表記（例: "(26後)"）
  function currentTermTag(d = new Date()) {
    const m = d.getMonth() + 1;
    const y = (m <= 3 ? d.getFullYear() - 1 : d.getFullYear()) % 100;
    return `(${y}${m >= 4 && m <= 9 ? '前' : '後'})`;
  }

  const termLabel = (n) => (en ? `20${n.slice(0, 2)} ${n.endsWith('前') ? 'Spring' : 'Fall'}` : n); // 保存や判定には「26後」のまま使う
  const termName = (d) => currentTermTag(d).replace(/[()]/g, ''); // 「26後」
  // 分類の名前がその学期のものか。「理学部(26後)」のほか、「2026後期GSIS」のような書き方もある
  const inTerm = (cat, name) => (cat || '').includes(`(${name})`)
    || new RegExp(`20${name.slice(0, 2)}(?:年度?)?${name.slice(2)}学?期`).test(cat || '');
  const hasTerm = (cat) => /\(\d{2}[前後]\)|20\d{2}(?:年度?)?[前後]学?期/.test(cat || '');

  // 時間割は学期ごとに持つ：{ '26後': { '0-1': コースid } }
  // v0.20.0 までは 'timetable' に1つだけだったので、最後に直した日の学期のものとして引き継ぐ（元の保存は消さない）
  function ttAll() {
    const all = LS.get('ttTerms', null);
    if (all) return all;
    const old = LS.get('timetable', null);
    if (!old) return {};
    let t = 0;
    try { t = +localStorage.getItem('mp:at:timetable') || 0; } catch { /* なし */ }
    return { [termName(t ? new Date(t) : undefined)]: old };
  }
  const saveTT = (term, tt) => LS.set('ttTerms', { ...ttAll(), [term]: tt });
  function moveOldTT() { if (LS.get('ttTerms', null) === null && LS.get('timetable', null)) LS.set('ttTerms', ttAll()); }

  // 授業ごとの色（時間割・リスト・カレンダーで共通）
  // 科目名から分野を推測して、同じ分野は同じ色にそろえる（上から順に判定）
  const SUBJECT_COLORS = [
    [/化学/, ['#efe8fb', '#55309a']],                                   // 化学：紫（フラスコの薬品）
    [/物理|力学|電磁気|量子|熱学|波動/, ['#e3effc', '#0b4a8b']],          // 物理：青
    [/生物|生命|生理|細胞|遺伝|生態|分子/, ['#e2f3e5', '#1d6b34']],       // 生物：緑
    [/地学|地球|地質|天文|宇宙|気象|環境/, ['#f3e9df', '#6b4423']],       // 地学・環境：土色
    [/数学|微分|積分|微積|線形|代数|幾何|解析|統計|確率/, ['#e6e8fb', '#2f3a8f']], // 数学：藍
    [/情報|データ|プログラ|コンピュ|AI|計算機|アルゴリズム/, ['#dcf2f0', '#0f5f58']], // 情報：青緑
    [/英語|English|外国語|ドイツ|フランス|中国語|韓国|朝鮮|スペイン|ロシア|語学/i, ['#fdeedd', '#8a4b0b']], // 語学：橙
    [/国語|日本語|文学|文章|表現/, ['#fbe7ea', '#9a2333']],                // 国語・文学：赤
    [/歴史|社会|経済|法学|法律|憲法|政治|哲学|倫理|心理|教育|文化|地理|キャリア/, ['#eef1d8', '#565c10']], // 人文・社会：オリーブ
    [/体育|スポーツ|健康|運動/, ['#ffe8df', '#a0381b']],                   // 体育：朱
    [/芸術|音楽|美術/, ['#fbe7ef', '#8f2453']],                   // 芸術：桃
  ];
  // 分野がわからない授業は、どの分野とも紛れない落ち着いた色（授業ごとに固定）
  const PALETTE = [['#e6ebf2', '#334a66'], ['#ececec', '#444444'], ['#f1eee6', '#5a5240']];
  const colorOf = (id, name) => {
    const n = (name || '').normalize('NFKC');
    for (const [re, c] of SUBJECT_COLORS) if (re.test(n)) return c;
    return PALETTE[Math.abs(+id || 0) % PALETTE.length];
  };
  const tagStyle = (id, name) => { const [bg, fg] = colorOf(id, name); return `background:${bg};color:${fg}`; };

  // ---------- データ ----------
  // 未完了の提出物（期限順）。公開予定は kind: 'open' として区別する
  // 提出済みかどうか：Moodle は提出後も「やること」に残すことがある。
  // 裏で課題のページを開いて調べてはいけない（見ていない課題が「閲覧済み」「完了」になることがあるため。v0.7.0 まではしていた）。
  // 代わりに、本人がそのページを開いたときに読み取って覚える
  const cmidOf = (url) => +(((url || '').match(/[?&]id=(\d+)/) || [])[1] || 0);
  const CHECKED_MODS = /^(assign|workshop|questionnaire|quiz)$/;
  const doneKey = (cmid, etype) => `done2:${cmid}:${etype === 'closeassessment' ? 'assess' : 'submit'}`;
  const doneCached = (e) => {
    if (!e.cmid || !CHECKED_MODS.test(e.mod)) return false;
    const v = LS.get(doneKey(e.cmid, e.etype), null);
    if (v !== null) return v;
    const old = LS.get(`cache:done:${e.cmid}:${e.etype}`); // v0.7.0 までに調べた結果も使う
    return !!(old && old.v);
  };
  function rememberDone() {
    const mod = (location.pathname.match(/^\/mod\/(\w+)\/view\.php$/) || [])[1];
    const cmid = +((document.body.className.match(/\bcmid-(\d+)\b/) || [])[1] || 0) || cmidOf(location.search);
    const main = document.querySelector('[role="main"]');
    if (!mod || !CHECKED_MODS.test(mod) || !cmid || !main) return;
    const text = main.textContent.replace(/\s+/g, ' ');
    const save = (etype, v) => LS.set(doneKey(cmid, etype), v);
    if (mod === 'assign') {
      // 提出の入力画面など、提出状況の表がないときは何も変えない
      if (main.querySelector('td.submissionstatussubmitted')) save('due', true);
      else if (main.querySelector('.submissionstatustable')) save('due', false);
    } else if (mod === 'questionnaire') {
      save('due', !!main.querySelector('a[href*="/mod/questionnaire/myreport.php"]')); // 「あなたの回答を表示する」
    } else if (mod === 'quiz') {
      // 受験を終えていて、合格などの条件が残っていないもの
      save('due', /ステータス\s*終了|Status\s*Finished/.test(text) && !/(やること|未完了|不合格|To do|Incomplete|Failed)\s*[:：]/.test((document.querySelector('.activity-header') || {}).textContent || ''));
    } else {
      save('closesubmission', /あなたの提出課題.{0,400}提出日時|Your submission.{0,400}submitted on/.test(text));
      save('closeassessment', /(?:保留|pending)\s*[:：]\s*0(?!\d)/.test(text));
    }
  }
  // 同じ課題の「要完了」は、締切の予定があれば出さない
  function dedupe(list) {
    const main = new Set(list.filter((e) => e.etype !== 'expectcompletionon').map((e) => e.url));
    return list.filter((e) => e.etype !== 'expectcompletionon' || !main.has(e.url));
  }

  const liveEvents = (all) => { const now = Date.now() / 1000; return all.filter((e) => (isDue(e) ? !doneCached(e) && !isHidden(e) : e.time > now)); };
  const hiddenNow = () => { const c = peek('events3'); return c ? c.v.filter((e) => isDue(e) && isHidden(e) && !doneCached(e)) : []; };
  const eventsNow = () => { const c = peek('events3'); return c ? liveEvents(c.v) : null; };
  const coursesNow = () => { const c = peek('courses2'); return c ? c.v : null; };
  async function getEvents(force) {
    const all = await cached('events3', 5 * 60e3, async () => {
      const now = Math.floor(Date.now() / 1000);
      const d = await api('core_calendar_get_action_events_by_timesort', { timesortfrom: now - 86400 * 14, limitnum: 50 });
      const list = dedupe(d.events
        .filter((e) => !e.action || e.action.actionable !== false || e.timesort > now)
        .map((e) => ({
          id: e.id,
          name: cleanEventName(e.name),
          time: e.timesort,
          url: (e.action && e.action.url) || e.url,
          course: e.course ? shortName(e.course.fullname) : '',
          courseId: e.course && e.course.id,
          kind: (e.eventtype === 'open' || OPEN_NAME.test(e.name || '')) ? 'open' : 'due',
          etype: e.eventtype,
          mod: e.modulename,
          cmid: cmidOf((e.action && e.action.url) || e.url),
        }))
        // すでに公開された予定は表示しない
        .filter((e) => isDue(e) || e.time > now));
      return list.sort((a, b) => a.time - b.time);
    }, force);
    return liveEvents(all);
  }

  // 月ごとの全イベント（カレンダー用）
  function getMonth(y, m, force) {
    return cached(`month:${y}-${m}`, 10 * 60e3, async () => {
      const d = await api('core_calendar_get_calendar_monthly_view', {
        year: y, month: m, courseid: 1, categoryid: 0, includenavigation: false, mini: true, day: 1,
      });
      const seen = new Map();
      for (const w of d.weeks) for (const day of w.days) for (const e of day.events) {
        if (e.eventtype === 'open' || seen.has(e.id)) continue;
        seen.set(e.id, {
          id: e.id,
          name: cleanEventName(e.name),
          time: e.timestart,
          url: e.url || (e.action && e.action.url),
          course: e.course ? shortName(e.course.fullname) : '',
          courseId: e.course && e.course.id,
          etype: e.eventtype,
          mod: e.modulename,
          cmid: cmidOf(e.url || (e.action && e.action.url)),
          pending: !!e.action,
        });
      }
      return dedupe([...seen.values()]);
    }, force);
  }

  function getCourses(force) {
    return cached('courses2', 60 * 60e3, async () => {
      const d = await api('core_course_get_enrolled_courses_by_timeline_classification', {
        classification: 'inprogress', limit: 0, offset: 0, sort: 'fullname',
      });
      return d.courses.map((c) => ({ id: c.id, name: shortName(c.fullname), code: (c.fullname.match(/\((\d{4}-[\w-]+)\)/) || [])[1] || '', cat: c.coursecategory || '', url: c.viewurl }));
    }, force);
  }

  // 題名の「(〆切:12/27)」を省く。先生の書いた日と実際の締切が違うときは大事なので残す
  const DUE_IN_NAME = /\s*[（(]\s*(?:〆|締め?)\s*切?り?\s*[:：]?\s*(\d{1,2})\s*[\/／月]\s*(\d{1,2})日?\s*[）)]/;
  // 「★2027年1月18日締切★」のように、記号で囲んで書いてあるもの
  const DUE_MARKED = /[★☆◆●【（(]+\s*(?:\d{4}年)?\s*(\d{1,2})月\s*(\d{1,2})日(?:[（(][日月火水木金土][）)])?\s*(?:締め?切り?|〆切?)\s*[★☆◆●】）)]+\s*/;
  const nameWithoutDue = (name, time) => {
    let out = name;
    for (const re of [DUE_IN_NAME, DUE_MARKED]) {
      const m = out.match(re);
      if (!m) continue;
      if (time) { const d = new Date(time * 1000); if (+m[1] !== d.getMonth() + 1 || +m[2] !== d.getDate()) continue; }
      out = out.replace(re, '').trim() || out;
    }
    return out;
  };
  const eventTitle = (e) => stripCourse(nameWithoutDue(cleanEventName(e.name), shownTime(e)), e.course); // 授業名は横に出ているので省く

  // ---------- 部品: 提出物リスト（日付ごと） ----------
  const FAR = 86400 * 30; // これより先の締切は「先の予定」にたたむ
  function deadlineList(events, filter = null) {
    const now = Date.now() / 1000;
    const overdue = events.filter((e) => isDue(e) && e.time <= now && !isClosed(e));
    const closed = events.filter(isClosed);
    // コースのページ（filter あり）は件数が少ないので、たたまずに全部出す
    const isFar = (e) => !filter && e.time > now + FAR;
    const upcoming = events.filter((e) => isDue(e) && e.time > now && !isFar(e));
    const far = events.filter((e) => isDue(e) && isFar(e));
    const opens = events.filter((e) => !isDue(e) && e.time > now);
    const row = (e, withDate) => {
      const r = timeInfo(e);
      const link = el('a', { class: 'mp-dl-row mp-' + r.level, href: e.url, title: `${e.course}\n${e.name}` },
        el('span', { class: 'mp-dl-time' }, withDate ? dateOf(e) : hmOf(e)),
        el('span', { class: 'mp-dl-body' },
          el('span', { class: 'mp-tag', style: tagStyle(e.courseId, e.course) }, e.course),
          el('span', { class: 'mp-dl-name' }, eventTitle(e))),
        el('span', { class: 'mp-pill mp-' + r.level }, r.text));
      if (!isDue(e)) return link;
      const gone = isHidden(e);
      return el('div', { class: 'mp-dl-item' }, link,
        el('button', { type: 'button', class: gone ? 'mp-btn mp-dl-back' : 'mp-dl-x', title: gone ? T('一覧に戻す') : T('一覧から消す（あとで戻せます）'), 'aria-label': T`${e.name} を${gone ? T('一覧に戻す') : T('一覧から消す')}`, onclick: () => setHidden(e, !gone) }, gone ? T('戻す') : '×'));
    };
    const wrap = el('div', { class: 'mp-dl' });
    let last = null;
    upcoming.forEach((e, i) => {
      const extra = i >= 5;
      const k = dayKey(new Date(shownTime(e) * 1000));
      if (k !== last) { last = k; wrap.append(el('div', { class: 'mp-dl-day' + (extra ? ' mp-dl-extra' : '') }, dayLabel(shownTime(e)))); }
      const r = row(e, false);
      if (extra) r.classList.add('mp-dl-extra');
      wrap.append(r);
    });
    if (upcoming.length > 5) {
      const all = el('button', { type: 'button', class: 'mp-dl-all', onclick: () => { wrap.classList.add('mp-dl-full'); all.remove(); } }, T`ほか${upcoming.length - 5}件`);
      wrap.append(all);
    }
    if (!upcoming.length) wrap.append(el('div', { class: 'mp-empty' }, T('近い締切なし')));
    if (overdue.length) {
      wrap.append(el('details', { class: 'mp-overdue' },
        el('summary', {}, T`期限切れ（${overdue.length}）`),
        overdue.slice().reverse().map((e) => row(e, true))));
    }
    if (closed.length) {
      wrap.append(el('details', { class: 'mp-overdue mp-opens mp-closed-list' },
        el('summary', {}, T`受付終了（${closed.length}）`),
        closed.slice().reverse().map((e) => row(e, true))));
    }
    if (far.length) {
      wrap.append(el('details', { class: 'mp-overdue mp-opens mp-far-list' },
        el('summary', {}, T`先の予定（${far.length}）`),
        far.map((e) => row(e, true))));
    }
    if ([...upcoming, ...overdue].some((e) => CHECKED_MODS.test(e.mod))) {
      wrap.append(el('div', { class: 'mp-dl-note' }, T('提出済みなら、開くと消えます。× でも消せます')));
    }
    // 公開予定は締切ではないので、一番下に折りたたんでおく
    if (opens.length) {
      wrap.append(el('details', { class: 'mp-overdue mp-opens' },
        el('summary', {}, T`公開前（${opens.length}）`),
        opens.map((e) => row(e, true))));
    }
    const gone = hiddenNow().filter(filter || (() => true));
    if (gone.length) {
      wrap.append(el('details', { class: 'mp-overdue mp-opens mp-gone-list' },
        el('summary', {}, T`消したもの（${gone.length}）`),
        gone.map((e) => row(e, true))));
    }
    return wrap;
  }

  function deadlinesCard(events, title = T('提出物（期限順）'), filter = null) {
    const box = el('div', { class: 'mp-card mp-dl-card' });
    // all が null のときは、まだ一度も取れていない
    let shown = events;
    let shownNote;
    const draw = (all, note) => {
      shown = all; shownNote = note;
      const evts = all && filter ? all.filter(filter) : all;
      const open = [...box.querySelectorAll('details')].filter((d) => d.open).map((d) => d.className);
      const full = !!box.querySelector('.mp-dl-full');
      box.replaceChildren(
        el('div', { class: 'mp-card-head' },
          el('h3', {}, title),
          el('button', { type: 'button', class: 'mp-btn', title: T('最新の状態を読み込む'), onclick: async (ev) => {
            ev.target.disabled = true;
            try { draw(await getEvents(true)); } catch (e) { console.warn('[クマコマ]', e); ev.target.disabled = false; }
          } }, T('更新'))),
        note ? el('div', { class: 'mp-dl-note mp-dl-old' }, note) : '',
        evts ? deadlineList(evts, filter) : note ? '' : el('div', { class: 'mp-empty' }, T('読み込み中…')));
      // 開いていた所は、書きかえても開いたままにする
      for (const d of box.querySelectorAll('details')) if (open.includes(d.className)) d.open = true;
      if (full) { box.querySelector('.mp-dl')?.classList.add('mp-dl-full'); box.querySelector('.mp-dl-all')?.remove(); }
    };
    box.mpUpdate = draw;
    onHidden(() => draw(eventsNow() || shown, shownNote));
    draw(events);
    return box;
  }

  // ---------- 部品: カレンダー（今週の日曜から4週間） ----------
  function calendarCard({ maxPerDay = 3 } = {}) {
    const DAYS_SHOWN = 28;
    const box = el('div', { class: 'mp-card mp-cal-card' });
    const today = new Date();
    let page = 0; // 0 が今週から。1つで4週間ずれる
    let sel = dayKey(today); // スマホで選んでいる日
    const dayAt = (i) => new Date(today.getFullYear(), today.getMonth(), today.getDate() - today.getDay() + page * DAYS_SHOWN + i);
    const slash = mdOnly;
    const active = (e) => e.pending && !doneCached(e) && !isClosed(e) && !isHidden(e);

    const chip = (e) => {
      const on = active(e);
      const over = on && e.time < Date.now() / 1000;
      return el('a', {
        class: 'mp-cal-ev' + (on ? '' : ' mp-done') + (over ? ' mp-cal-over' : ''),
        href: e.url, style: on ? tagStyle(e.courseId, e.course) : null,
        title: `${hmOf(e)} ${e.course}\n${e.name}`,
      },
      el('span', { class: 'mp-cal-course' }, el('span', { class: 'mp-cal-time' }, hmOf(e)), ' ', e.course || T('予定')),
      el('span', { class: 'mp-cal-name' }, eventTitle(e)));
    };

    async function draw(force) {
      const go = (n) => { page = n; draw(); };
      const head = el('div', { class: 'mp-card-head' },
        el('h3', {}, T`カレンダー　${slash(dayAt(0))}〜${slash(dayAt(DAYS_SHOWN - 1))}`),
        el('span', { class: 'mp-head-actions' },
          el('button', { type: 'button', class: 'mp-btn', 'aria-label': T('前の4週間'), onclick: () => go(page - 1) }, '◀'),
          el('button', { type: 'button', class: 'mp-btn', onclick: () => { sel = dayKey(today); go(0); } }, T('今週')),
          el('button', { type: 'button', class: 'mp-btn', 'aria-label': T('次の4週間'), onclick: () => go(page + 1) }, '▶'),
          el('button', { type: 'button', class: 'mp-btn', title: T('最新の状態を読み込む'), onclick: () => draw(true) }, T('更新'))));
      const body = el('div', { class: 'mp-cal-body' }, el('div', { class: 'mp-empty' }, T('読み込み中…')));
      box.replaceChildren(head, body);

      // 表示する日が入っている月を全部使う。最後の日の「24:00」は次の日の 0:00 なので、1日多く見る
      const months = [];
      for (let i = 0; i <= DAYS_SHOWN; i++) {
        const d = dayAt(i);
        if (!months.some(([y, m]) => y === d.getFullYear() && m === d.getMonth() + 1)) months.push([d.getFullYear(), d.getMonth() + 1]);
      }
      const join = (lists) => dedupe([...new Map(lists.flat().map((e) => [e.id, e])).values()]);
      const kept = force ? [] : months.map(([y, m]) => (peek(`month:${y}-${m}`) || {}).v);
      const old = kept.length && kept.every(Boolean) ? join(kept) : null;
      if (old) paint(old);
      try {
        const evs = join(await Promise.all(months.map(([y, m]) => getMonth(y, m, force))));
        if (box.contains(body) && (!old || !same(old, evs))) paint(evs);
      } catch (e) {
        console.warn('[クマコマ]', e);
        if (!old) body.replaceChildren(el('div', { class: 'mp-empty' }, T('読み込めませんでした')));
      }

      function paint(evs) {
        const byDay = new Map();
        for (const e of evs.slice().sort((a, b) => a.time - b.time)) {
          const k = dayKey(new Date(shownTime(e) * 1000));
          if (!byDay.has(k)) byDay.set(k, []);
          byDay.get(k).push(e);
        }

        // スマホでは枠の中は色の印だけにして、押した日の予定を下に出す
        const detail = el('div', { class: 'mp-cal-detail' });
        const pick = (date, cell) => {
          grid.querySelectorAll('.mp-cal-sel').forEach((x) => x.classList.remove('mp-cal-sel'));
          cell.classList.add('mp-cal-sel');
          sel = dayKey(date);
          const list = byDay.get(sel) || [];
          detail.replaceChildren(
            el('div', { class: 'mp-dl-day' }, md(date)),
            ...(list.length ? list.map((e) => el('a', { class: 'mp-dl-row' + (active(e) ? '' : ' mp-open'), href: e.url },
              el('span', { class: 'mp-dl-time' }, hmOf(e)),
              el('span', { class: 'mp-dl-body' },
                el('span', { class: 'mp-tag', style: tagStyle(e.courseId, e.course) }, e.course || T('予定')),
                el('span', { class: 'mp-dl-name' }, eventTitle(e))))) : [el('div', { class: 'mp-empty' }, T('予定なし'))]));
        };
        const grid = el('div', { class: 'mp-cal' });
        for (let i = 0; i < 7; i++) grid.append(el('div', { class: 'mp-cal-dow' + (i === 0 ? ' mp-sun' : i === 6 ? ' mp-sat' : '') }, dowName(i)));
        for (let i = 0; i < DAYS_SHOWN; i++) {
          const date = dayAt(i);
          const k = dayKey(date);
          const dow = date.getDay();
          const list = byDay.get(k) || [];
          const past = date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
          const cell = el('div', { class: 'mp-cal-day' + (k === dayKey(today) ? ' mp-today' : past ? ' mp-past' : '') + (dow === 0 ? ' mp-sun' : dow === 6 ? ' mp-sat' : '') },
            el('div', { class: 'mp-cal-num' + (i === 0 || date.getDate() === 1 ? ' mp-cal-md' : '') }, i === 0 || date.getDate() === 1 ? slash(date) : String(date.getDate())));
          list.slice(0, maxPerDay).forEach((e) => cell.append(chip(e)));
          if (list.length > maxPerDay) {
            const more = el('button', { type: 'button', class: 'mp-cal-more' }, T`他${list.length - maxPerDay}件`);
            more.addEventListener('click', () => { more.remove(); list.slice(maxPerDay).forEach((e) => cell.append(chip(e))); });
            cell.append(more);
          }
          cell.addEventListener('click', (ev) => {
            if (!isPhone()) return;
            ev.preventDefault();
            pick(date, cell);
          });
          if (k === sel) pick(date, cell);
          grid.append(cell);
        }

        body.replaceChildren(grid, detail,
          el('div', { class: 'mp-cal-legend' }, T('色付き：提出できる　赤線：期限切れ　灰色：対応済み・不要')));
      }
    }
    box.mpUpdate = () => draw();
    onHidden(() => draw());

    draw();
    return box;
  }

  // ---------- 部品: 時間割 ----------
  function timetableCard(courses, events, { big = false } = {}) {
    const box = el('div', { class: 'mp-card mp-tt-card' + (big ? ' mp-tt-big' : '') });
    const now = termName();
    let term = now; // 見ている学期。ふだんは今の学期
    let failed = false; // 授業の一覧を読み込めなかった
    let editing = false;
    let showAll = false;
    let editDay = 0; // スマホの編集では1日ずつ出す
    const byId = new Map();
    const nearestByCourse = new Map();
    // コースや締切、保存した時間割が変わるたびに作り直す
    function index() {
      byId.clear();
      for (const c of courses) byId.set(c.id, c);
      const ids = Object.values(ttAll()[term] || {});
      const names = LS.get('ttNames', {});
      // 名前を控えておく。コース一覧が取れなかったときも、この名前で時間割を出す
      if (ids.some((id) => byId.has(id) && names[id] !== byId.get(id).name)) {
        for (const id of ids) if (byId.has(id)) names[id] = byId.get(id).name;
        LS.set('ttNames', names);
      }
      for (const id of ids) {
        if (!byId.has(id)) byId.set(id, { id, name: names[id] || T('コース'), url: `${ROOT}/course/view.php?id=${id}`, cat: '' });
      }
      const now = Date.now() / 1000;
      nearestByCourse.clear();
      for (const e of events || []) if (isDue(e) && e.time > now && !nearestByCourse.has(e.courseId)) nearestByCourse.set(e.courseId, e);
    }

    async function exportTT() {
      const text = 'クマコマ時間割:' + JSON.stringify({ terms: ttAll(), n: LS.get('ttNames', {}) });
      try { await navigator.clipboard.writeText(text); alert(T('時間割をコピーしました。メモ帳などに貼って保管してください。')); }
      catch { prompt(T('下の文字を全部コピーして保管してください'), text); }
    }
    function importTT() {
      const text = prompt(T('コピーしておいたバックアップを貼り付けてください'));
      if (!text) return;
      try {
        const d = JSON.parse(text.trim().replace(/^(?:クマコマ|MoodlePlus)時間割:/, '')); // 前の名前のときのバックアップも読める
        const isMap = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
        if (!isMap(d) || !(isMap(d.terms) ? Object.entries(d.terms).every(([k, v]) => /^\d{2}[前後]$/.test(k) && isMap(v)) : isMap(d.t))) throw new Error();
        if (d.terms) LS.set('ttTerms', { ...ttAll(), ...d.terms }); else saveTT(term, d.t);
        LS.set('ttNames', { ...LS.get('ttNames', {}), ...(isMap(d.n) ? d.n : {}) });
        index();
        draw();
      } catch { alert(T('読み込めませんでした。コピーした文字をそのまま貼り付けてください。')); }
    }

    function draw() {
      const all = ttAll();
      const tt = all[term] || {};
      // ほかの学期の時間割もあるときだけ、題名の横で切りかえられるようにする
      const order = (n) => +n.slice(0, 2) * 2 + (n.endsWith('後') ? 1 : 0);
      const terms = [...new Set([now, term, ...Object.keys(all).filter((n) => Object.keys(all[n]).length)])].sort((a, b) => order(b) - order(a));
      const used = Object.keys(tt).filter((k) => byId.has(tt[k]));
      const maxPeriod = Math.max(editing ? 5 : 4, ...used.map((k) => +k.split('-')[1]), editing ? 6 : 0);
      const dayCount = (editing || used.some((k) => k.startsWith('5-'))) ? 6 : 5;
      const options = courses.filter((c) => showAll || inTerm(c.cat, term));
      const noTerm = showAll ? [] : courses.filter((c) => !hasTerm(c.cat)); // 学期がわからない授業も選べるように、後ろに出す

      const head = el('div', { class: 'mp-card-head' },
        terms.length > 1 && !editing
          ? el('h3', {}, T('時間割 '), el('select', { class: 'mp-tt-term', 'aria-label': T('学期'), onchange: (ev) => { term = ev.target.value; index(); draw(); } },
            terms.map((n) => el('option', { value: n, selected: n === term ? '' : false }, termLabel(n)))))
          : el('h3', {}, T`時間割 ${termLabel(term)}`),
        el('span', { class: 'mp-head-actions' },
          el('button', { type: 'button', class: 'mp-btn' + (editing ? ' mp-btn-primary' : ''), onclick: () => { editing = !editing; draw(); } },
            editing ? T('完了') : T('編集'))));

      const foot = editing ? el('div', { class: 'mp-tt-foot' },
        el('label', { class: 'mp-check' },
          el('input', { type: 'checkbox', checked: showAll ? '' : false, onchange: (ev) => { showAll = ev.target.checked; draw(); } }),
          T('他の学期も選ぶ')),
        el('span', { class: 'mp-grow' }),
        el('button', { type: 'button', class: 'mp-btn', title: T('時間割をテキストとしてコピーします。メモ帳などに貼って保管できます'), onclick: exportTT }, T('バックアップ')),
        el('button', { type: 'button', class: 'mp-btn', onclick: importTT }, T('復元'))) : null;

      const picker = (key) => {
        const c = byId.get(tt[key]);
        const [d, p] = key.split('-');
        const sel = el('select', { class: 'mp-tt-select', 'aria-label': T`${dowName(+d + 1)}曜${p}限`, onchange: (ev) => {
          const t = { ...(ttAll()[term] || {}) };
          if (ev.target.value) t[key] = +ev.target.value; else delete t[key];
          saveTT(term, t);
          const n = LS.get('ttNames', {});
          for (const id of Object.values(t)) if (byId.has(id)) n[id] = byId.get(id).name;
          LS.set('ttNames', n);
          draw();
        } }, el('option', { value: '' }, '—'));
        const opts = c && !options.includes(c) && !noTerm.includes(c) ? [c, ...options] : options;
        const opt = (o) => el('option', { value: o.id, selected: c && c.id === o.id ? '' : false }, o.name);
        sel.append(...opts.map(opt));
        if (noTerm.length) sel.append(el('optgroup', { label: T('学期の印がないもの') }, noTerm.map(opt)));
        return sel;
      };
      // スマホの編集：横に動かさなくてよいように、曜日を選んで1日分だけ出す
      const dayForm = () => el('div', { class: 'mp-tt-dayform' },
        el('div', { class: 'mp-n-tabs', role: 'group', 'aria-label': T('曜日') }, [1, 2, 3, 4, 5, 6].map(dowName).map((name, d) => el('button', { type: 'button', class: 'mp-n-tab', 'aria-pressed': String(d === editDay), onclick: () => { editDay = d; draw(); } }, name))),
        Array.from({ length: maxPeriod }, (_, i) => el('label', { class: 'mp-tt-line' }, el('span', {}, T`${i + 1}限`), picker(`${editDay}-${i + 1}`))));

      const todayCol = (new Date().getDay() + 6) % 7;
      const grid = el('div', { class: 'mp-tt' + (editing ? ' mp-tt-editing' : ''), style: `--days:${dayCount}` });
      grid.append(el('div', { class: 'mp-tt-corner' }));
      for (let d = 0; d < dayCount; d++) grid.append(el('div', { class: 'mp-tt-day' + (d === todayCol && !editing ? ' mp-tt-today' : '') }, el('span', {}, dowName(d + 1))));
      for (let p = 1; p <= maxPeriod; p++) {
        grid.append(el('div', { class: 'mp-tt-period' }, String(p)));
        for (let d = 0; d < dayCount; d++) {
          const key = `${d}-${p}`;
          const c = byId.get(tt[key]);
          let cell;
          if (editing) {
            cell = el('div', { class: 'mp-tt-cell mp-editing' }, picker(key));
          } else if (c) {
            const ev = nearestByCourse.get(c.id);
            const r = ev && remain(ev.time);
            cell = el('a', { class: 'mp-tt-cell mp-filled', href: c.url, title: c.name, style: tagStyle(c.id, c.name) },
              el('span', { class: 'mp-tt-name' }, c.name),
              r && r.level !== 'later' ? el('span', { class: 'mp-pill mp-' + r.level }, r.text) : null);
          } else {
            cell = el('div', { class: 'mp-tt-cell' });
          }
          grid.append(cell);
        }
      }

      box.replaceChildren(head);
      if (!used.length && !editing && !settled) {
        // 保存の読み込みが終わる前に「まだありません」と出さない（空のまま登録して上書きするのも防ぐ）
        box.append(el('div', { class: 'mp-empty' }, T('読み込み中…')));
      } else if (!used.length && !editing && failed && !courses.length) {
        box.append(el('div', { class: 'mp-empty' }, T('授業を読み込めませんでした。ページを開き直してください')));
      } else if (!used.length && !editing) {
        box.append(el('div', { class: 'mp-empty-state' },
          el('p', {}, terms.length > 1 && term === now ? T`新しい学期です。${termLabel(term)}の時間割を登録してください。` : T('一度登録すると、ここから授業を開けます。')),
          el('button', { type: 'button', class: 'mp-btn mp-btn-primary', onclick: () => { editing = true; draw(); } }, T('時間割を登録する'))));
      } else {
        if (editing && failed && !courses.length) box.append(el('div', { class: 'mp-dl-note' }, T('授業を読み込めませんでした。ページを開き直してください')));
        box.append(editing && isPhone() ? dayForm() : grid);
        if (foot) box.append(foot);
      }

      // 時間割に入っていないコース
      const placed = new Set(Object.values(tt));
      const rest = courses.filter((c) => inTerm(c.cat, term) && !placed.has(c.id));
      const others = courses.filter((c) => !inTerm(c.cat, term) && !placed.has(c.id));
      if (rest.length || others.length) {
        const det = el('details', { class: 'mp-others', open: big && !isPhone() ? '' : false },
          el('summary', {}, rest.length ? T`時間割外（${rest.length}）・その他（${others.length}）` : T`その他（${others.length}）`),
          el('div', { class: 'mp-chips' }, rest.map((c) => el('a', { class: 'mp-chip', href: c.url, style: tagStyle(c.id, c.name) }, c.name))));
        if (others.length) det.append(el('div', { class: 'mp-chips mp-chips-muted' }, others.map((c) => el('a', { class: 'mp-chip', href: c.url }, c.name))));
        box.append(det);
      }
    }

    box.mpEditing = () => editing;
    box.mpUpdate = (c, e) => {
      const first = !courses.length; // 選べるコースがまだなかったときは、編集中でも出し直す
      if (c) { courses = c; failed = false; }
      if (e) events = e;
      index();
      if (!editing || first) draw();
    };
    box.mpFail = () => { failed = true; if (!courses.length) draw(); };
    document.addEventListener('mp-restored', () => box.mpUpdate());
    index();
    draw();
    return box;
  }

  // ---------- 案A: 全ページ上部の締切バー ----------
  function renderBar(events, keepOpen = false) {
    const host = document.querySelector('#page');
    if (!host) return;
    document.getElementById('mp-bar')?.remove();
    const now = Date.now() / 1000;
    // バーには締切だけを出す（公開予定は下の一覧にだけ出す）
    const upcoming = events.filter((e) => isDue(e) && e.time > now);
    const overdue = events.filter((e) => isDue(e) && e.time <= now && !isClosed(e));
    const next = upcoming[0];
    const r = next ? remain(next.time) : null;

    const summary = el('button', { type: 'button', class: 'mp-bar-summary', 'aria-expanded': String(keepOpen) });
    if (next) {
      summary.append(
        el('span', { class: 'mp-pill mp-' + r.level }, r.text),
        el('span', { class: 'mp-bar-text' }, el('b', {}, next.course), '　', eventTitle(next)));
    } else {
      summary.append(el('span', { class: 'mp-bar-text' }, T('近い締切なし')));
    }
    const others = upcoming.length - (next ? 1 : 0);
    // スマホでは課題の名前が読めるように、期限切れがあるときは「他◯件」を出さない
    if (events.length) {
      summary.append(el('span', { class: 'mp-bar-more' },
        overdue.length ? T`期限切れ${overdue.length}` : null,
        others ? el('span', { class: 'mp-bar-others' }, T`${overdue.length ? '・' : ''}他${others}件`) : null, ' ▾'));
    }

    const panel = el('div', { class: 'mp-bar-panel', hidden: keepOpen ? null : '' }, deadlineList(events),
      el('a', { class: 'mp-bar-link', href: ROOT + '/my/' }, T('Homeで見る →')));
    summary.addEventListener('click', () => {
      const open = panel.hidden;
      panel.hidden = !open;
      summary.setAttribute('aria-expanded', String(open));
    });
    host.prepend(el('div', { id: 'mp-bar', class: 'mp-bar mp-bar-' + (r ? r.level : 'none') + (overdue.length ? ' mp-has-over' : '') }, summary, panel));
  }

  // ---------- 上部メニュー（CSS で隠している。Home へはロゴで戻る） ----------
  // メニューの名前と並び：ダッシュボード→「Home」、サイトのホーム→「コースカテゴリ」にして右端に小さく
  function tweakNav() {
    const rename = (a, text) => { if (a) { a.textContent = text; a.title = text; } };
    const ul = document.querySelector('.primary-navigation ul.more-nav');
    if (ul) {
      const homeA = ul.querySelector('li[data-key="myhome"] > a');
      rename(homeA, 'Home');
      if (homeA) homeA.classList.add('mp-nav-home');
      const home = ul.querySelector('li[data-key="home"]');
      if (home && !home.dataset.mpMoved) {
        rename(home.querySelector('a'), T('コースカテゴリ'));
        home.dataset.mpMoved = '1';
        home.classList.add('mp-nav-small');
        const more = ul.querySelector('li[data-region="morebutton"]');
        if (more) more.before(home); else ul.append(home);
      }
    }
    const drawer = document.querySelector('#theme_boost-drawers-primary');
    if (drawer) {
      const links = [...drawer.querySelectorAll('a[href]')].filter((a) => !a.closest('.drawerheader') && !a.classList.contains('navbar-brand'));
      const path = (a) => { try { return new URL(a.href).pathname; } catch { return ''; } };
      const dash = links.find((a) => path(a) === '/my/');
      const home = links.find((a) => path(a) === '/' && !a.closest('.navbar-brand'));
      rename(dash, 'Home');
      if (dash) dash.classList.add('mp-nav-home');
      if (home && !home.dataset.mpMoved) {
        rename(home, T('コースカテゴリ'));
        home.dataset.mpMoved = '1';
        home.classList.add('mp-nav-small');
        const last = [...home.parentElement.children].filter((x) => x.tagName === 'A').pop();
        if (last && last !== home) last.after(home);
      }
    }
  }

  // ---------- 右上のボタン（検索・通知・メッセージ・自分） ----------
  // Moodle の部品は使いにくいので、同じ場所に自分のパネルを出す
  const fold = (t) => (t || '').normalize('NFKC').toLowerCase()
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60)).replace(/\s+/g, ' ').trim();
  // 「ⅡB」を「2B」でも探せるように、ローマ数字を数字にしたものも足す
  const foldAll = (t) => { const s = fold(t); return s + ' ' + s.replace(/([^a-z0-9])(iii|ii|iv|i)(?![c-z])/g, (m, a, r) => a + { i: 1, ii: 2, iii: 3, iv: 4 }[r]); };
  const plain = (html) => (new DOMParser().parseFromString(html || '', 'text/html').body.textContent || '').replace(/\s+/g, ' ').trim();
  const MOD_LABEL = { assign: '課題', quiz: '小テスト', resource: 'ファイル', folder: 'フォルダ', pdfjsfolder: 'フォルダ', url: 'リンク', page: 'ページ', forum: '掲示板', feedback: 'アンケート', questionnaire: 'アンケート', choice: '投票', lesson: 'レッスン', h5pactivity: 'H5P', scorm: '教材', workshop: 'ワークショップ', glossary: '用語集', lti: '外部ツール', zoom: 'Zoom', filematrix: '資料' };
  const userId = () => +((document.querySelector('#nav-notification-popover-container') || {}).dataset?.userid || 0);
  const shortDay = (t) => {
    const d = new Date(t * 1000);
    const k = dayKey(d);
    if (k === dayKey(new Date())) return hm(t);
    if (k === dayKey(new Date(Date.now() - 86400e3))) return T('昨日');
    return (d.getFullYear() === new Date().getFullYear() ? '' : d.getFullYear() + '/') + md(d);
  };

  // 今学期の授業の中身（資料や課題の名前）。閲覧の記録は残らない
  function getMaterials() {
    return cached('materials', 24 * 3600e3, async () => {
      const term = termName();
      const queue = (await getCourses()).filter((c) => inTerm(c.cat, term));
      const out = [];
      await Promise.all([0, 1].map(async () => {
        for (let c = queue.shift(); c; c = queue.shift()) {
          try {
            const st = JSON.parse(await api('core_courseformat_get_state', { courseid: c.id }));
            const sec = new Map(st.section.map((s) => [String(s.id), s.title]));
            for (const m of st.cm) {
              if (m.uservisible && m.url && m.module !== 'label') out.push({ n: plain(m.name), m: m.module, u: m.url, c: c.id, cn: c.name, s: plain(sec.get(String(m.sectionid))) });
            }
          } catch (e) { console.warn('[クマコマ] 中身を読めなかった授業があります', c.name, e); }
        }
      }));
      return out;
    });
  }

  const pRow = (href, tag, title, sub, right, cls = '') => el('a', { class: 'mp-p-row ' + cls, href },
    tag, el('span', { class: 'mp-p-main' }, el('span', { class: 'mp-p-title' }, title), sub ? el('span', { class: 'mp-p-sub' }, sub) : null),
    right ? el('span', { class: 'mp-p-right' }, right) : null);
  // 見出しつきのまとまり。多いときは「ほか◯件」で開く
  function pGroup(title, rows, max = 4) {
    if (!rows.length) return null;
    const box = el('section', { class: 'mp-p-group' }, el('h4', {}, title, el('small', {}, String(rows.length))), rows.slice(0, max));
    if (rows.length > max) {
      const more = el('button', { type: 'button', class: 'mp-p-more', onclick: () => more.replaceWith(...rows.slice(max)) }, T`ほか${rows.length - max}件`);
      box.append(more);
    }
    return box;
  }
  const pEmpty = (t) => el('div', { class: 'mp-empty' }, t);
  const courseTag = (id, name) => el('span', { class: 'mp-tag', style: tagStyle(id, name) }, name);

  function searchPanel(body) {
    const input = el('input', { type: 'search', name: 'q', class: 'mp-p-input', placeholder: T('授業・課題・資料の名前'), autocomplete: 'off', 'aria-label': T('検索') });
    const list = el('div', { class: 'mp-p-list', 'aria-live': 'polite' });
    const deep = el('div', {});
    let courses = [], events = [], mats = null, failed = false;
    const draw = () => {
      const words = fold(input.value).split(' ').filter(Boolean);
      if (!words.length) { list.replaceChildren(pEmpty(T('言葉を入力してください'))); return; }
      const hit = (...t) => { const s = foldAll(t.join(' ')); return words.every((w) => s.includes(w)); };
      const term = termName();
      const cs = courses.filter((c) => hit(c.name)).sort((a, b) => inTerm(b.cat, term) - inTerm(a.cat, term));
      const es = events.filter((e) => hit(e.name, e.course));
      const dueUrls = new Set(es.map((e) => cmidOf(e.url)));
      // 名前に合うものを先に、授業名だけに合うものは授業の行にまかせる
      const ms = (mats || []).filter((m) => hit(m.n, m.cn, m.s) && words.some((w) => foldAll(m.n + ' ' + m.s).includes(w)) && !dueUrls.has(cmidOf(m.u)));
      const groups = [
        pGroup(T('授業'), cs.map((c) => pRow(c.url, null, c.name, c.cat, null)), 5),
        pGroup(T('課題'), es.map((e) => pRow(e.url, null, eventTitle(e), e.course, timeInfo(e).text)), 5),
        pGroup(T('資料・課題'), ms.map((m) => pRow(m.u, el('span', { class: 'mp-p-kind' }, T(MOD_LABEL[m.m] || T('その他'))), m.n, `${m.cn}　${m.s}`, null)), 8),
      ].filter(Boolean);
      if (!groups.length) groups.push(pEmpty(mats || failed ? T('見つかりません') : T('読み込み中…')));
      list.replaceChildren(...groups, el('button', { type: 'submit', class: 'mp-btn mp-p-deep' }, T('本文も探す')));
    };
    const form = el('form', { class: 'mp-p-form', role: 'search', onsubmit: async (ev) => {
      ev.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      deep.replaceChildren(pEmpty(T('検索中…')));
      try {
        const res = await fetch(`${ROOT}/search/index.php?q=${encodeURIComponent(q)}`, { credentials: 'include' });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const d = new DOMParser().parseFromString(await res.text(), 'text/html');
        if (input.value.trim() !== q) return;
        const rows = [...d.querySelectorAll('.result')].map((r) => {
          const a = r.querySelector('.result-title a') || r.querySelector('.result-context-info a');
          const c = [...r.querySelectorAll('.result-context-info a')].pop();
          if (!a || !a.href.startsWith(ROOT)) return null;
          return pRow(a.href, null, a.textContent.trim(), [c && shortName(c.textContent.replace(/^(?:コース|in course)\s*/i, '')), ((r.querySelector('.result-content') || {}).textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80)].filter(Boolean).join('　'), null);
        }).filter(Boolean);
        deep.replaceChildren(pGroup(T('本文'), rows, 10) || pEmpty(T('本文にもありません')));
        deep.scrollIntoView({ block: 'nearest' });
      } catch (e) { console.warn('[クマコマ]', e); deep.replaceChildren(pEmpty(T('検索できませんでした'))); }
    } }, input, list, deep);
    input.addEventListener('input', () => { deep.replaceChildren(); draw(); });
    body.append(form);
    draw();
    getCourses().then((v) => { courses = v; draw(); }).catch(() => {});
    getEvents().then((v) => { events = v; draw(); }).catch(() => {});
    // 全部の授業を読むので、言葉を入れたときに初めて取りに行く（開いただけでは通信しない）
    input.addEventListener('input', () => {
      getMaterials().then((v) => { mats = v; draw(); }).catch((e) => { console.warn('[クマコマ]', e); failed = true; draw(); });
    }, { once: true });
    return input;
  }

  // 英語の通知の「Due on Wednesday, 30 December 2026, 11:59 PM: 」
  const EN_WHEN = /^(?:Due|Opens) on [^:]*?(\d{1,2}) ([A-Z][a-z]+) (\d{4}),? (?:at )?(\d{1,2}):(\d{2})(?: ?([AP]M))?\s*:\s*/i;
  const enTime = (s) => {
    const m = s.match(EN_WHEN);
    const mo = m ? monthNo(m[2]) : 0;
    return mo ? new Date(+m[3], mo - 1, +m[1], m[6] ? (m[4] % 12) + (/p/i.test(m[6]) ? 12 : 0) : +m[4], +m[5]).getTime() / 1000 : 0;
  };

  // 通知を「種類・授業・内容」に分ける
  function readNotice(n, byCode) {
    const s = plain(n.subject);
    const type = n.eventtype || '';
    let data = {};
    try { data = JSON.parse(n.customdata) || {}; } catch { /* なし */ }
    const item = plain(n.contexturlname);
    const quoted = (s.match(/「\s*(.+?)\s*」/) || s.match(/^You have submitted (?:your|an) assignment submission for (.+?)\.?$/) || [])[1];
    const after = s.replace(/^[^:：]*\d{4}年.*?\d{1,2}:\d{2}\s*[:：]\s*/, '').replace(EN_WHEN, '');
    const when = s.match(/(\d{4})年\s*(\d+)月\s*(\d+)日.*?(\d{1,2}):(\d{2})/);
    const time = data.duedate || (when ? new Date(+when[1], when[2] - 1, +when[3], +when[4], +when[5]).getTime() / 1000 : enTime(s));
    if (/due_soon|due_digest/.test(type)) return { g: '締切', time, title: after, sub: time ? T`締切 ${dateOf({ time, etype: 'due' })}` : '' };
    if (/overdue/.test(type)) return { g: '締切', title: s.replace(/^(?:期限超過|Overdue)\s*[:：]\s*/, ''), sub: T('期限切れ') };
    if (/open_soon/.test(type)) return { g: '公開', time, title: after, sub: time ? T`公開 ${fmtDate(time)}` : '' };
    if (n.component === 'mod_forum') {
      const m = s.match(/^([^:：]+)[:：]\s*(.+)$/);
      const c = m && byCode.get(m[1].trim());
      return { g: '掲示板', course: c || (m ? { id: 0, name: m[1].trim() } : null), title: m ? m[2] : s };
    }
    if (type === 'coursecontentupdated') {
      const code = (s.match(/\((\d{4}-[\w-]+)\)/) || [])[1];
      const c = byCode.get(code);
      return { g: '教材の更新', course: c, title: item || s, sub: /変更|changed|updated/i.test(s) ? T('変更') : T('追加') };
    }
    if (n.component === 'mod_assign' || n.component === 'mod_quiz') return { g: '提出・採点', title: quoted || item || s, sub: /提出を送信|^You have submitted/.test(s) ? T('提出しました') : s };
    return { g: 'その他', title: s };
  }

  // 種類はタブで切り替え、大事なものから6件だけ出す（下まで見なくて済むように）
  async function noticePanel(body) {
    body.append(pEmpty(T('読み込み中…')));
    const [d, courses, events] = await Promise.all([
      api('message_popup_get_popup_notifications', { limit: 50, offset: 0, useridto: userId() }),
      getCourses().catch(() => []),
      getEvents().catch(() => null),
    ]);
    const byCode = new Map();
    for (const c of courses) { byCode.set(c.name, c); if (c.code) byCode.set(c.code, c); }
    const byCm = new Map((events || []).map((e) => [e.cmid, { id: e.courseId, name: e.course }]));
    const open = new Set((events || []).map((e) => e.cmid));
    const now = Date.now() / 1000;
    const items = new Map();
    for (const n of d.notifications) {
      const r = readNotice(n, byCode);
      const cm = /\/mod\/\w+\/view\.php/.test(n.contexturl || '') ? cmidOf(n.contexturl) : 0;
      // 読み終えていて、もう用のないもの（過ぎた締切・公開、終えた課題）は出さない
      if (n.read && events) {
        if (/due_digest/.test(n.eventtype || '')) continue;
        if (r.g === '公開' && r.time < now) continue;
        if (r.g === '締切' && (!open.has(cm) || (r.time && r.time < now))) continue;
      }
      // 同じ話題・同じ課題は1行にまとめる（新しいものを残す）
      const key = r.g + (n.contexturl || String(n.id)).replace(/#.*$/, '').replace(/&action=view$/, '');
      const had = items.get(key);
      if (had) { had.count++; if (!n.read) had.n = { ...had.n, read: false, id: had.n.read ? n.id : had.n.id }; } else items.set(key, { n, r, cm, count: 1 });
    }
    const all = [...items.values()].sort((a, b) => a.n.read - b.n.read || b.n.timecreated - a.n.timecreated);
    const row = ({ n, r, cm, count }) => {
      const c = r.course || byCm.get(cm);
      return pRow(n.read && n.contexturl ? n.contexturl : `${ROOT}/message/output/popup/mark_notification_read.php?notificationid=${n.id}`, null,
        el('span', { class: 'mp-n-top' }, c ? courseTag(c.id, c.name) : null, el('span', { class: 'mp-n-kind' }, r.sub || T(r.g))),
        el('span', { class: 'mp-n-title' }, r.title + (count > 1 ? T`（${count}件）` : '')),
        shortDay(n.timecreated), n.read ? 'mp-n-row' : 'mp-n-row mp-p-unread');
    };
    const TABS = [['すべて', () => true], ['締切', (x) => /締切|公開/.test(x.r.g)], ['掲示板', (x) => x.r.g === '掲示板'], ['教材', (x) => x.r.g === '教材の更新'], ['提出', (x) => x.r.g === '提出・採点']];
    const tabs = el('div', { class: 'mp-n-tabs', role: 'group', 'aria-label': T('通知の種類') });
    const list = el('div', {});
    let cur = 'すべて';
    let full = false;
    const draw = () => {
      tabs.replaceChildren(...TABS.map(([name, test]) => {
        const count = all.filter(test).length;
        return el('button', { type: 'button', class: 'mp-n-tab', 'aria-pressed': String(name === cur), disabled: count || name === 'すべて' ? null : '', onclick: () => { cur = name; full = false; draw(); } }, T(name), el('small', {}, String(count)));
      }));
      const hit = all.filter(TABS.find(([name]) => name === cur)[1]);
      list.replaceChildren(...(hit.length ? (full ? hit : hit.slice(0, 6)).map(row) : [pEmpty(T('通知なし'))]));
      if (!full && hit.length > 6) list.append(el('button', { type: 'button', class: 'mp-p-more', onclick: () => { full = true; draw(); } }, T`ほか${hit.length - 6}件`));
    };
    const foot = el('div', { class: 'mp-p-foot' });
    if (d.unreadcount) {
      foot.append(el('button', { type: 'button', class: 'mp-btn', onclick: async (ev) => {
        ev.target.disabled = true;
        try {
          await api('core_message_mark_all_notifications_as_read', { useridto: userId() });
          all.forEach((x) => { x.n = { ...x.n, read: true }; });
          document.querySelector('#mp-tools [data-p="notice"] .mp-count')?.remove();
          ev.target.remove();
          draw();
        } catch (e) { console.warn('[クマコマ]', e); ev.target.disabled = false; }
      } }, T('すべて既読')));
    }
    foot.append(el('a', { class: 'mp-btn', href: ROOT + '/message/output/popup/notifications.php' }, T('過去の通知')));
    body.replaceChildren(tabs, list, foot);
    draw();
    // 課題や小テストの通知には科目名が入っていないので、授業の中身と照らし合わせて足す
    getMaterials().then((ms) => {
      for (const m of ms) { const id = cmidOf(m.u); if (!byCm.has(id)) byCm.set(id, { id: m.c, name: m.cn }); }
      draw();
    }).catch(() => {});
  }

  async function talkRows() {
    const d = await api('core_message_get_conversations', { userid: userId(), type: null, limitnum: 50, limitfrom: 0, favourites: null, mergeself: true });
    return d.conversations.filter((c) => c.messages.length)
      .sort((a, b) => b.messages[0].timecreated - a.messages[0].timecreated)
      .map((c) => {
        const last = c.messages[0];
        return pRow(`${ROOT}/message/index.php?convid=${c.id}`, null, c.name || (c.members[0] || {}).fullname || T('（名前なし）'),
          (last.useridfrom === userId() ? T('自分: ') : '') + plain(last.text).slice(0, 90), shortDay(last.timecreated), c.unreadcount ? 'mp-p-unread' : '');
      });
  }
  async function talkPanel(body) {
    body.append(pEmpty(T('読み込み中…')));
    const rows = await talkRows();
    body.replaceChildren(...(rows.length ? rows : [pEmpty(T('メッセージなし'))]));
  }

  // 「過去の通知」：授業の番号を授業名に、長い日時を短くする（文字を変えるだけで、押したときの動きは元のまま）
  function tidyNotices() {
    const area = document.querySelector('#page-message-output-popup-notifications [data-region="notification-area"]');
    if (!area) return;
    const byCode = new Map();
    const fix = () => {
      for (const m of area.querySelectorAll('.notification-message')) {
        const t = m.textContent.trim();
        const out = t
          .replace(/^(\d{4}-[\w-]+)(?=\s*[:：])/, (all, code) => byCode.get(code) || all)
          .replace(/\((\d{4}-\d[\w-]+)\)/g, '')
          .replace(/^提出期限\s*\d{4}年\s*(\d+)月\s*(\d+)日\((.)曜日\)\s*(\d+:\d+)\s*[:：]\s*/, '締切 $1/$2($3) $4　')
          .replace(/^あなたは課題「\s*(.+?)\s*」への提出を送信しました。?$/, '提出しました　$1')
          .replace(EN_WHEN, (all) => `Due ${fmtDate(enTime(all))}　`)
          .replace(/^You have submitted (?:your|an) assignment submission for (.+?)\.?$/, 'Submitted　$1')
          .replace(/^あなたには7日以内に提出する必要のある課題があります。?$/, '7日以内に締切の課題があります');
        if (out !== t) m.textContent = out; // 変わったときだけ書く（何度も呼ばれるため）
      }
    };
    new MutationObserver(fix).observe(area, { childList: true, subtree: true });
    const use = (cs) => { for (const c of cs || []) if (c.code) byCode.set(c.code, c.name); fix(); };
    use(coursesNow());
    getCourses().then(use).catch(() => {});
  }

  function mePanel(body) {
    const menu = [...document.querySelectorAll('.usermenu a.dropdown-item[href]')];
    const pick = (re) => (menu.find((a) => re.test(a.getAttribute('href'))) || {}).href;
    const rows = [['プロフィール', pick(/\/user\/profile\.php/)], ['成績一覧', pick(/\/grade\/report\/overview/)], ['自分のファイル', pick(/\/user\/files\.php/)],
      ['コースカテゴリ', ROOT + '/?redirect=0'], ['ログアウト', pick(/\/login\/logout\.php/)]];
    body.append(...rows.filter(([, href]) => href).map(([t, href]) => pRow(href, null, T(t), null, null, t === 'ログアウト' ? 'mp-p-line' : '')));
  }

  function addTools() {
    const nav = document.querySelector('#usernavigation');
    if (!nav || document.getElementById('mp-tools') || !userId() || !nav.querySelector('.usermenu a.dropdown-item[href*="logout"]')) return;
    const countOf = (box) => { const n = box && box.querySelector('[data-region="count-container"]'); return n && !n.classList.contains('hidden') ? parseInt(n.textContent, 10) || 0 : 0; };
    const talkBox = nav.querySelector('[data-region="popover-region-messages"]');
    const initials = ((nav.querySelector('.usermenu .userinitials') || {}).textContent || '').trim();
    const defs = [
      ['search', T('検索'), 'fa-magnifying-glass', searchPanel, 0],
      ['notice', T('通知'), 'fa-bell', noticePanel, countOf(nav.querySelector('.popover-region-notifications'))],
      talkBox && ['talk', T('メッセージ'), 'fa-message', talkPanel, countOf(talkBox)],
      ['me', T('自分のメニュー'), initials ? null : 'fa-user', mePanel, 0],
    ].filter(Boolean);
    let open = null;
    const close = (focus) => {
      if (!open) return;
      open.panel.remove();
      open.btn.setAttribute('aria-expanded', 'false');
      if (focus) open.btn.focus();
      open = null;
    };
    const box = el('div', { id: 'mp-tools' }, defs.map(([key, label, icon, fill, count]) => {
      const btn = el('button', { type: 'button', class: 'mp-tool', 'data-p': key, title: label, 'aria-label': label + (count ? T`（新着${count}件）` : ''), 'aria-expanded': 'false', onclick: async () => {
        const same = open && open.btn === btn;
        close();
        if (same) return;
        const body = el('div', { class: 'mp-p-body' });
        const panel = el('div', { id: 'mp-panel', class: 'mp-panel-' + key, role: 'dialog', 'aria-label': label },
          el('div', { class: 'mp-p-head' }, el('h3', {}, label), el('button', { type: 'button', class: 'mp-btn', onclick: () => close(true) }, T('閉じる'))), body);
        document.body.append(panel);
        btn.setAttribute('aria-expanded', 'true');
        open = { btn, panel };
        try {
          const r = fill(body);
          if (r instanceof HTMLElement) r.focus(); else await r;
        } catch (e) { console.warn('[クマコマ]', e); body.replaceChildren(pEmpty(T('読み込めません。開き直してください'))); }
      } }, icon ? el('i', { class: 'icon fa ' + icon + ' fa-fw', 'aria-hidden': 'true' }) : initials, count ? el('span', { class: 'mp-count' }, String(count)) : null);
      return btn;
    }));
    document.addEventListener('click', (ev) => { if (open && ev.target.isConnected && !open.panel.contains(ev.target) && !box.contains(ev.target)) close(); });
    document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && !ev.isComposing) close(true); });
    // 編集モードは使わないので隠す。入ったままのときだけ、戻せるように残す
    const edit = nav.querySelector('.editmode-switch-form');
    if (edit && edit.querySelector('input[type="checkbox"]:checked')) {
      let e = edit;
      while (e.parentElement !== nav) e = e.parentElement;
      e.classList.add('mp-keep');
    }
    nav.append(box);
    document.body.classList.add('mp-has-tools');
  }

  // メッセージのページ：一覧と会話を分けて、どちらも広く使う
  async function renderTalkPage() {
    const p = new URLSearchParams(location.search);
    if (p.get('convid') || p.get('id') || p.get('user2') || p.get('view')) {
      const app = document.querySelector('[role="main"] .message-app, #region-main .message-app');
      if (!app) return;
      document.body.classList.add('mp-talk-one');
      app.before(el('a', { class: 'mp-btn mp-talk-back', href: ROOT + '/message/index.php' }, T('← 一覧')));
      return;
    }
    const rows = await talkRows();
    mountMain(el('div', { class: 'mp-card' }, el('div', { class: 'mp-card-head' }, el('h3', {}, T('メッセージ'))), rows.length ? rows : pEmpty(T('メッセージなし'))), T('メッセージ'));
    document.body.classList.add('mp-talk-list');
  }

  // プロフィール：授業名を押したら授業へ。使わない項目は隠す
  function tidyProfile() {
    if (location.pathname === '/user/files.php') {
      for (const h of document.querySelectorAll('[role="main"] h2, #page-header h2')) if (h.textContent.trim() === 'プライベートファイル') h.textContent = '自分のファイル';
    }
    const tree = document.querySelector('.userprofile .profile_tree');
    if (!tree) return;
    for (const a of tree.querySelectorAll('a[href*="/user/view.php"]')) {
      const id = new URL(a.href).searchParams.get('course');
      if (!id) continue;
      a.href = `${ROOT}/course/view.php?id=${id}`;
      a.textContent = shortName(a.textContent);
    }
    const self = document.querySelector('#message-user-button');
    if (self && +self.dataset.userid === userId()) self.classList.add('mp-hidden'); // 自分にメッセージは送らない
    for (const t of tree.querySelectorAll('dt')) if (t.textContent.trim() === 'コースプロファイル') t.textContent = '授業';
    const words = { 'フォーラム投稿': '掲示板に書いたもの', 'フォーラムディスカッション': '掲示板で始めた話題', 'My certificates': '修了証' };
    if (!en) for (const a of tree.querySelectorAll('a')) if (words[a.textContent.trim()]) a.textContent = words[a.textContent.trim()];
    const extra = [...tree.querySelectorAll('.node_category')].filter((c) => /^(プライバシーおよびポリシー|レポート|ログイン活動|モバイルアプリ|Privacy and policies|Reports|Login activity|Mobile app|Jitsi)$/.test(((c.querySelector('.lead') || {}).textContent || '').trim()));
    for (const a of tree.querySelectorAll('a[href*="/blog/index.php"], a[href*="/admin/tool/lp/plans.php"]')) if (a.closest('li')) extra.push(a.closest('li'));
    const editLink = tree.querySelector('a[href*="/user/edit.php"], a[href*="/user/editadvanced.php"]');
    if (editLink && editLink.closest('li')) extra.push(editLink.closest('li'));
    const settings = el('section', { class: 'node_category card w-100 mb-3' }, el('div', { class: 'card-body' }, el('a', { href: ROOT + '/user/preferences.php' }, T('設定'))));
    tree.append(settings);
    extra.push(settings);
    extra.forEach((x) => x.classList.add('mp-extra'));
    if (extra.length) {
      const b = el('button', { type: 'button', class: 'mp-btn', onclick: () => { b.textContent = document.body.classList.toggle('mp-show-extra') ? T('隠す') : T('ほかの項目'); } }, T('ほかの項目'));
      tree.after(b);
    }
  }

  // 左上の「md.ku」を、クマコマのロゴに替える（文字も線で描いているので、どの端末でも同じ形）
  function brandLogo() {
    const svg = (html) => { const t = document.createElement('template'); t.innerHTML = html; return t.content.firstChild; };
    // 印は時間割のマス（濃い縦長は2コマ続きの授業）。文字の「コ」の中にも小さなコマを入れた
    const mark = () => svg('<svg class="mp-logo-mark" viewBox="0 0 34 34" aria-hidden="true">'
      + '<rect x="1" y="1" width="9" height="9" rx="2.5" fill="#fbd3a8"/><rect x="24" y="1" width="9" height="9" rx="2.5" fill="#fbd3a8"/><rect x="1" y="12.5" width="9" height="9" rx="2.5" fill="#fbd3a8"/><rect x="12.5" y="24" width="9" height="9" rx="2.5" fill="#fbd3a8"/><rect x="24" y="24" width="9" height="9" rx="2.5" fill="#fbd3a8"/><rect x="12.5" y="1" width="9" height="20.5" rx="2.5" fill="#c2410c"/><rect x="24" y="12.5" width="9" height="9" rx="2.5" fill="#f58a1f"/><rect x="1" y="24" width="9" height="9" rx="2.5" fill="#f58a1f"/></svg>');
    const word = () => svg('<svg class="mp-logo-word" viewBox="0 0 164 41" aria-hidden="true"><g fill="none" stroke="#c2410c" stroke-width="6.6" stroke-linecap="round" stroke-linejoin="round"><path transform="translate(0 0)" d="M15 4C13 12 9 18 4 22M13.5 10H34C32 24 24 33 11 37"/><path transform="translate(41 0)" d="M4 9H36C32 18 27 23 20 28M12.5 20.5L25 36"/><path transform="translate(82 0)" d="M6 9H34V35M5 35H34"/><path transform="translate(123 0)" d="M4 9H36C32 18 27 23 20 28M12.5 20.5L25 36"/></g><rect x="87.5" y="16.8" width="10.5" height="10.5" rx="3" fill="#f58a1f"/></svg>');
    for (const a of document.querySelectorAll('nav.navbar a.navbar-brand, .drawerheader a.navbar-brand')) {
      if (a.textContent.trim() !== 'md.ku') continue;
      a.classList.add('mp-logo');
      a.setAttribute('aria-label', T('クマコマ（Homeへ）'));
      a.title = T('Homeへ');
      a.replaceChildren(mark(), word());
    }
    // スマホでは元のロゴもメニューも出ないので、同じロゴを出す
    const burger = document.querySelector('nav.navbar [data-toggler="drawers"]');
    if (burger && !document.querySelector('.mp-phone-nav')) {
      burger.after(el('div', { class: 'mp-phone-nav' }, el('a', { class: 'mp-logo', href: ROOT + '/my/', 'aria-label': T('クマコマ（Homeへ）') }, mark(), word())));
      burger.classList.add('mp-hidden'); // 中身は Home だけで、ロゴと同じなので開く必要がない
    }
  }

  // ---------- 新しい版のお知らせ ----------
  // Safari では自動で新しくならないので、Home を開いたときに1日1回だけ、配布ページの版の番号を調べる。
  // 送るのは「ファイルをください」という要求だけ。成績・時間割・ログイン情報・見ているページは送らない
  const SITE = 'https://by-shiro3.github.io/kumakoma/';
  const myVersion = () => (typeof GM !== 'undefined' && GM && GM.info && GM.info.script && GM.info.script.version) || '';
  const isVer = (v) => /^\d+(?:\.\d+){1,3}$/.test(v || '');
  const updateUrl = (ver) => `${SITE}${isVer(ver) ? '?v=' + ver : ''}#update`;
  const newer = (a, b) => {
    const x = a.split('.').map(Number); const y = b.split('.').map(Number);
    for (let i = 0; i < 4; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
    return false;
  };
  async function latestVersion() {
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 15000);
    try {
      const res = await fetch(SITE + 'kumakoma.user.js', { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', signal: stop.signal });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      // 番号は先頭に書いてあるので、そこまで読んだらやめる
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let text = '';
      while (text.length < 5000) {
        const { done, value } = await reader.read();
        if (done) break;
        text += dec.decode(value, { stream: true });
        const m = text.match(/@version\s+(\d+(?:\.\d+){1,3})\s/);
        if (m) return m[1];
      }
      return '';
    } finally { clearTimeout(timer); stop.abort(); }
  }
  async function updateNotice() {
    const ver = myVersion();
    const root = document.getElementById('mp-root');
    if (!isVer(ver) || !root) return; // 見本などでは調べない
    let u = LS.get('upd', {});
    const age = Date.now() - (u.t || 0);
    if (age < 0 || age > 24 * 3600e3) {
      u = { ...u, t: Date.now() };
      LS.set('upd', u); // 先に時刻を書く。失敗しても、次は1日後
      try {
        const v = await latestVersion();
        if (v) { u = { ...LS.get('upd', {}), v }; LS.set('upd', u); }
      } catch (e) { console.warn('[クマコマ] 新しい版を調べられませんでした', e); }
    }
    if (!isVer(u.v) || !newer(u.v, ver) || u.hide === u.v || document.querySelector('.mp-upd')) return;
    const bar = el('div', { class: 'mp-upd', role: 'status' },
      el('span', {}, T('新しい版があります')),
      el('a', { class: 'mp-btn', href: updateUrl(ver), target: '_blank', rel: 'noopener noreferrer' }, T('更新する')),
      el('button', { type: 'button', class: 'mp-dl-x', title: T('この版のお知らせを消す'), 'aria-label': T('この版のお知らせを消す'), onclick: () => { LS.set('upd', { ...LS.get('upd', {}), hide: u.v }); bar.remove(); } }, '×'));
    root.prepend(bar);
  }

  // ---------- 作者の印（shiro3）。Mac は上のロゴの隣、スマホはページの一番下 ----------
  function makerSign() {
    if (document.querySelector('.mp-sign')) return;
    const sign = (where) => {
      const t = document.createElement('template');
      t.innerHTML = `<span class="mp-sign mp-sign-${where}" role="img" aria-label="shiro3"><svg viewBox="30 42 1436 438" aria-hidden="true">`
        + '<g fill="none" stroke="#234865" stroke-width="60" stroke-linecap="round" stroke-linejoin="round">'
        + '<path d="M216 244C200 222 170 212 142 212C106 212 80 232 80 264C80 336 224 312 224 380C224 416 192 438 150 438C114 438 84 424 68 400"/>'
        + '<path d="M320 80V440M320 312C320 252 354 216 400 216C446 216 480 252 480 312V440M584 220V440M688 220V440M688 330C688 252 722 216 780 224"/>'
        + '<circle cx="992" cy="328" r="112"/>'
        + '<path d="M1224 140C1238 112 1272 94 1314 94C1368 94 1408 124 1408 172C1408 226 1370 260 1308 260C1378 260 1428 296 1428 352C1428 408 1382 443 1316 443C1270 443 1230 426 1208 396"/>'
        + '</g><circle cx="584" cy="120" r="56" fill="#f7c552"/></svg></span>';
      return t.content.firstChild;
    };
    const brand = document.querySelector('nav.navbar a.navbar-brand.mp-logo');
    if (brand) brand.after(sign('top'));
    const page = document.querySelector('#page');
    if (page) {
      const foot = page.querySelector(':scope > #page-footer');
      const ver = myVersion();
      const box = el('div', { class: 'mp-foot' }, sign('foot'), el('span', {}, T`クマコマ ${ver}（非公式）`.replace(' （', '（')), ' ',
        // 押すと配布ページを開き、版の番号だけを渡す
        el('a', { class: 'mp-foot-update', href: updateUrl(ver), target: '_blank', rel: 'noopener noreferrer' }, T('更新を確認')));
      if (foot) foot.before(box); else page.append(box);
    }
  }

  // ---------- ページの組み立て ----------
  function mountMain(node, origLabel) {
    const main = document.querySelector('[role="main"]');
    if (!main) return;
    document.getElementById('mp-root')?.remove();
    document.body.classList.add('mp-page', 'mp-hide-orig');
    const toggle = el('button', { type: 'button', class: 'mp-btn mp-orig-toggle', title: T`元の${origLabel}`, onclick: () => {
      const hidden = document.body.classList.toggle('mp-hide-orig');
      toggle.textContent = hidden ? T('元の画面') : T('元の画面を隠す');
    } }, T('元の画面'));
    const root = el('section', { id: 'mp-root', class: 'mp-root' }, node, toggle);
    main.prepend(root);
    // Moodleが読み込み直後にメイン領域を描き直すことがあるので、消えたら戻す
    new MutationObserver(() => {
      if (!root.isConnected) (document.querySelector('[role="main"]') || main).prepend(root);
    }).observe(document.body, { childList: true, subtree: true });
  }

  // Home：前回の内容をすぐ出して、裏で新しい内容に替える
  function startHome(big) {
    let courses = coursesNow();
    let events = eventsNow();
    const tt = timetableCard(courses || [], events, { big });
    const dl = big ? null : deadlinesCard(events);
    const cal = big ? null : calendarCard();
    mountMain(big ? tt : el('div', { class: 'mp-stack mp-home' }, el('div', { class: 'mp-grid mp-grid-dash' }, tt, dl), cal), big ? T('マイコース') : T('ダッシュボード'));

    const madeOn = dayKey(new Date());
    let drawnAt = Date.now();
    const refresh = async () => {
      const [e, c] = await Promise.allSettled([getEvents(), getCourses()]);
      const newC = c.status === 'fulfilled' && !same(c.value, courses);
      const newE = e.status === 'fulfilled' && (!same(e.value, events) || Date.now() - drawnAt > 60e3);
      if (newC) courses = c.value;
      if (newE) { events = e.value; drawnAt = Date.now(); }
      if (newC || newE) tt.mpUpdate(courses, events);
      if (dl && newE) dl.mpUpdate(events);
      if (e.status === 'rejected') {
        console.warn('[クマコマ] 締切を取得できませんでした', e.reason);
        if (dl) dl.mpUpdate(events, events ? T('更新できませんでした。前回の内容です') : T('読み込めませんでした'));
      }
      if (c.status === 'rejected') {
        console.warn('[クマコマ] コースを取得できませんでした', c.reason);
        tt.mpFail();
      }
    };
    refresh();
    // 提出物を消した・戻したとき：時間割の「あと◯日」も合わせる（一覧とカレンダーは自分で直す）
    onHidden(() => { const e = eventsNow(); if (e) { events = e; tt.mpUpdate(null, e); } });
    // しばらくして戻ってきたとき：日付が変わっていれば開き直し、そうでなければ中身だけ新しくする
    const back = () => {
      if (document.visibilityState !== 'visible' || tt.mpEditing()) return;
      if (dayKey(new Date()) !== madeOn) { location.reload(); return; }
      refresh();
      if (cal && Date.now() - drawnAt > 10 * 60e3) cal.mpUpdate();
    };
    document.addEventListener('visibilitychange', back);
    addEventListener('pageshow', (ev) => { if (ev.persisted) back(); });
  }

  // ---------- 案①②: コースページ（今週と締切前の回だけ開く＋絞り込み検索） ----------
  // ---------- 評定ページ（ユーザレポート）を見やすく ----------
  function renderGrades() {
    const table = document.querySelector('table.user-grade');
    if (!table || document.getElementById('mp-grades')) return;
    const num = (t) => { const v = parseFloat((t || '').replace(/[^\d.\-]/g, '')); return Number.isFinite(v) ? v : null; };
    const cellText = (tr, col) => ((tr.querySelector('.column-' + col) || {}).textContent || '').replace(/\s+/g, ' ').trim();
    const items = [];
    let total = null;
    for (const tr of table.querySelectorAll('tbody tr')) {
      const nameCell = tr.querySelector('.column-itemname');
      if (!nameCell) continue;
      const gradeCell = tr.querySelector('.column-grade');
      const grade = gradeCell ? (gradeCell.querySelector('.d-flex > div') || gradeCell).textContent.trim() : '';
      const range = cellText(tr, 'range');
      const pct = num(cellText(tr, 'percentage'));
      const feedback = cellText(tr, 'feedback');
      if (nameCell.classList.contains('category') || nameCell.classList.contains('baggt') || /coursetotal|categoryitem/.test(tr.className + nameCell.className)) {
        if (/合計|total/i.test(nameCell.textContent)) total = { grade, range, pct };
        continue;
      }
      const a = nameCell.querySelector('a');
      const type = ((nameCell.querySelector('.small') || {}).textContent || '').trim();
      const name = ((a || nameCell.querySelector('.rowtitle') || nameCell).textContent || '').trim();
      if (!name) continue;
      if (/^(総計|コース合計|Course total)/i.test(name)) { total = { grade, range, pct }; continue; }
      items.push({ name, href: a && a.href, type, grade, range, pct, feedback });
    }
    if (!items.length && !total) return;

    // 満点や割合の列を隠しているコースもあるので、採点済みかどうかは点数の有無で決める
    const has = (g) => !!g && !/^[-–—]$/.test(g);
    const graded = items.filter((i) => has(i.grade));
    const waiting = items.filter((i) => !has(i.grade) && i.grade !== '');
    const noGrade = items.filter((i) => i.grade === ''); // 点数がつかない項目（動画など）
    const withPct = graded.filter((i) => i.pct != null);
    const avg = withPct.length ? withPct.reduce((sum, i) => sum + i.pct, 0) / withPct.length : null;
    const level = (i) => (!has(i.grade) ? 'none' : i.pct == null ? 'plain' : i.pct >= 80 ? 'good' : i.pct >= 60 ? 'mid' : 'low');
    const trim0 = (t) => t.replace(/(\d+)\.(\d*?)0+(?!\d)/g, (m, a, b) => (b ? `${a}.${b}` : a));

    // 「1なら出席」「1ならば合格」は、数字ではなく言葉で出す
    const scoreOf = (i) => {
      if (i.grade === '') return [];
      if (!has(i.grade)) return [maxOf(i)];
      const m = i.name.match(/[（(]\s*1\s*なら(?:ば)?\s*(出席|合格)\s*[）)]/);
      if (m && num(i.grade) === 1) return [`✓ ${T(m[1])}`];
      if (m && num(i.grade) === 0) return [m[1] === T('出席') ? T('欠席') : T('不合格')];
      return [trim0(i.grade), maxOf(i)];
    };
    const maxOf = (i) => (/\d/.test(i.range) ? el('small', {}, ' / ' + i.range.replace(/^0[–-]/, '')) : null);

    const course = shortName((document.title.split('|')[1] || '').trim());
    const row = (i) => el(i.href ? 'a' : 'div', { class: 'mp-gr-row mp-gr-' + level(i), href: i.href || null },
      el('span', { class: 'mp-gr-type' }, /計算済み|手動|calculated|manual/i.test(i.type) ? T('成績') : (i.type || '—')),
      el('span', { class: 'mp-gr-name' }, stripCourse(has(i.grade) ? nameWithoutDue(i.name) : i.name, course).replace(/[（(]\s*1\s*なら(?:ば)?\s*(出席|合格)\s*[）)]/, ''), i.feedback ? el('span', { class: 'mp-gr-fb' }, i.feedback) : null),
      el('span', { class: 'mp-gr-score' }, scoreOf(i)),
      el('span', { class: 'mp-gr-bar' }, el('span', { style: `width:${Math.max(0, Math.min(100, i.pct || 0))}%` })),
      el('span', { class: 'mp-gr-pct' }, i.pct == null ? '' : `${Math.round(i.pct)}%`));
    const fold = (label, list, open) => (list.length ? el('details', { class: 'mp-gr-fold', open: open ? '' : false },
      el('summary', {}, T`${label}（${list.length}）`), list.map(row)) : null);

    const head = el('div', { class: 'mp-gr-summary' },
      graded.length + waiting.length
        ? el('div', { class: 'mp-gr-stat' }, el('span', {}, T('採点済み')), el('b', {}, `${graded.length} / ${graded.length + waiting.length}`))
        : el('span', { class: 'mp-gr-note' }, T('点数のつく項目なし')),
      avg == null ? null : el('div', { class: 'mp-gr-stat' }, el('span', {}, T('平均')), el('b', {}, `${avg.toFixed(0)}%`)),
      total && has(total.grade) ? el('div', { class: 'mp-gr-stat' }, el('span', {}, T('合計')), el('b', {}, trim0(total.grade)), maxOf(total)) : null,
      graded.length && !withPct.length ? el('span', { class: 'mp-gr-note' }, T('満点は非公開')) : null);

    const box = el('div', { id: 'mp-grades', class: 'mp-card mp-gr' + (withPct.length ? '' : ' mp-gr-nopct') },
      el('div', { class: 'mp-card-head' }, el('h3', {}, course || T('評定'))), head,
      el('div', { class: 'mp-gr-list' }, graded.map(row),
        fold(T('未採点'), waiting, !graded.length),
        fold(T('採点対象外'), noGrade, false)));
    mountMain(box, T('評定表'));
    document.body.classList.add('mp-grades-page');
  }

  // ---------- コースページ: 先生の並べ方によらない「日付順」表示 ----------
  const half = (t) => (t || '').replace(/[！-～]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/[\s\u3000]+/g, ' ').trim();
  const MON_SRC = '(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sept?(?:ember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)';
  const DATE_SRC = '(?<!\\d)(?:20)?\\d{2}(?:0[1-9]|1[0-2])(?:[0-2]\\d|3[01])(?!\\d)|\\d{1,2} ?月 ?\\d{1,2} ?日|(?<![\\d/])\\d{1,2}/\\d{1,2}(?![\\d/])'
    + `|(?<!\\d)\\d{1,2} ${MON_SRC}(?![A-Za-z])|(?<![A-Za-z])${MON_SRC} \\d{1,2}(?!\\d)`; // 英語で表示すると、週の題名が「30 December - 5 January」になる
  const DOW_SRC = '(?: ?\\([日月火水木金土](?:曜日?)?\\)| ?\\((?:Sun|Mon|Tue|Wed|Thu|Fri|Sat)[a-z]*\\))?';
  // 締切や更新の日付は授業の日付ではないので除く
  const dropDeadline = (t) => t
    .replace(/\([^()]*更新[^()]*\)/g, '')
    .replace(new RegExp(`(?:〆切?|締め?切り?)[:： ]*(?:${DATE_SRC})`, 'g'), '')
    .replace(new RegExp(`(?:${DATE_SRC})${DOW_SRC} ?(?:締め?切り?|〆切?|まで)`, 'g'), '');
  function lessonDate(text) {
    const m = dropDeadline(half(text)).match(new RegExp(DATE_SRC));
    if (!m) return null;
    const now = new Date();
    const ay = now.getMonth() + 1 >= 4 ? now.getFullYear() : now.getFullYear() - 1; // 年度
    let mo; let d;
    if (/^\d{6,8}$/.test(m[0])) {
      const s = m[0].slice(-6);
      mo = +s.slice(2, 4); d = +s.slice(4);
      if (2000 + +s.slice(0, 2) !== (mo >= 4 ? ay : ay + 1)) return null; // 去年の資料など
    } else if (/[A-Z]/.test(m[0])) {
      mo = monthNo(m[0].match(/[A-Za-z]+/)[0]); d = +m[0].match(/\d+/)[0];
    } else [mo, d] = m[0].match(/\d+/g).map(Number);
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    return new Date(mo >= 4 ? ay : ay + 1, mo - 1, d).getTime();
  }
  // 回のタイトルから日付を除く
  const stripDate = (text) => {
    const t = half(text);
    const r = t
      .replace(/\(([^()]*)\)/g, (m, x) => {
        const y = x.replace(new RegExp(DATE_SRC, 'g'), '');
        if (y === x) return m;
        const z = y.replace(/^[\s~〜、,・-]+|[\s~〜、,・-]+$/g, '');
        return z ? `(${z})` : '';
      })
      .replace(new RegExp(`(?:${DATE_SRC})${DOW_SRC}`, 'g'), ' ')
      .replace(/\([日月火水木金土]曜日?\)/g, '').replace(/ +/g, ' ').trim()
      .replace(/^[\s~〜、,・–-]+$/, ''); // 「12月30日 - 1月5日」のように、日付だけの題名
    return r || (lessonDate(t) == null ? t : '');
  };
  // 資料名は、先頭の日付だけ除く（途中の日付を消すと文が崩れるので残す）
  const stripLead = (text) => {
    const t = half(text);
    if (/休講/.test(t) && t.length < 40) return T('休講');
    const r = t.replace(new RegExp(`^(?:${DATE_SRC})${DOW_SRC}(?:の範囲の|の)?[\\s_・、,:]*`), '');
    return r || t;
  };
  // 「見本の授業(S)資料_12」のように、資料名の先頭にある授業名を省く
  const ROMAN = { 'Ⅰ': 'I', 'Ⅱ': 'II', 'Ⅲ': 'III', 'Ⅳ': 'IV', 'ⅰ': 'i', 'ⅱ': 'ii', 'ⅲ': 'iii', 'ⅳ': 'iv' };
  const stripCourse = (name, course) => {
    const c = half(course);
    if (c.length < 3) return name;
    const esc = c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      .replace(/線[形型]/g, '線[形型]') // 書き方のゆれ
      .replace(/[Ⅰ-Ⅳⅰ-ⅳ]/g, (x) => `(?:${x}|${ROMAN[x]})`);
    const cls = '(?:\\((?![^)]*[第回分])[^)]{1,8}\\))?'; // 「(S)」「(1・2組)」のようなクラスの印
    const r = half(name).replace(new RegExp(`^(?:【${esc}${cls}】|${esc}${cls})[\\s_・:-]*`), '').replace(/^\(([^()]*)\)$/, '$1');
    return r !== half(name) && r.length >= 2 && !/^[.(のはにをでがとも]/.test(r) ? r : name; // 文や拡張子の途中で切れるなら、元のまま
  };
  // 行の見出しに「第4回」とあれば、中の「第4回目小テスト」は「小テスト」だけにする
  const stripNo = (name, no) => {
    if (no == null) return name;
    const n = `第? ?0*${no} ?(?:回目|回|週目|週|章|講(?!義))`;
    const t = half(name);
    const out = t
      .replace(new RegExp(`^(?:[【(\\[] ?${n} ?[】)\\]]|${n})の?[\\s_・:、.-]*`), '')
      .replace(new RegExp(`(.)\\(${n}\\)`), '$1').trim();
    if (new RegExp(`^${n}$`).test(t)) return T('資料'); // 「第9回」だけの資料
    return out !== t && out.length >= 2 && !/^(?:[はにをでがとも)]|\d+ ?[回週章])/.test(out) ? out : name; // 「第13章・14章」は切らない
  };
  // 「⑫」だけの題名は「第12回」に。「第7回社会の中で」は読みやすいように間をあける
  const lessonTitle = (t) => {
    const i = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳'.indexOf(t.replace(/\s*20\d\d年$/, ''));
    if (i >= 0 && t) return `第${i + 1}回`;
    return t.replace(/^(第 ?\d+ ?回)(?=[^\s目講授の・:~〜\-/、,()【「])/, '$1 ');
  };
  const plainText = (n) => { const c = n.cloneNode(true); c.querySelectorAll('script,style,.sr-only,.accesshide').forEach((x) => x.remove()); return half(c.textContent); };
  const lessonNo = (t) => {
    const m = half(t).match(/第 ?(\d+) ?(?:回|週|章|講)|(?:chapter|lesson|unit|week) ?(\d+)/i);
    if (m) return +(m[1] || m[2]);
    const c = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳'.indexOf(half(t)[0]);
    return half(t) && c >= 0 ? c + 1 : null;
  };
  const MOD_NAME = { assign: '課題', quiz: '小テスト', workshop: '課題', questionnaire: 'アンケート', feedback: 'アンケート', choice: '投票', forum: '掲示板', url: 'リンク', lti: '動画など', zoom: 'Zoom', folder: 'フォルダ', pdfjsfolder: 'フォルダ', label: '説明' };

  // sections → { lessons: 日付・回ごと, topics: 日付のないもの }
  function sortCourse(sections, deadlineOf, courseName) {
    const lessons = new Map();
    const topics = new Map();
    const lesson = (key, init) => { if (!lessons.has(key)) lessons.set(key, { titles: [], items: [], ...init }); return lessons.get(key); };
    const topic = (name) => { if (!topics.has(name)) topics.set(name, []); return topics.get(name); };

    sections.forEach((s, si) => {
      const title = ((s.querySelector('.sectionname') || {}).textContent || '').trim();
      const items = [];
      const sum = s.querySelector('.summarytext');
      if (sum && (sum.textContent.trim() || sum.querySelector('img,iframe,video'))) items.push({ mod: 'label', name: plainText(sum) || T('説明'), node: sum });
      for (const a of s.querySelectorAll('li.activity')) {
        const mod = ([...a.classList].find((c) => c.startsWith('modtype_')) || '').slice(8);
        const link = a.querySelector('.activityname a, a.aalink');
        const inst = a.querySelector('.instancename');
        let name = inst ? (inst.firstChild || inst).textContent : '';
        if (!name.trim()) { const alt = a.querySelector('.activity-altcontent, .description') || a.querySelector('.activity-item'); name = (alt && plainText(alt)) || T('説明'); }
        items.push({ mod, name: half(name), href: link && link.href, node: a, cmid: a.dataset.id });
      }
      if (!items.length) return;

      const sDate = lessonDate(title);
      const no = lessonNo(title);
      const own = items.map((i) => (i.mod === 'label' && i.name.length > 50 ? null : lessonDate(i.name))); // 長い説明文の中の日付は使わない
      if (sDate || no != null) {
        // 授業の回：中身はまとめて1行に。ただし1週間以上ずれた日付の資料は、その日付の行へ
        const g = sDate ? lesson('d' + sDate, { date: sDate, no }) : lesson('s' + si, { no, order: si });
        const label = lessonTitle(stripCourse(stripDate(title), courseName));
        if (label && lessonDate(label) == null && !g.titles.includes(label)) g.titles.push(label);
        if (g.no == null) g.no = no;
        items.forEach((it, i) => {
          if (sDate && own[i] && Math.abs(own[i] - sDate) > 6 * 86400e3) lesson('d' + own[i], { date: own[i] }).items.push(it);
          else g.items.push(it);
        });
        if (!sDate) {
          const ds = own.filter(Boolean);
          if (ds.length) { g.date = Math.min(...ds); g.dateTo = Math.max(...ds); }
          else {
            const dl = items.map((i) => deadlineOf(i.cmid)).filter(Boolean);
            if (dl.length) { g.date = new Date(Math.min(...dl) * 1000).setHours(0, 0, 0, 0); g.isDeadline = true; }
          }
        }
      } else {
        items.forEach((it, i) => {
          if (own[i] && !/zoom/i.test(it.name)) {
            if (si > 0) it.sec = half(title); // 日付を除くと何かわからなくなるときに使う
            lesson('d' + own[i], { date: own[i] }).items.push(it); return; }
          if (si > 0 && title) topic(half(title)).push(it);
          else if (/解答|略解|答え/.test(it.name)) topic(T('解答例')).push(it);
          else if (/^(assign|quiz|workshop)$/.test(it.mod)) topic(T('課題・テスト')).push(it);
          else topic(T('お知らせ・その他')).push(it);
        });
      }
    });

    // 日付のない回は、ひとつ前の回のすぐ後ろに置く
    const list = [...lessons.values()].filter((g) => g.items.length);
    let prev = 0;
    for (const g of list.filter((x) => x.no != null).sort((a, b) => a.no - b.no)) {
      if (g.date) prev = g.date; else g.key = prev + g.no * 1000;
    }
    for (const g of list) if (g.key == null) g.key = g.dateTo || g.date;
    list.sort((a, b) => b.key - a.key);
    return { lessons: list, topics: [...topics].map(([name, items]) => ({ name, items })) };
  }

  function byDateView(sections, pendingById, showOrig) {
    const md = (t) => mdOnly(new Date(t));
    const mdw = (t) => mdDow(new Date(t));
    const root = el('div', { class: 'mp-bd' });
    const courseName = shortName((document.querySelector('#page-header h1') || {}).textContent || '');
    const today = new Date().setHours(0, 0, 0, 0);

    const chip = (it, strip, no) => {
      const e = pendingById.get(it.cmid);
      const full = it.name;
      let name = full;
      if (it.mod !== 'label') {
        name = stripCourse(strip ? stripLead(full) : full, courseName);
        if (strip) name = stripNo(stripLead(name), no);
        // 締切は、横に「あと◯日」が出ているか、もう過ぎていれば題名から省く
        if (e) name = nameWithoutDue(name, shownTime(e));
        else if (duePassed(name)) name = nameWithoutDue(name);
        if (strip && it.sec && /^(?:授業|講義)?の?分?$/.test(name)) name = it.sec; // 「11/17授業分」など
      } else if (strip) name = stripLead(full);
      if (name.length > 60) name = name.slice(0, 58) + '…';
      const kind = it.mod !== 'label' && MOD_NAME[it.mod] && ![MOD_NAME[it.mod], T(MOD_NAME[it.mod])].some((k) => name.toLowerCase().includes(k.toLowerCase())) ? T(MOD_NAME[it.mod]) : null;
      return el(it.href ? 'a' : 'button', {
        class: 'mp-bd-item' + (e && !isClosed(e) ? ' mp-bd-due' : '') + (/休講/.test(full) && full.length < 40 ? ' mp-bd-off' : '') + (it.mod === 'label' ? ' mp-bd-note' : ''),
        href: it.href || null, type: it.href ? null : 'button', title: full.slice(0, 300),
        onclick: it.href ? null : () => showOrig(it.node),
      }, kind ? el('span', { class: 'mp-bd-kind' }, kind) : null, el('span', {}, name),
      e ? el('span', { class: 'mp-pill mp-' + timeInfo(e).level }, timeInfo(e).text) : null);
    };

    const duePassed = (name) => {
      const m = name.match(DUE_IN_NAME);
      const t = m && lessonDate(`${m[1]}/${m[2]}`);
      return !!t && t < today;
    };

    const draw = (deadlineOf) => {
      const { lessons, topics } = sortCourse(sections, deadlineOf, courseName);
      const isFuture = (g) => g.date && !g.isDeadline && g.date > today;
      const newest = lessons.find((g) => !isFuture(g) && g.date && !g.isDeadline);
      // 「第4回」だけの見出しは、日付の横（Mac では下）に小さく出す
      const shortNo = (g) => (g.date && g.titles.length === 1 && /^第 ?\d+ ?(?:回目?|週目?|章|講)$/.test(g.titles[0]) ? g.titles[0] : null);
      const row = (g) => el('div', { class: 'mp-bd-row' + (g === newest ? ' mp-bd-new' : '') + (g.items.length === 1 && g.items[0].mod === 'label' ? ' mp-bd-lone' : '') },
        el('div', { class: 'mp-bd-date' },
          g.date
            ? [el('b', {}, (g.isDeadline ? (en ? 'Due ' : '〆') : '') + (g.dateTo && g.dateTo !== g.date ? `${md(g.date)}〜${md(g.dateTo)}` : mdw(g.date))),
              g === newest ? el('span', { class: 'mp-bd-badge' }, g.date === today ? T('今日') : T('最新')) : null,
              shortNo(g) ? el('span', { class: 'mp-bd-no' }, shortNo(g)) : null]
            : el('b', {}, g.no != null ? T`第${g.no}回` : '—')),
        el('div', { class: 'mp-bd-body' },
          g.titles.length && !shortNo(g) && (g.date || g.titles[0] !== T`第${g.no}回`) ? el('div', { class: 'mp-bd-title' }, g.titles.join(' ／ ')) : null,
          el('div', { class: 'mp-bd-items' }, g.items.map((i) => chip(i, true, g.no)))));
      const future = lessons.filter(isFuture);
      const past = lessons.filter((g) => !isFuture(g));
      const left = lessons.length ? el('div', { class: 'mp-card mp-bd-main' },
        future.length ? el('details', { class: 'mp-bd-future', open: past.length ? false : '' }, el('summary', {}, T`今後の授業（${future.length}）`), future.map(row)) : null,
        past.map(row)) : null;
      const right = topics.length ? el('div', { class: 'mp-bd-side' }, topics.map((t) => el('div', { class: 'mp-card' },
        el('h4', {}, t.name), el('div', { class: 'mp-bd-list' }, t.items.map((i) => chip(i, false)))))) : null;
      root.className = 'mp-bd' + (left && right ? ' mp-bd-two' : '') + (!left ? ' mp-bd-only-side' : '');
      root.replaceChildren(...[left, right].filter(Boolean));
      if (!left && !right) root.append(el('div', { class: 'mp-card mp-empty' }, T('資料なし')));
      return lessons;
    };

    const first = draw(() => null);
    // 日付がわからない回があれば、課題の締切日を目安にする
    if (first.some((g) => !g.date)) {
      (async () => {
        const by = new Map();
        const n = new Date();
        await Promise.all([-5, -4, -3, -2, -1, 0, 1].map(async (k) => {
          const x = new Date(n.getFullYear(), n.getMonth() + k, 1);
          try {
            for (const e of await getMonth(x.getFullYear(), x.getMonth() + 1)) {
              const id = String(e.cmid || '');
              if (id && (!by.has(id) || shownTime(e) < by.get(id))) by.set(id, shownTime(e));
            }
          } catch { /* 取れなくても第◯回の順で出る */ }
        }));
        if (by.size) draw((id) => by.get(String(id)));
      })();
    }
    return root;
  }

  function enhanceCourse(events) {
    const sections = [...new Set(document.querySelectorAll('li.section.course-section, ul.topics > li.section, ul.weeks > li.section'))];
    if (!sections.length || document.getElementById('mp-search')) return;

    const parts = (s) => ({
      content: s.querySelector('.course-content-item-content, [id^="coursecontentcollapse"]'),
      btn: s.querySelector('a.icons-collapse-expand, [data-toggle="collapse"], [data-bs-toggle="collapse"]'),
    });
    const isOpen = (s) => { const { content } = parts(s); return !content || content.classList.contains('show'); };
    const setOpen = (s, open) => {
      const { content, btn } = parts(s);
      if (!content) return;
      content.classList.toggle('show', open);
      if (btn) { btn.classList.toggle('collapsed', !open); btn.setAttribute('aria-expanded', String(open)); }
    };

    const now = Date.now() / 1000;
    const dueIds = new Set(events.filter((e) => isDue(e) && e.time > now && e.url)
      .map((e) => (e.url.match(/[?&]id=(\d+)/) || [])[1]).filter(Boolean));
    const hasDue = (s) => [...s.querySelectorAll('li.activity')]
      .some((a) => dueIds.has(a.dataset.id || (a.id.match(/\d+/) || [])[0]));
    const current = sections.find((s) => s.classList.contains('current'));
    if ((current || dueIds.size) && LS.get('autoCollapse', true)) {
      sections.forEach((s, i) => { if (i > 0) setOpen(s, s === current || hasDue(s)); });
    }

    const autoBox = el('label', { class: 'mp-check' },
      el('input', { type: 'checkbox', checked: LS.get('autoCollapse', true) ? '' : false, onchange: (ev) => LS.set('autoCollapse', ev.target.checked) }),
      T('今週・締切前だけ開く'));

    // 回へジャンプするボタン（押すとその回を開いてスクロール）
    // 回の名前より日付のほうが覚えやすいので、タイトルの日付（12/10、260926、12月1日 など）を読み取って主役にする
    const titleOf = (s) => ((s.querySelector('.sectionname') || {}).textContent || '').trim();
    const titleDate = (t) => {
      const n = t.normalize('NFKC');
      let m; let mo; let d;
      if ((m = n.match(/(?:^|\D)(?:20)?(\d{2})(0[1-9]|1[0-2])([0-2]\d|3[01])(?!\d)/))) { mo = +m[2]; d = +m[3]; }
      else if ((m = n.match(/(\d{1,2})\s*月\s*(\d{1,2})\s*日/))) { mo = +m[1]; d = +m[2]; }
      else if ((m = n.match(/(?:^|\D)(\d{1,2})\/(\d{1,2})(?!\d)/))) { mo = +m[1]; d = +m[2]; }
      else { const t1 = lessonDate(n); return t1 ? new Date(t1) : null; } // 英語の月の名前など
      if (!mo || mo > 12 || !d || d > 31) return null;
      const t0 = new Date();
      const ay = t0.getMonth() + 1 >= 4 ? t0.getFullYear() : t0.getFullYear() - 1; // 年度
      return new Date(mo >= 4 ? ay : ay + 1, mo - 1, d);
    };
    const fmtMD = mdDow;
    const shortTitle = (s) => {
      const t = titleOf(s).normalize('NFKC');
      const m = t.match(/第\s*\d+\s*(回|週)|^[①-⑳]/);
      return m ? m[0].replace(/\s/g, '') : (t.length > 7 ? t.slice(0, 6) + '…' : t);
    };
    const chipLabel = (s, dateText) => {
      const sub = shortTitle(s);
      if (!dateText) return [sub];
      const hasNo = /第\s*\d+\s*(回|週)|^[①-⑳]/.test(titleOf(s).normalize('NFKC'));
      if (hasNo) return [el('b', {}, dateText), el('small', {}, sub)];
      // 番号がない回は、タイトルから日付を除いた頭の数文字を添える
      const rest = titleOf(s).normalize('NFKC')
        .replace(/(20)?\d{6,8}|\d{1,2}\s*月\s*\d{1,2}\s*日|\d{1,2}\/\d{1,2}|[(（][^)）]*[)）]|[0-9:~〜～\s・、,]+/g, ' ').trim().split(/\s+/)[0] || '';
      return [el('b', {}, dateText), rest ? el('small', {}, rest.length > 6 ? rest.slice(0, 5) + '…' : rest) : null];
    };
    const chipOf = new Map();
    const jumps = el('div', { class: 'mp-jumps' }, sections.slice(1).map((s) => { const dt = titleDate(titleOf(s)); const b = el('button', {
      type: 'button',
      class: 'mp-jump' + (s === current ? ' mp-jump-cur' : '') + (hasDue(s) ? ' mp-jump-due' : ''),
      title: ((s.querySelector('.sectionname') || {}).textContent || '').trim(),
      onclick: () => {
        setOpen(s, true);
        const top = s.getBoundingClientRect().top + scrollY - (box.getBoundingClientRect().bottom - box.getBoundingClientRect().top) - parseFloat(getComputedStyle(box).top || 0) - 8;
        scrollTo({ top, behavior: 'smooth' });
        s.classList.remove('mp-flash'); void s.offsetWidth; s.classList.add('mp-flash');
      },
    }, chipLabel(s, dt && fmtMD(dt))); if (!dt) chipOf.set(s, b); return b; }));

    // タイトルに日付がない回は、その回の課題の締切日を目安として出す
    if (chipOf.size) {
      (async () => {
        const t0 = new Date();
        const months = [];
        for (let k = -5; k <= 1; k++) { const x = new Date(t0.getFullYear(), t0.getMonth() + k, 1); months.push([x.getFullYear(), x.getMonth() + 1]); }
        const firstByCm = new Map();
        for (const [y, m] of months) {
          let list = [];
          try { list = await getMonth(y, m); } catch { /* 取れなくてもよい */ }
          for (const e of list) if (e.cmid && (!firstByCm.has(e.cmid) || shownTime(e) < firstByCm.get(e.cmid))) firstByCm.set(e.cmid, shownTime(e));
        }
        for (const [s, b] of chipOf) {
          const times = [...s.querySelectorAll('li.activity')].map((a) => firstByCm.get(+a.dataset.id)).filter(Boolean);
          if (!times.length) continue;
          const dt = new Date(Math.min(...times) * 1000);
          b.replaceChildren(el('b', {}, (en ? 'Due ' : '〆') + fmtMD(dt)), el('small', {}, shortTitle(s)));
          b.title += T('\n（タイトルに日付がないので、この回の課題の締切日を表示しています）');
          const h = s.querySelector('.sectionname');
          if (h && !s.querySelector('.mp-sec-date')) h.after(el('span', { class: 'mp-sec-date', title: T('この回の課題の締切日') }, T`締切 ${fmtMD(dt)}`));
        }
      })();
    }

    const box = el('div', { id: 'mp-search', class: 'mp-search' },
      el('div', { class: 'mp-search-row' }, el('span', { class: 'mp-search-label' }, T('回へ移動')), el('span', { class: 'mp-grow' }), autoBox),
      jumps);
    const list = sections[0].parentElement;
    list.parentElement.insertBefore(box, list);

    // このコースの提出物（未提出のものだけ）を一番上に
    let noneDue = null;
    const courseId = +((document.body.className.match(/\bcourse-(\d+)\b/) || [])[1] || 0);
    if (courseId) {
      const mine = (e) => e.courseId === courseId;
      // 自分で消したものだけが残っているときも、「未提出なし」とは出さずに一覧を出す
      if (events.some((e) => mine(e) && isDue(e) && !isClosed(e)) || hiddenNow().some(mine)) {
        const card = deadlinesCard(events, T('提出物'), mine);
        card.classList.add('mp-course-dl');
        list.parentElement.insertBefore(card, box);
      } else {
        // 未提出がないときは1行だけ
        noneDue = el('span', { class: 'mp-none-due' }, events.some((e) => mine(e) && isClosed(e)) ? T('受付中の課題なし') : T('✓ 未提出なし'));
      }
    }

    // 各課題の横に「未提出・あと○日」を表示
    const pendingById = new Map();
    for (const e of events) {
      if (!isDue(e) || !e.url) continue;
      const id = (e.url.match(/[?&]id=(\d+)/) || [])[1];
      if (id && !pendingById.has(id)) pendingById.set(id, e);
    }
    for (const a of document.querySelectorAll('li.activity')) {
      const e = pendingById.get(a.dataset.id || (a.id.match(/\d+/) || [])[0]);
      const name = a.querySelector('.activityname');
      if (!e || !name || a.querySelector('.mp-act-pill')) continue;
      const r = timeInfo(e);
      name.append(el('span', { class: 'mp-pill mp-act-pill mp-' + r.level }, e.time > now ? T`未提出・${r.text}` : r.text));
    }

    // 閉じている回にも中身を1行で見せる（開かなくても何があるかわかる）
    const TYPE = { assign: '課題', quiz: '小テスト', resource: 'ファイル', folder: 'フォルダ', pdfjsfolder: 'フォルダ', url: 'リンク', page: 'ページ', forum: '掲示板', feedback: 'アンケート', questionnaire: 'アンケート', choice: '投票', lesson: 'レッスン', h5pactivity: 'H5P', scorm: '教材', workshop: 'ワークショップ', glossary: '用語集', lti: '外部ツール', zoom: 'Zoom' };
    for (const s of sections) {
      const item = s.querySelector('.section-item') || s;
      if (item.querySelector(':scope > .mp-peek')) continue;
      const acts = [...s.querySelectorAll('li.activity')].filter((a) => a.querySelector('a.aalink, .activityname a'));
      const peek = el('div', { class: 'mp-peek' });
      if (!acts.length) {
        peek.append(el('span', { class: 'mp-peek-empty' }, T('資料なし')));
      } else {
        for (const a of acts) {
          const link = a.querySelector('.activityname a, a.aalink');
          const inst = a.querySelector('.instancename');
          const raw = inst ? (inst.firstChild ? inst.firstChild.textContent : inst.textContent) : link.textContent;
          const nameText = raw.replace(/^\s*【[^】]*】\s*/, '').trim();
          const mod = ([...a.classList].find((c) => c.startsWith('modtype_')) || '').slice(8);
          const due = pendingById.get(a.dataset.id);
          peek.append(el('a', { class: 'mp-peek-chip' + (due ? ' mp-peek-due' : ''), href: link.href, title: raw.trim() },
            TYPE[mod] ? el('span', { class: 'mp-peek-type' }, T(TYPE[mod])) : null,
            nameText));
        }
      }
      const header = item.querySelector('.course-section-header');
      if (header) header.after(peek); else item.prepend(peek);
    }

    // 「日付順」と「先生の並び」の切り替え
    const bar = el('div', { class: 'mp-viewbar' });
    const view = byDateView(sections, pendingById, (node) => {
      setView('orig', false);
      const s = node.closest('li.section');
      if (s) setOpen(s, true);
      node.scrollIntoView({ block: 'center' });
      if (s) { s.classList.remove('mp-flash'); void s.offsetWidth; s.classList.add('mp-flash'); }
    });
    const setView = (v, save = true) => {
      document.body.classList.toggle('mp-by-date', v === 'date');
      for (const b of bar.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.v === v));
      if (save) LS.set('courseView', v);
    };
    bar.append(noneDue || '', el('span', { class: 'mp-grow' }),
      ...[['date', '日付順'], ['orig', '先生の並び']].map(([v, t]) => el('button', { type: 'button', class: 'mp-seg', 'data-v': v, onclick: () => setView(v) }, T(t))));
    list.classList.add('mp-orig-list');
    if (sections.length < 2) box.classList.add('mp-hidden');
    list.parentElement.insertBefore(bar, box);
    list.parentElement.insertBefore(view, box);
    // 1回分だけのページは並べ替えずにそのまま見せる
    const single = document.body.classList.contains('single-section-page');
    setView(single ? 'orig' : LS.get('courseView', 'date'), false);
    if (single) { bar.classList.add('mp-hidden'); setOpen(sections[0], true); }

    // コース名の「(2026-00-00000)」を消して短く
    const h1 = document.querySelector('#page-header h1');
    if (h1) h1.textContent = shortName(h1.textContent);
    document.body.classList.add('mp-course');
  }

  // ---------- 元のMoodleの画面をそろえる ----------
  function polish() {
    // パンくずのコース番号を、コース名に
    for (const a of document.querySelectorAll('.breadcrumb a[href*="/course/view.php"][title]')) a.textContent = shortName(a.title);
    const h1 = document.querySelector('#page-header h1');
    if (h1 && !h1.children.length && shortName(h1.textContent) !== h1.textContent.trim()) h1.textContent = shortName(h1.textContent);
    // 中身のない説明の箱は出さない
    for (const b of document.querySelectorAll('.activity-header')) {
      const c = b.cloneNode(true);
      c.querySelectorAll('.sr-only,.visually-hidden').forEach((x) => x.remove());
      if (!c.textContent.trim() && !c.querySelector('img,video,iframe,button')) b.classList.add('mp-hidden');
    }
    // 右上のメニューの言葉をわかりやすく
    const words = { 'プロファイル': 'プロフィール', 'プレファレンス': '設定', 'プライベートファイル': '自分のファイル', '評定': '成績一覧', '言語設定': '言語' };
    for (const n of document.querySelectorAll('.usermenu .dropdown-item')) {
      const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
      for (let t = w.nextNode(); t; t = w.nextNode()) if (words[t.data.trim()]) t.data = words[t.data.trim()];
    }
    // 関係のないページで「コースカテゴリ」が選択中に見えるのを直す
    if (!/^\/(index\.php|course\/index\.php)?$/.test(location.pathname)) {
      for (const a of document.querySelectorAll('.mp-nav-small a.active, a.mp-nav-small.active')) { a.classList.remove('active'); a.removeAttribute('aria-current'); }
    }
    // コースカテゴリは今年度だけ開いておく
    const n = new Date();
    const year = `${n.getMonth() < 3 ? n.getFullYear() - 1 : n.getFullYear()}年度`;
    const tops = [...document.querySelectorAll('.course_category_tree .category[data-depth="1"].with_children')];
    const isNow = (c) => c.querySelector('.categoryname').textContent.includes(year);
    if (tops.some(isNow)) tops.forEach((c) => c.classList.toggle('collapsed', !isNow(c)));
  }

  // 課題・アンケートなど（/mod/…）のページの上の部分を整える。元の要素は消さずに隠すだけ
  function tidyActivity() {
    if (!location.pathname.startsWith('/mod/')) return;
    const flat = (n) => (n ? n.textContent : '').replace(/\s+/g, ' ').trim();
    const main = document.querySelector('[role="main"]');
    if (!main) return;
    document.body.classList.add('mp-act');
    // すぐ下に同じ題名があるので、道すじの最後はいらない
    const title = flat(document.querySelector('#page-header h1'));
    const last = [...document.querySelectorAll('#page-header .breadcrumb-item')].pop();
    if (last && title && flat(last) === title) { last.classList.add('mp-hidden'); if (last.previousElementSibling) last.previousElementSibling.classList.add('mp-bc-last'); }
    // 「アンケートは…に終了しました」を、見てすぐわかる形に
    let closed = false;
    const CLOSED = /^アンケートは\s*(\d+)年\s*(\d+)月\s*(\d+)日.{0,8}?(\d{1,2}:\d{2})\s*に終了しました。?\s*(ありがとうございます。?)?$/;
    const CLOSED_EN = /^(?:This questionnaire |The questionnaire )?closed on \w+, (\d{1,2}) (\w+) (\d{4}), (\d{1,2}):(\d{2}) ([AP]M)\.?(?: Thanks\.?)?$/i;
    const msg = location.pathname.startsWith('/mod/questionnaire/')
      && [...main.querySelectorAll('div,p')].filter((n) => (CLOSED.test(flat(n)) || CLOSED_EN.test(flat(n))) && !n.querySelector('a,button,input')).pop();
    if (msg) {
      const m = flat(msg).match(CLOSED);
      const x = m ? null : flat(msg).match(CLOSED_EN);
      const day = m ? new Date(+m[1], m[2] - 1, +m[3], ...m[4].split(':').map(Number))
        : new Date(+x[3], monthNo(x[2]) - 1, +x[1], (x[4] % 12) + (/p/i.test(x[6]) ? 12 : 0), +x[5]);
      msg.classList.add('mp-hidden');
      msg.after(el('div', { class: 'mp-card mp-closed' }, el('b', {}, T('受付終了')), el('span', {}, T`${`${mdDow(day)} ${hm(day.getTime() / 1000)}`} まで`)));
      closed = true;
    }
    // タブ: 本文に同じボタンがあるもの、終わっていて使えないものは出さない。今のページだけになったら全部いらない
    const nav = document.querySelector('.secondary-navigation');
    if (nav) {
      const links = [...nav.querySelectorAll('.nav-tabs > li:not([data-region="morebutton"]) > a.nav-link, .dropdown-menu a.dropdown-item')];
      const inMain = new Set([...main.querySelectorAll('a[href]')].map((a) => a.href));
      const left = links.filter((a) => {
        const drop = !a.classList.contains('active') && (inMain.has(a.href) || (closed && /回答する|Answer the questions/.test(flat(a))));
        if (drop) (a.closest('li') || a).classList.add('mp-hidden');
        return !drop;
      });
      if (!left.length || (left.length === 1 && left[0].classList.contains('active'))) nav.classList.add('mp-hidden');
    }
    // 掲示板の一覧: 日付を短くし、題名の先頭の授業名を省く
    if (location.pathname === '/mod/forum/view.php') {
      for (const t of main.querySelectorAll('.discussion-list time[data-timestamp]')) {
        const d = new Date(+t.dataset.timestamp * 1000);
        if (+t.dataset.timestamp) t.textContent = (d.getFullYear() === new Date().getFullYear() ? '' : d.getFullYear() + '/') + md(d);
      }
      const course = flat(document.querySelector('#page-header .breadcrumb a[href*="/course/view.php"]'));
      for (const a of main.querySelectorAll('.discussion-list .topic a[href*="discuss.php"]')) a.textContent = stripCourse(flat(a), course);
      for (const n of main.querySelectorAll('.discussion-list > tbody > tr > td:nth-child(5) span')) if (flat(n) !== '0') n.dataset.mpReplies = '1';
      for (const n of main.querySelectorAll('.py-3')) if (!flat(n) && !n.children.length) n.classList.add('mp-hidden');
      for (const n of main.children) if (flat(n) === 'View posting list') n.classList.add('mp-hidden');
    }
    // 説明の箱: 中身のない説明は隠し、日付は短く（今年でない日付は年を残す）
    const desc = document.querySelector('.activity-header .activity-description');
    if (desc && !flat(desc) && !desc.querySelector('img,video,audio,iframe,object,a,button,input')) desc.classList.add('mp-hidden');
    for (const box of document.querySelectorAll('.activity-header .activity-dates')) {
      const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
      for (let t = w.nextNode(); t; t = w.nextNode()) {
        t.data = t.data.replace(/(\d{4})年\s*(\d{1,2})月\s*(\d{1,2})日\s*\(([日月火水木金土])曜日\)/g,
          (m, y, mo, d, dow) => `${+y === new Date().getFullYear() ? '' : y + '/'}${+mo}/${+d}(${dow})`)
          .replace(/(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day, (\d{1,2}) ([A-Z][a-z]+) (\d{4})/g, (all, d, mo, y) => (monthNo(mo)
            ? mdDow(new Date(+y, monthNo(mo) - 1, +d)) + (+y === new Date().getFullYear() ? '' : ' ' + y) : all));
      }
    }
    // 読む文章がほとんどないページに「要約」はいらない
    const ai = document.querySelector('.ai-course-summarise-controls');
    if (ai && flat(main).length - flat(ai).length < 300) ai.classList.add('mp-hidden');
  }

  // 成績一覧（全コース）: 今学期を上に、過去の分は折りたたむ
  function renderGradeOverview(courses) {
    const table = document.querySelector('#overview-grade');
    if (!table) return;
    const term = termName();
    const cat = new Map(courses.map((c) => [c.id, c.cat]));
    const items = [...table.querySelectorAll('tbody tr')].map((tr) => {
      const a = tr.querySelector('td a');
      if (!a) return null;
      const id = +new URL(a.href).searchParams.get('id');
      const grade = (tr.querySelector('td.c1') || {}).textContent || '';
      return { id, name: shortName(a.textContent), grade: grade.trim(), now: inTerm(cat.get(id), term) };
    }).filter(Boolean);
    if (!items.length) return;
    const row = (i) => el('a', { class: 'mp-go-row', href: `${ROOT}/grade/report/user/index.php?id=${i.id}` },
      el('span', { class: 'mp-tag', style: tagStyle(i.id, i.name) }, i.name), el('span', { class: 'mp-grow' }),
      /\d/.test(i.grade) ? el('b', {}, i.grade) : el('b', { class: 'mp-go-none', title: T('合計なし') }, '—'));
    const has = (i) => /\d/.test(i.grade);
    const now = items.filter((i) => i.now && has(i));
    const none = items.filter((i) => i.now && !has(i));
    const old = items.filter((i) => !i.now).sort((a, b) => has(b) - has(a));
    mountMain(el('div', { class: 'mp-card' },
      el('div', { class: 'mp-card-head' }, el('h3', {}, T('成績一覧'))),
      now.map(row),
      none.length ? el('details', { class: 'mp-gr-fold', open: now.length ? false : '' }, el('summary', {}, T`点数なし（${none.length}）`), none.map(row)) : null,
      old.length ? el('details', { class: 'mp-gr-fold', open: now.length || none.length ? false : '' }, el('summary', {}, T`その他（${old.length}）`), old.map(row)) : null), T('成績一覧'));
    document.body.classList.add('mp-grades-page');
  }

  // ---------- 見た目 ----------
  function injectCSS() {
    if (document.getElementById('mp-style')) return;
    const css = `
.primary-navigation a.mp-nav-home{font-weight:700;color:var(--mp-accent)!important;background:#e3effc;border-radius:8px;margin:10px 4px;padding:4px 14px!important;height:auto!important}
.primary-navigation a.mp-nav-home.active,.primary-navigation a.mp-nav-home[aria-current="true"]{background:var(--mp-accent);color:#fff!important}
#theme_boost-drawers-primary a.mp-nav-home{font-weight:700;color:var(--mp-accent)}
.primary-navigation li.mp-nav-small>a{font-size:.75rem;color:var(--mp-gray)!important;padding-left:.6rem!important;padding-right:.4rem!important;opacity:.85}
#theme_boost-drawers-primary a.mp-nav-small{font-size:.8rem;color:var(--mp-gray)}
:root{--mp-red:#c62828;--mp-red-bg:#fdecea;--mp-amber:#9a5b00;--mp-amber-bg:#fff4e0;--mp-gray:#5f6368;--mp-gray-bg:#f1f3f4;--mp-line:rgba(0,0,0,.1);--mp-card:#fff;--mp-accent:#0f6cbf;--mp-over:#7f1d1d}
.mp-pill{display:inline-block;white-space:nowrap;font-size:12px;line-height:1.7;padding:0 8px;border-radius:999px;font-weight:600}
.mp-pill.mp-urgent{background:var(--mp-red-bg);color:var(--mp-red)}
.mp-pill.mp-soon{background:var(--mp-amber-bg);color:var(--mp-amber)}
.mp-pill.mp-later{background:var(--mp-gray-bg);color:var(--mp-gray)}
.mp-pill.mp-over{background:var(--mp-over);color:#fff}
.mp-pill.mp-open{background:#e7f0fa;color:#0b4a8b;font-weight:400}
.mp-dl-row.mp-open .mp-dl-name{color:var(--mp-gray)}
.mp-tag{display:inline-block;font-size:12px;font-weight:600;line-height:1.6;padding:0 8px;border-radius:6px;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.mp-hidden{display:none!important}

/* 全体の余白を詰めて広く使う */
#page.drawers:not(.show-drawer-left){padding-left:16px}
#page.drawers:not(.show-drawer-right){padding-right:16px}
#page.drawers .main-inner,body.limitedwidth #page.drawers .main-inner{max-width:1600px!important;margin-top:8px!important;padding-top:12px!important;padding-bottom:12px!important}
#page-header{margin-top:4px!important;margin-bottom:8px!important}
body.mp-page #page-header{display:none!important}
#page-footer{display:none}

/* 締切バー */
.mp-bar{position:sticky;top:var(--mp-nav,60px);z-index:40;background:var(--mp-card);border:1px solid var(--mp-line);border-top:0;border-radius:0 0 10px 10px;font-size:14px;margin-bottom:4px}
.mp-bar-urgent{background:var(--mp-red-bg)}
.mp-bar-soon{background:var(--mp-amber-bg)}
.mp-bar-summary{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:10px;width:100%;padding:7px 14px;cursor:pointer}
.mp-bar-summary:focus-visible{outline:2px solid var(--mp-accent);outline-offset:-2px}
.mp-bar-text{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mp-bar-more{color:var(--mp-gray);font-size:12px;white-space:nowrap}
.mp-has-over .mp-bar-more{color:var(--mp-red);font-weight:600}
.mp-bar-panel{max-height:65vh;overflow:auto;background:var(--mp-card);border-top:1px solid var(--mp-line);padding:4px 14px 10px;border-radius:0 0 10px 10px}
.mp-bar-link{display:inline-block;margin-top:8px;font-size:13px}

/* 提出物リスト */
.mp-dl{display:flex;flex-direction:column}
.mp-dl-day{font-size:13px;font-weight:700;color:var(--mp-gray);padding:10px 0 4px;border-bottom:2px solid var(--mp-line)}
.mp-dl-day:first-child{padding-top:0}
.mp-dl-row{display:grid;grid-template-columns:48px minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 4px;border-bottom:1px solid var(--mp-line);color:inherit!important;text-decoration:none!important}
.mp-dl-row:hover{background:var(--mp-gray-bg)}
.mp-dl-item{display:flex;align-items:center;border-bottom:1px solid var(--mp-line)}
.mp-dl-item .mp-dl-row{flex:1;min-width:0;border-bottom:0}
.mp-dl-x{flex:none;width:30px;height:36px;margin-left:2px;padding:0;border:0;border-radius:8px;background:none;color:#80868b;font-size:18px;line-height:1;cursor:pointer}
.mp-dl-x:hover{background:var(--mp-gray-bg);color:#333}
.mp-dl-back{flex:none;margin-left:6px}
.mp-dl-time{font-size:14px;font-weight:600;font-variant-numeric:tabular-nums}
.mp-dl-note{font-size:12px;color:var(--mp-gray);margin-top:8px}
.mp-overdue .mp-dl-row{grid-template-columns:120px minmax(0,1fr) auto}
.mp-overdue .mp-dl-time{font-size:12px;font-weight:400;color:var(--mp-gray)}
.mp-dl-body{display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-width:0}
.mp-dl-name{font-size:15px;line-height:1.4;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.mp-empty{padding:12px 0;color:var(--mp-gray)}
.mp-overdue{margin-top:10px;font-size:13px}
.mp-overdue summary{cursor:pointer;color:var(--mp-red);font-weight:600;padding:4px 0}
.mp-opens summary{color:var(--mp-gray);font-weight:400}

/* カード・レイアウト */
.mp-root{margin:0 0 12px}
.mp-upd{display:flex;align-items:center;gap:8px;margin:0 0 12px;padding:6px 6px 6px 14px;border-radius:12px;background:#fff4ea;border:1px solid #f6c99f;color:#7a2e08;font-size:14px;font-weight:600}
.mp-upd>span{flex:1;min-width:0}
.mp-upd .mp-btn{flex:none;background:#c2410c;border-color:#c2410c;color:#fff;text-decoration:none}
.mp-upd .mp-dl-x{margin-right:0;color:#7a2e08}
.mp-stack{display:flex;flex-direction:column;gap:14px}
.mp-grid{display:grid;gap:14px;align-items:start}
.mp-grid-dash{grid-template-columns:minmax(0,1.55fr) minmax(0,1fr)}
.mp-grid-tasks{grid-template-columns:minmax(300px,380px) minmax(0,1fr)}
@media (max-width:1000px){.mp-grid-dash{grid-template-columns:minmax(0,1fr)}}
/* Mac の Home：時間割を画面の下まで広げ、締切と高さをそろえる */
@media (min-width:1001px){
.mp-grid-dash{--mp-dash-h:clamp(520px,calc(100vh - var(--mp-nav,60px) - 36px),860px);align-items:stretch}
.mp-grid-dash .mp-tt-card{display:flex;flex-direction:column;min-height:var(--mp-dash-h)}
.mp-grid-dash .mp-tt:not(.mp-tt-editing){flex:1;grid-template-rows:auto;grid-auto-rows:minmax(72px,1fr)}
.mp-grid-dash .mp-tt-cell.mp-filled{font-size:16px;padding:10px 11px}
.mp-grid-dash .mp-tt-name{-webkit-line-clamp:3}
.mp-grid-dash .mp-tt-day,.mp-grid-dash .mp-tt-period{font-size:15px}
.mp-grid-dash .mp-dl-card{max-height:var(--mp-dash-h)}
}
@media (max-width:1100px){.mp-grid-tasks{grid-template-columns:minmax(0,1fr)}}
.mp-dl-card{max-height:78vh;overflow:auto}
.mp-card{background:var(--mp-card);border:1px solid var(--mp-line);border-radius:12px;padding:12px 14px}
.mp-card-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap}
.mp-card-head h3{font-size:17px;font-weight:700;margin:0}
.mp-head-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.mp-btn{font-size:13px;padding:3px 12px;border-radius:8px;border:1px solid var(--mp-line);background:var(--mp-card);color:inherit;cursor:pointer}
.mp-btn:hover{background:var(--mp-gray-bg)}
.mp-btn-primary{background:var(--mp-accent);border-color:var(--mp-accent);color:#fff}
.mp-btn-primary:hover{background:#0b5394}
.mp-check{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--mp-gray);margin:0 6px 0 0;cursor:pointer}
.mp-orig-toggle{margin-top:12px}
body.mp-hide-orig #block-region-content{display:none!important}
body.mp-tasks.mp-hide-orig [role="main"] > :not(#mp-root){display:none!important}

/* 時間割 */
.mp-tt{display:grid;grid-template-columns:26px repeat(var(--days),minmax(0,1fr));gap:5px}
.mp-tt-day,.mp-tt-period{font-size:13px;font-weight:600;color:var(--mp-gray);text-align:center;align-self:center}
.mp-tt-today span{display:inline-block;min-width:26px;padding:0 6px;border-radius:999px;background:#c2410c;color:#fff}
.mp-tt-foot{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:12px}
.mp-tt-line{display:grid;grid-template-columns:40px minmax(0,1fr);align-items:center;margin:0 0 6px;font-weight:600;color:var(--mp-gray)}
.mp-tt-cell{min-height:58px;border-radius:8px;background:var(--mp-gray-bg);opacity:.5}
.mp-tt-cell.mp-filled{opacity:1;display:flex;flex-direction:column;justify-content:space-between;gap:4px;padding:7px 8px;text-decoration:none!important;font-size:14px;font-weight:600;line-height:1.3}
.mp-tt-cell.mp-filled:hover{outline:2px solid currentColor}
.mp-tt-name{overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}
.mp-tt-cell.mp-filled .mp-pill{align-self:flex-start;font-size:11px;padding:0 6px}
.mp-tt-cell.mp-editing{opacity:1;background:none;min-height:0}
.mp-tt-select{width:100%;font-size:13px;padding:5px;border-radius:6px;border:1px solid var(--mp-line)}
.mp-tt-big .mp-card-head h3{font-size:20px}
.mp-tt-big .mp-tt{gap:8px;grid-template-columns:32px repeat(var(--days),minmax(0,1fr))}
.mp-tt-big .mp-tt-day,.mp-tt-big .mp-tt-period{font-size:16px}
.mp-tt-big .mp-tt-cell{min-height:92px;border-radius:10px}
.mp-tt-big .mp-tt-cell.mp-filled{font-size:17px;padding:10px 12px}
.mp-tt-big .mp-tt-cell.mp-filled .mp-pill{font-size:12px}
.mp-tt-big .mp-tt-cell.mp-editing{min-height:0}
.mp-empty-state{padding:16px 4px;color:var(--mp-gray)}
.mp-empty-state p{margin:0 0 10px}
.mp-others{margin-top:12px;font-size:13px}
.mp-others summary{cursor:pointer;color:var(--mp-gray)}
.mp-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.mp-chip{font-size:13px;padding:3px 10px;border-radius:999px;text-decoration:none!important}
.mp-chips-muted .mp-chip{background:var(--mp-gray-bg);color:var(--mp-gray)!important}

/* カレンダー */
.mp-cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border-top:1px solid var(--mp-line);border-left:1px solid var(--mp-line)}
.mp-cal-dow{font-size:12px;font-weight:700;text-align:center;padding:4px 0;color:var(--mp-gray);border-right:1px solid var(--mp-line);border-bottom:1px solid var(--mp-line);background:var(--mp-gray-bg)}
.mp-cal-dow.mp-sun{color:#c62828}
.mp-cal-dow.mp-sat{color:#1565c0}
.mp-cal-day{min-height:96px;padding:3px;border-right:1px solid var(--mp-line);border-bottom:1px solid var(--mp-line);display:flex;flex-direction:column;gap:3px;min-width:0}
.mp-cal-day.mp-out{background:#fafafa}
.mp-cal-day.mp-today{background:#fffbe6;box-shadow:inset 0 0 0 2px #f2c94c}
.mp-cal-day.mp-past{background:#fafafa}
.mp-cal-day.mp-past .mp-cal-num{opacity:.6}
.mp-cal-num{font-size:12px;font-weight:600;color:var(--mp-gray);padding:0 2px}
.mp-cal-day.mp-sun .mp-cal-num{color:#c62828}
.mp-cal-day.mp-sat .mp-cal-num{color:#1565c0}
.mp-cal-ev{display:block;border-radius:5px;padding:2px 5px;font-size:11px;line-height:1.35;text-decoration:none!important;overflow:hidden}
.mp-cal-ev:hover{outline:2px solid currentColor}
.mp-cal-ev.mp-done{background:var(--mp-gray-bg);color:#80868b!important}
.mp-cal-ev.mp-cal-over{box-shadow:inset 3px 0 0 var(--mp-red)}
.mp-cal-course{display:block;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mp-cal-time{font-weight:400;font-variant-numeric:tabular-nums}
.mp-cal-name{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mp-cal-more{all:unset;cursor:pointer;font-size:11px;color:var(--mp-accent);padding:0 4px}
.mp-cal-legend{font-size:12px;color:var(--mp-gray);margin-top:6px}
.mp-grid-tasks .mp-cal-day{min-height:120px}
.mp-grid-tasks .mp-cal-ev{font-size:12px}

/* コースページ */
.mp-search{position:sticky;top:calc(var(--mp-nav,60px) + var(--mp-bar-h,0px) + 6px);z-index:30;display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:var(--mp-card);border:1px solid var(--mp-line);border-radius:12px;padding:6px 12px;margin:0 0 12px}
.mp-search-icon{font-size:18px;color:var(--mp-gray)}
.mp-search-input{flex:1;min-width:180px;border:0;outline:0;font-size:15px;background:transparent;padding:4px 0}
.mp-search-label{font-size:12.5px;font-weight:700;color:var(--mp-gray)}
.mp-grow{flex:1}
.mp-search-count{font-size:12px;color:var(--mp-gray)}
.course-section{margin-bottom:8px!important}
.course-section .course-section-header{padding-top:4px;padding-bottom:4px}
/* コースページ：余白を詰めて縦を短く */
body.mp-course #page-header{margin-bottom:0!important}
body.mp-course #page-header h1{font-size:1.45rem;font-weight:700}
body.mp-course #page-header .page-context-header{margin-bottom:0!important}
body.mp-course .secondary-navigation{margin-bottom:10px!important}
body.mp-course li.section.course-section{margin:0 0 6px!important}
body.mp-course .course-section .section-item{padding:4px 14px!important;border-radius:10px}
body.mp-course .course-section .course-section-header{padding:2px 0!important}
body.mp-course .course-section .icons-collapse-expand{width:28px;height:28px;margin-right:8px!important}
body.mp-course .course-section .icons-collapse-expand .p-2{padding:4px!important}
body.mp-course .course-section .sectionname{font-size:1.05rem;font-weight:700}
body.mp-course .course-section .my-3{margin:4px 0!important}
body.mp-course .course-section .summarytext{font-size:14px}
body.mp-course li.activity{margin:0!important;padding:0!important}
body.mp-course li.activity .activity-item{padding:5px 8px!important}
body.mp-course li.activity .activityiconcontainer{width:30px;height:30px;padding:6px!important;margin-right:10px!important}
body.mp-course li.activity .instancename{font-size:15px}
body.mp-course li.activity .activity-altcontent,body.mp-course li.activity .description{font-size:13.5px;margin-top:2px}
body.mp-course li.activity .btn{padding:2px 10px;font-size:12.5px}
body.mp-course .course-section.mp-flash .section-item{animation:mp-flash 1.2s ease}
@keyframes mp-flash{0%{box-shadow:0 0 0 3px var(--mp-accent)}100%{box-shadow:0 0 0 0 transparent}}
.mp-peek{display:flex;flex-wrap:wrap;gap:4px;padding:0 0 6px 36px}
.section-item:has(> .course-content-item-content.show) > .mp-peek{display:none}
.mp-peek-chip{display:inline-flex;align-items:center;gap:5px;max-width:100%;font-size:13px;line-height:1.5;padding:1px 9px 1px 3px;border-radius:999px;background:var(--mp-gray-bg);color:#333!important;text-decoration:none!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mp-peek-chip:hover{background:#e3effc;color:#0b4a8b!important}
.mp-peek-type{font-size:11px;padding:0 6px;border-radius:999px;background:#fff;color:var(--mp-gray);border:1px solid var(--mp-line)}
.mp-peek-due{background:var(--mp-red-bg);color:var(--mp-red)!important;font-weight:600}
.mp-peek-empty{font-size:12.5px;color:var(--mp-gray)}
.secondary-navigation li[data-key="participants"],.secondary-navigation li[data-key="competencies"],.secondary-navigation .dropdown-item[href*="/user/index.php"],.secondary-navigation .dropdown-item[href*="/competency/"]{display:none!important}
body.mp-grades-page.mp-hide-orig [role="main"] > :not(#mp-root){display:none!important}
body.mp-grades-page #page-header h1{font-size:1.45rem}
.mp-gr-summary{display:flex;flex-wrap:wrap;align-items:center;gap:10px 22px;padding:4px 0 10px;border-bottom:1px solid var(--mp-line);margin-bottom:6px}
.mp-gr-stat{display:flex;align-items:baseline;gap:6px}
.mp-gr-stat span{font-size:12.5px;color:var(--mp-gray)}
.mp-gr-stat b{font-size:20px}
.mp-gr-stat small{color:var(--mp-gray)}
.mp-gr-summary .mp-check{margin-left:auto}
.mp-gr-list{display:flex;flex-direction:column}
.mp-gr-row{display:grid;grid-template-columns:76px 1fr auto 120px 44px;align-items:center;gap:12px;padding:7px 6px;border-bottom:1px solid var(--mp-line);color:inherit!important;text-decoration:none!important;font-size:15px}
.mp-gr-row:hover{background:var(--mp-gray-bg)}
.mp-gr-type{font-size:11.5px;color:var(--mp-gray);background:var(--mp-gray-bg);border-radius:999px;padding:1px 8px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mp-gr-name{min-width:0}
.mp-gr-fb{display:block;font-size:13px;color:var(--mp-gray);margin-top:2px}
.mp-gr-score{font-weight:700;white-space:nowrap;text-align:right}
.mp-gr-score small{font-weight:400;color:var(--mp-gray)}
.mp-gr-bar{height:8px;border-radius:99px;background:var(--mp-gray-bg);overflow:hidden}
.mp-gr-bar span{display:block;height:100%;border-radius:99px;background:#1d6b34}
.mp-gr-mid .mp-gr-bar span{background:#c98a00}
.mp-gr-low .mp-gr-bar span{background:var(--mp-red)}
.mp-gr-pct{font-size:13px;text-align:right;color:var(--mp-gray)}
.mp-gr-none .mp-gr-score{color:var(--mp-gray);font-weight:400;font-size:13px}
.mp-gr-plain .mp-gr-bar{visibility:hidden}
.mp-gr-none .mp-gr-bar{visibility:hidden}
.mp-gr-nopct .mp-gr-row{grid-template-columns:76px 1fr auto}
.mp-gr-nopct .mp-gr-bar,.mp-gr-nopct .mp-gr-pct{display:none}
.mp-gr-note{font-size:12.5px;color:var(--mp-gray)}
.mp-gr-fold{margin-top:10px}
.mp-gr-fold summary{cursor:pointer;font-size:13.5px;color:var(--mp-gray);padding:4px 2px}
@media (max-width:700px){.mp-gr-type,.mp-gr-bar{display:none}}
.mp-viewbar{display:flex;align-items:center;gap:6px;margin:0 0 8px}
.mp-seg{border:1px solid var(--mp-line);background:var(--mp-card);color:var(--mp-gray);border-radius:8px;padding:3px 12px;font-size:13.5px;cursor:pointer}
.mp-seg[aria-pressed="true"]{background:var(--mp-accent);border-color:var(--mp-accent);color:#fff;font-weight:700}
body.mp-by-date .mp-orig-list,body.mp-by-date #mp-search{display:none!important}
body:not(.mp-by-date) .mp-bd{display:none}
.mp-bd-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,360px);gap:12px;align-items:start}
@media (max-width:900px){.mp-bd-two{grid-template-columns:minmax(0,1fr)}}
.mp-bd-side{display:grid;gap:12px}
.mp-bd-only-side .mp-bd-side{grid-template-columns:repeat(auto-fit,minmax(300px,1fr));align-items:start}
.mp-bd h4{font-size:14px;font-weight:700;color:var(--mp-gray);margin:0 0 4px}
.mp-bd-row{display:flex;gap:14px;padding:9px 4px;border-top:1px solid var(--mp-line)}
.mp-bd-main>.mp-bd-row:first-child{border-top:0}
.mp-bd-new{background:#eef5fd;border-radius:8px;border-top-color:transparent}
.mp-bd-date{flex:0 0 118px;font-size:17px;line-height:1.5}
.mp-bd-badge{display:inline-block;font-size:11px;font-weight:700;color:#fff;background:var(--mp-accent);border-radius:999px;padding:0 7px;margin-left:5px;vertical-align:2px}
.mp-bd-no{display:block;font-size:13px;color:var(--mp-gray)}
.mp-bd-body{min-width:0;flex:1}
.mp-bd-title{font-size:13px;color:var(--mp-gray);margin-bottom:3px}
.mp-bd-items{display:flex;flex-wrap:wrap;gap:5px}
.mp-bd-item{display:inline-flex;align-items:center;gap:6px;max-width:100%;text-align:left;font-size:15px;line-height:1.45;border:1px solid var(--mp-line);background:var(--mp-card);color:#1d2125!important;border-radius:8px;padding:3px 10px;text-decoration:none!important;cursor:pointer}
.mp-bd-item>span:not(.mp-bd-kind):not(.mp-pill){min-width:0;overflow-wrap:anywhere}
.mp-bd-item:hover{border-color:var(--mp-accent);color:var(--mp-accent)!important}
.mp-bd-kind{flex:none;font-size:11px;color:var(--mp-gray);background:var(--mp-gray-bg);border-radius:999px;padding:0 7px}
.mp-bd-due{border-color:var(--mp-red);background:var(--mp-red-bg)}
.mp-bd-off{color:var(--mp-gray)!important;border-style:dashed}
.mp-bd-note{border-color:transparent!important;background:transparent;padding-left:0;font-size:14px;color:var(--mp-gray)!important;flex-basis:100%}
.mp-bd-lone .mp-bd-note{color:#1d2125!important;font-size:15px}
.mp-bd-list{display:flex;flex-direction:column}
.mp-bd-list .mp-bd-item{border:0;border-top:1px solid var(--mp-line);border-radius:0;padding:6px 2px;background:transparent}
.mp-bd-list .mp-bd-item:first-child{border-top:0}
.mp-bd-future summary{cursor:pointer;font-size:13.5px;color:var(--mp-gray);padding:4px}
.mp-act-pill{margin-left:8px;vertical-align:1px;position:relative;z-index:2}
.mp-course-dl{margin:0 0 10px}
.mp-none-due{font-size:12.5px;color:#1d6b34;background:#e2f3e5;border-radius:999px;padding:1px 10px}
.mp-course-dl .mp-tag{display:none}
.mp-search{flex-direction:column;align-items:stretch;gap:4px}
.mp-search-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.mp-jumps{display:flex;gap:4px;flex-wrap:wrap;padding:2px 0 4px}
.mp-jump{border:1px solid var(--mp-line);background:var(--mp-gray-bg);color:#333;border-radius:999px;padding:2px 10px;font-size:12.5px;line-height:1.5;cursor:pointer}
.mp-jump b{font-weight:700}
.mp-jump small{font-size:11px;opacity:.75;margin-left:4px}
.mp-sec-date{font-size:12px;color:var(--mp-gray);background:var(--mp-gray-bg);border-radius:999px;padding:1px 8px;margin-left:8px;align-self:center;white-space:nowrap}
.mp-jump:hover{border-color:var(--mp-accent);color:var(--mp-accent)}
.mp-jump-cur{background:var(--mp-accent);border-color:var(--mp-accent);color:#fff}
.mp-jump-cur:hover{color:#fff}
.mp-jump-due:not(.mp-jump-cur){border-color:var(--mp-red);color:var(--mp-red);font-weight:600}

/* ===== 元のMoodleの画面も同じ見た目にそろえる ===== */
/* 見出しの左端を中身とそろえる */
.header-maxwidth,.limitedwidth .header-maxwidth,.secondary-navigation .navigation,.limitedwidth .secondary-navigation .navigation{max-width:none!important;margin-left:0!important;margin-right:0!important}
#page-header{padding-left:0!important;padding-right:0!important}
#page-header>.w-100,#page-header .page-context-header{padding-left:0!important;margin-left:0!important}
#page-header h1{font-size:1.45rem!important;font-weight:700}
#page-header .activityiconcontainer{width:34px!important;height:34px!important;padding:6px!important;margin-right:8px!important}
.breadcrumb{font-size:13px;margin-bottom:6px!important;padding:0!important}
.breadcrumb a{color:var(--mp-gray)!important}
.breadcrumb a:hover{color:var(--mp-accent)!important}
.secondary-navigation{margin:0 0 12px!important;padding:0!important;border:0!important}
.secondary-navigation .nav-tabs{display:inline-flex;width:auto;height:auto!important;gap:4px;padding:4px!important;border:0!important;border-radius:12px;background:var(--mp-gray-bg)}
.secondary-navigation .nav-link{display:flex;align-items:center;justify-content:center;min-width:104px;min-height:42px;padding:6px 20px!important;font-size:17px;font-weight:600;border:0!important;border-radius:9px!important;color:#4b5563!important;height:auto!important;margin:0!important}
.secondary-navigation .nav-link:hover{background:rgba(255,255,255,.7)!important}
.secondary-navigation .nav-link.active{color:var(--mp-accent)!important;font-weight:700;background:var(--mp-card)!important;box-shadow:0 1px 3px rgba(0,0,0,.18)}
@media (max-width:700px){.secondary-navigation .nav-tabs{display:flex;width:100%}.secondary-navigation .nav-tabs>li:not(.d-none){flex:1}.secondary-navigation .nav-link{min-width:0;min-height:44px;padding:6px 8px!important}}
.secondary-navigation .nav-link.active::before,.primary-navigation .nav-link::before{display:none!important}

/* 上のメニュー */
nav.navbar.fixed-top{border-bottom:1px solid var(--mp-line);box-shadow:none}
.navbar .navbar-brand{font-weight:700;color:var(--mp-gray)!important}
.primary-navigation .nav-link{border:0!important;box-shadow:none!important}
.primary-navigation li:not(.mp-nav-small)>a.nav-link:not(.mp-nav-home){margin:10px 2px;padding:4px 14px!important;height:auto!important;border-radius:8px;color:#333!important}
.primary-navigation li:not(.mp-nav-small)>a.nav-link:not(.mp-nav-home):hover{background:var(--mp-gray-bg)}
.primary-navigation li:not(.mp-nav-small)>a.nav-link.active:not(.mp-nav-home){background:var(--mp-accent);color:#fff!important;font-weight:700}
#usernavigation{align-items:center;gap:4px}
#usernavigation .divider{display:none!important}
#usernavigation .simplesearchform>.btn-open,#usernavigation .popover-region-toggle{display:flex!important;align-items:center;justify-content:center;width:38px;height:38px!important;padding:0!important;margin:0;border-radius:10px!important;background:var(--mp-gray-bg);color:var(--mp-gray)!important;position:relative}
#usernavigation .simplesearchform>.btn-open:hover,#usernavigation .popover-region-toggle:hover{background:#e3effc;color:var(--mp-accent)!important}
#usernavigation .popover-region{display:flex;align-items:center;height:auto!important}
#usernavigation .popover-region-toggle::before,#usernavigation .popover-region-toggle::after{display:none!important}
#usernavigation .icon{margin:0!important;font-size:16px}
#usernavigation .count-container{position:absolute;top:-4px!important;right:-4px!important;left:auto!important;min-width:18px;height:18px;line-height:18px;padding:0 5px;border-radius:999px;background:var(--mp-red);color:#fff;font-size:11px;font-weight:700;text-align:center}
#usernavigation .usermenu .btn,#usernavigation .usermenu .dropdown-toggle{padding:0!important;border:0;background:none;display:flex;align-items:center;gap:4px}
#usernavigation .usermenu .userinitials,#usernavigation .usermenu .avatar img{width:38px!important;height:38px!important;border-radius:10px!important;background:#e3effc;color:var(--mp-accent);font-weight:700;font-size:13px}
#usernavigation .editmode-switch-form{font-size:12px;color:var(--mp-gray)}
.searchform-navbar .form-control{height:38px;border-radius:10px!important}

/* 開くメニュー・通知・メッセージ */
.dropdown-menu{border:1px solid var(--mp-line)!important;border-radius:12px!important;padding:6px!important;box-shadow:0 8px 24px rgba(0,0,0,.12)!important}
.dropdown-item{border-radius:8px;padding:7px 12px!important;font-size:14px;color:#1d2125}
.dropdown-item:hover,.dropdown-item:focus{background:#e3effc!important;color:var(--mp-accent)!important}
.dropdown-item:hover a,.dropdown-item:focus a{color:var(--mp-accent)!important}
.dropdown-divider{margin:4px 8px!important}
.popover-region-container{border:1px solid var(--mp-line)!important;border-radius:12px!important;box-shadow:0 8px 24px rgba(0,0,0,.12)!important;overflow:hidden;top:calc(100% + 8px)!important}
.popover-region.collapsed .popover-region-container{box-shadow:none!important}
.popover-region-header-container{padding:8px 12px!important;height:auto!important;line-height:1.6!important;background:var(--mp-card)!important;border-bottom:1px solid var(--mp-line)}
.popover-region-header-text{font-size:15px!important;font-weight:700!important;padding:0!important;margin:0!important}
.popover-region-header-actions{padding:0!important}
.popover-region-container .content-item-container{padding:10px 12px!important;border-bottom:1px solid var(--mp-line)!important}
.popover-region-container .content-item-container.unread{background:#eef5fd!important}
.popover-region-container .content-item-container:hover{background:#e3effc!important;color:inherit!important}
.popover-region-container .content-item-container:hover .content-item-footer *,.popover-region-container .content-item-container:hover .content-item-body *{color:inherit!important}
.popover-region-footer-container{background:var(--mp-card)!important;padding:8px!important;border-top:1px solid var(--mp-line)}
.popover-region-content-container{background:var(--mp-card)}
.drawer{background:var(--mp-card)!important}
.message-app{background:var(--mp-card)!important}
.message-app .card,.message-app .list-group-item{border-radius:0;background:var(--mp-card)}
.message-app .form-control{border-radius:8px 0 0 8px!important}
.message-app .overview-section-toggle,.message-app .list-group-item:hover{border-radius:8px}

/* 左右の引き出しと、開くボタン */
.drawer-toggler .btn{width:32px!important;height:40px!important;padding:0!important;border:1px solid var(--mp-line)!important;background:var(--mp-card)!important;color:var(--mp-gray)!important;box-shadow:none!important;display:flex;align-items:center;justify-content:center;transform:none!important}
.drawer-left-toggle .btn{border-radius:0 10px 10px 0!important;border-left:0!important}
.drawer-right-toggle .btn{border-radius:10px 0 0 10px!important;border-right:0!important}
.drawer-toggler .btn:hover{background:#e3effc!important;color:var(--mp-accent)!important}
.drawer .block.card,.drawer .block .card{border:1px solid var(--mp-line)!important;border-radius:12px!important;margin-bottom:10px}
.drawer .card-title{font-size:15px;font-weight:700}
.drawerheader .btn{border-radius:8px}
.courseindex{font-size:14px}
.courseindex .courseindex-item{border-radius:8px!important;padding:5px 8px!important}
.courseindex .courseindex-item.pageitem{background:var(--mp-accent)!important}
#theme_boost-drawers-primary .list-group-item{border:0;border-radius:8px;padding:11px 14px;margin:2px 8px;width:auto}
#theme_boost-drawers-primary .list-group-item.active{background:#e3effc!important;color:var(--mp-accent)!important;font-weight:700}

/* 部品（ボタン・入力欄・カード・表・お知らせ） */
.btn{border-radius:8px;font-size:14px}
.btn-primary{background:var(--mp-accent);border-color:var(--mp-accent)}
.btn-secondary,.btn-outline-secondary{background:var(--mp-card)!important;border:1px solid rgba(0,0,0,.18)!important;color:#333!important}
.btn-secondary:hover,.btn-outline-secondary:hover{background:var(--mp-gray-bg)!important}
.form-control,.custom-select,.form-select{border-radius:8px;border-color:rgba(0,0,0,.2)}
#region-main .card,#region-main-box .card,.block.card{border:1px solid var(--mp-line);border-radius:12px;overflow:hidden}
#region-main .card.dropdown,#region-main .card:has(.dropdown-menu.show){overflow:visible}
#region-main .card-title,#region-main .card-body>h3{font-size:16px!important;font-weight:700}
.alert{border-radius:12px;border:1px solid var(--mp-line);font-size:14px}
.modal-content{border:0;border-radius:14px;overflow:hidden}
.modal-title{font-size:17px;font-weight:700}
.badge{border-radius:999px;font-weight:600}
.page-link{border-radius:8px!important;margin:0 2px;border-color:var(--mp-line)}
[role="main"]>h2,[role="main"]>h3,.quizattempt h3,#region-main>h2{font-size:1.15rem!important;font-weight:700;margin:14px 0 8px}
#region-main .generaltable,#region-main table.table{font-size:14.5px;border-color:var(--mp-line)}
#region-main .generaltable>thead th,#region-main table.table>thead th{font-size:12.5px;color:var(--mp-gray);background:var(--mp-gray-bg);border-color:var(--mp-line);font-weight:700}
#region-main .generaltable td,#region-main .generaltable th,#region-main table.table td{padding:9px 12px;border-color:var(--mp-line)}
#region-main .table-striped>tbody>tr:nth-of-type(odd),#region-main .table-striped>tbody>tr:nth-of-type(odd)>*,#region-main .generaltable tbody tr:nth-of-type(odd){background-color:transparent;box-shadow:none;--bs-table-accent-bg:transparent}
#region-main .generaltable tbody tr:hover{background:#f6f9fd}

/* 課題・小テストなどの上の説明の箱 */
.activity-header:not(:empty){background:var(--mp-card)!important;border:1px solid var(--mp-line);border-radius:12px;padding:12px 14px!important;margin-bottom:12px!important}
.activity-header:not(:has(*)){display:none}
/* 課題・アンケートなどのページの題名とタブ */
.mp-act #page-header .page-context-header{align-items:center!important;flex-wrap:nowrap!important;gap:12px;margin-bottom:0!important}
.mp-act #page-header .page-header-image{margin:0!important;padding:0!important;flex:none}
.mp-act #page-header .activityiconcontainer{display:flex!important;align-items:center;justify-content:center;width:42px!important;height:42px!important;padding:9px!important;margin:0!important;border-radius:11px;background:var(--mp-gray-bg)!important}
.mp-act #page-header .activityiconcontainer img{width:24px!important;height:24px!important;max-width:none;margin:0!important}
.mp-act #page-header .page-header-headings{min-width:0}
.mp-act #page-header h1{margin:0!important;line-height:1.35}
.mp-act .breadcrumb-item.mp-bc-last{color:var(--mp-gray)}
.mp-act .secondary-navigation .nav-link{min-width:0;min-height:36px;font-size:15px;padding:4px 16px!important}
.mp-act .activity-header .activity-information{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 20px;margin:0!important;padding:0!important;border:0!important}
.mp-act .activity-header .activity-dates{order:1;display:flex;flex-wrap:wrap;gap:4px 20px;margin:0!important;padding:0!important;border:0!important;font-size:15px}
.mp-act .activity-header .completion-info{order:2;margin:0!important;padding:0!important;border:0!important}
.mp-act .activity-header .activity-description{margin:0!important;padding:0!important;border:0!important}
.mp-act .activity-header .activity-information:has(*)+.activity-description{margin-top:10px!important;padding-top:10px!important;border-top:1px solid var(--mp-line)!important}
.mp-act .activity-description>.box{padding:0!important}
#page-user-files #page-header{display:none!important}
.path-mod-forum .tertiary-navigation{margin:0 0 12px!important;padding:0!important;min-height:0!important}
.path-mod-forum .tertiary-navigation .row{margin:0!important}
.path-mod-forum .tertiary-navigation .navitem{padding:0!important;margin:0!important}
.path-mod-forum .tertiary-navigation .btn[data-toggle="popover"],.path-mod-forum .tertiary-navigation a[data-toggle="popover"]{display:none!important}
.mp-closed{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;font-size:15px;color:var(--mp-gray)}
.mp-closed b{font-size:18px;color:#1f2937}
@media (max-width:700px){.mp-act #page-header .activityiconcontainer{width:36px!important;height:36px!important;padding:7px!important}.mp-act #page-header h1{font-size:1.2rem!important}}
.activity-header .activity-dates{font-size:14px}
.activity-header .completion-info .badge,.automatic-completion-conditions .badge{font-size:12px;padding:4px 10px}
.activity-header .activity-description{border-top:1px solid var(--mp-line);padding-top:10px;margin-top:10px}
.ai-course-summarise-controls{padding:0 0 10px!important}
.ai-course-summarise-controls .btn{font-size:13px;padding:3px 12px;color:var(--mp-gray)!important}
/* 提出状況 */
.submissionstatustable .generaltable,.quizreviewsummary{border:0!important}
.submissionstatustable .submissionsummarytable{padding:0!important}
.submissionstatustable table.generaltable{border-collapse:separate;border-spacing:0;border:1px solid var(--mp-line)!important;border-radius:12px;overflow:hidden}
.submissionstatustable table.generaltable>tbody>tr>th{background:var(--mp-gray-bg);color:var(--mp-gray);font-size:13px;width:190px}
.submissionstatustable table.generaltable>tbody>tr>*{border:0!important;border-top:1px solid var(--mp-line)!important}
.submissionstatustable table.generaltable>tbody>tr:first-child>*{border-top:0!important}
td.submissionstatussubmitted,td.submissiongraded,td.earlysubmission{background:#e2f3e5!important;color:#1d6b34!important}
td.latesubmission,td.overdue{background:var(--mp-red-bg)!important;color:var(--mp-red)!important}
/* 小テスト */
.quizinfo{padding:0!important;color:var(--mp-gray);font-size:14px}
.quizinfo p{margin:0 0 4px}
.que{border:1px solid var(--mp-line);border-radius:12px;padding:12px}
.que .info{border-radius:10px;border-color:var(--mp-line);background:var(--mp-gray-bg)}
.que .formulation{border-radius:10px;background:#f6f9fd;border-color:#dbe7f5;color:#1d2125}
.que .outcome,.que .comment{border-radius:10px}
.qnbutton{border-radius:8px!important}
/* ワークショップ */
.path-mod-workshop .userplan{border-radius:12px;overflow:hidden;border:1px solid var(--mp-line)}
.path-mod-workshop .submission-full,.path-mod-workshop .submission-summary,.path-mod-workshop .assessment-full,.path-mod-workshop .assessment-summary{border:1px solid var(--mp-line)!important;border-radius:12px;padding:10px 14px;background:var(--mp-card)}
.path-mod-workshop .submission-full .header,.path-mod-workshop .submission-summary .header,.path-mod-workshop .assessment-full .header,.path-mod-workshop .assessment-summary .header{background:none!important}
/* フォルダ */
.foldertree{background:var(--mp-card);border:1px solid var(--mp-line);border-radius:12px;padding:10px 14px!important;margin-top:8px}
.foldertree .ygtvtn,.foldertree .ygtvln,.foldertree .ygtvblankdepthcell,.foldertree .ygtvdepthcell{background:none!important}
.foldertree .ygtvitem table{margin:0}
.foldertree .fp-filename-icon{display:flex;align-items:center;gap:8px;padding:6px 0}
.foldertree .fp-filename a{color:#1d2125!important;font-size:15px}
.foldertree .fp-filename a:hover{color:var(--mp-accent)!important}
/* 掲示板 */
.discussion-list{border:1px solid var(--mp-line);border-collapse:separate;border-spacing:0;border-radius:12px;overflow:hidden}
.discussion-list .topic a{font-size:15px;font-weight:600;color:#1d2125!important}
.discussion-list .topic a:hover{color:var(--mp-accent)!important}
.forumpost,.forum-post-container .forumpost{border:1px solid var(--mp-line)!important;border-radius:12px!important;overflow:hidden}
.forumpost header{background:none!important}
/* 用語集・ブック */
.entrybox,.glossarypost{border:1px solid var(--mp-line)!important;border-radius:12px;overflow:hidden;margin-bottom:10px!important}
.path-mod-book .book_content{font-size:15.5px;line-height:1.75}
.path-mod-book .navtop .btn,.path-mod-book .navbottom .btn{border-radius:8px}
/* 入力フォーム */
.mform fieldset{border:1px solid var(--mp-line)!important;border-radius:12px;padding:8px 14px!important;margin-bottom:12px;background:var(--mp-card)}
.mform fieldset fieldset,.mform .form-group fieldset{border:0!important;padding:0!important;margin:0;background:none}
.mform .ftoggler h3{font-size:16px!important;font-weight:700}
.filemanager .filemanager-container,.filemanager .fp-content{border-radius:10px}
/* プロフィール・設定 */
.userprofile .card-body .lead{font-size:16px;font-weight:700}
.page-context-header .userinitials.size-100,.page-context-header .page-header-image img.userpicture{width:52px!important;height:52px!important;font-size:18px;border-radius:12px!important;background:#e3effc;color:var(--mp-accent)}
#page-user-preferences .card a,.userprofile .card a{font-size:14.5px}
/* コースカテゴリ・コース検索 */
.course_category_tree .category[data-depth="1"]{border:1px solid var(--mp-line);border-radius:12px;padding:8px 14px!important;margin:0 0 10px!important;background:var(--mp-card)}
.course_category_tree .category[data-depth="1"]>.info .categoryname{font-size:16px!important;font-weight:700;margin:0}
.course_category_tree .category[data-depth="1"]>.info .categoryname a{color:#1d2125!important}
.course_category_tree .category[data-depth="1"]>.content>.subcategories{display:flex;flex-wrap:wrap;gap:6px;padding:8px 0 4px}
.course_category_tree .category:not([data-depth="1"]){margin:0!important;padding:0!important}
.course_category_tree .category[data-depth="2"].with_children{flex-basis:100%}
.course_category_tree .category:not([data-depth="1"])>.info{margin:0!important}
.course_category_tree .category:not([data-depth="1"]) .categoryname{font-size:14px!important;font-weight:400;margin:0;display:inline-block;border:1px solid var(--mp-line);border-radius:8px;padding:5px 10px!important}
.course_category_tree .category:not([data-depth="1"]) .categoryname a{color:#1d2125!important}
.course_category_tree .category:not([data-depth="1"]) .categoryname:hover{border-color:var(--mp-accent)}
.course_category_tree .category .category .subcategories{display:flex;flex-wrap:wrap;gap:6px;padding:6px 0 6px 18px}
.course_category_tree .numberofcourse{font-size:12px;color:var(--mp-gray);font-weight:400}
.course_category_tree .category.collapsed>.content{display:none!important}
.coursebox{border:1px solid var(--mp-line)!important;border-radius:12px;padding:10px 14px!important;margin:0 0 8px!important;background:var(--mp-card)!important}
.coursebox .coursename,.coursebox h3{font-size:15px!important;font-weight:600;margin:0!important}
.coursebox .coursename a{color:#1d2125!important}
/* 元のカレンダー・通知一覧・メッセージ一覧 */
.calendarmonth{border:1px solid var(--mp-line);border-radius:12px;overflow:hidden;border-collapse:separate;border-spacing:0}
.notification-area .notification-image,#page-message-output-popup-notifications #page-header{display:none!important}
.notification-area .content-item-container{padding:8px 12px!important}
.notification-area .content-item-body,.notification-area .content-item-footer{padding-left:0!important;margin-left:0!important}
.notification-area .content-item-body .notification-message{width:100%!important;padding:0!important;font-size:15px!important;line-height:1.5}
.notification-area .content-item-footer .timestamp{padding:0!important;margin:0!important;font-size:12.5px;color:var(--mp-gray)}
.notification-area{border:1px solid var(--mp-line);border-radius:12px;overflow:hidden}

/* 位置の細かい調整 */
.activity-header{margin-left:0!important;margin-right:0!important}
.path-mod-glossary .entry h3,.path-mod-glossary .entry h4,.path-mod-glossary .concept h4{font-size:16px!important;font-weight:700}
.path-mod-glossary .glossarypost td{padding:8px 14px}
.path-mod-glossary .glossarycategoryheader h2,.path-mod-glossary .glossarycategoryheader h3{font-size:15px!important;color:var(--mp-gray);text-align:left}
.path-mod-filematrix [role="main"] table{border-collapse:collapse;background:var(--mp-card)}
.path-mod-filematrix [role="main"] table td,.path-mod-filematrix [role="main"] table th{padding:8px 12px!important;border:1px solid var(--mp-line)!important;font-size:14px}
.path-mod-filematrix [role="main"] table th{background:var(--mp-gray-bg);color:var(--mp-gray)}
[role="main"],#region-main{padding-left:0!important;padding-right:0!important}
.secondary-navigation .moremenu,.secondary-navigation .nav-tabs{margin:0!important;max-width:none!important}
.secondary-navigation .moremenu{padding:0!important;height:auto!important;border:0!important}
.primary-navigation .more-nav{align-items:center}
.drawer-toggler{top:calc(var(--mp-nav,60px) + var(--mp-bar-h,0px) + 14px)!important}
.drawer-toggler .btn{width:20px!important;height:46px!important}
.drawer-toggler .btn .icon{margin:0!important;font-size:12px}
.popover-region:not(.collapsed) .popover-region-container{display:flex;flex-direction:column}
.popover-region:not(.collapsed) .popover-region-content-container{flex:1;min-height:0;height:auto!important}
.popover-region .see-all-link{position:static!important}
.popover-region-footer-container{position:static!important;height:auto!important;line-height:1.5!important}
#usernavigation .usermenu .dropdown-menu,#usernavigation .usermenu .carousel,#usernavigation .usermenu .carousel-item{outline:0!important;box-shadow:none}
.activity-header .activity-description{border-top:0;margin-top:0}
#feedback h3,#frontpage-category-names h2,.submissionstatustable>h3,#region-main-box h2.main{font-size:1.15rem!important;font-weight:700}
.course_category_tree .category[data-depth="2"].with_children>.info .categoryname{padding-left:28px!important;background-position:6px center}
.single-section-page .mp-peek{display:none!important}
.path-mod-workshop .userplan dl.phase{background:var(--mp-card)!important;border-color:var(--mp-line)!important}
.path-mod-workshop .userplan dl.phase dt,.path-mod-workshop .userplan dl.phase dd{background:none!important;border-color:var(--mp-line)!important}
.path-mod-workshop .userplan dl.phase.active{background:#eef5fd!important}

/* 成績一覧（全コース） */
.mp-go-row{display:flex;align-items:center;gap:10px;padding:9px 4px;border-top:1px solid var(--mp-line);color:inherit!important;text-decoration:none!important;font-size:15px}
.mp-go-row:first-of-type{border-top:0}
.mp-go-row:hover{background:var(--mp-gray-bg)}
.mp-go-row b{font-size:16px;white-space:nowrap}
.mp-go-row .mp-go-none{font-size:13px;font-weight:400;color:var(--mp-gray)}

/* スマホだけで使う部品（Macでは出さない） */
.mp-cal-detail,.mp-dl-all{display:none}

/* スマホ */
@media (max-width:700px){
#page.drawers,#page.drawers:not(.show-drawer-left):not(.show-drawer-right){padding-left:8px!important;padding-right:8px!important}
#page.drawers{padding-bottom:calc(16px + env(safe-area-inset-bottom))!important}
#page.drawers .main-inner,body.limitedwidth #page.drawers .main-inner{padding:8px 0!important}
#region-main{padding-left:0!important;padding-right:0!important}
.mp-card{padding:12px}
.mp-btn,.mp-seg{min-height:38px;padding:6px 14px;font-size:14px}
.mp-orig-toggle{width:100%}
.drawer-toggler.drawer-left-toggle,.drawer-toggler.drawer-right-toggle{display:none!important}
/* 締切 */
.mp-dl-card{max-height:none;overflow:visible}
.mp-dl-row,.mp-overdue .mp-dl-row{grid-template-columns:46px minmax(0,1fr) auto;gap:8px;padding:10px 0}
.mp-overdue .mp-dl-row{grid-template-columns:minmax(0,1fr) auto}
.mp-overdue .mp-dl-time{grid-column:1/-1}
.mp-dl-x{width:40px;height:44px;margin-right:-8px;font-size:20px}
.mp-overdue summary,.mp-others summary,.mp-gr-fold summary,.mp-bd-future summary{padding:10px 0;font-size:14px}
.mp-bar{font-size:14px}
.mp-has-over .mp-bar-others{display:none}
.mp-bar-summary{padding:10px 12px;gap:8px}
/* Home：時間割 → 締切 → カレンダー */
.mp-home,.mp-home .mp-grid-dash{display:flex;flex-direction:column;align-items:stretch;gap:12px}
.mp-home .mp-grid-dash{display:contents}
.mp-home .mp-tt-card{order:1}
.mp-home .mp-dl-card{order:2}
.mp-home .mp-cal-card{order:3}
.mp-home .mp-dl:not(.mp-dl-full) .mp-dl-extra{display:none}
.mp-home .mp-dl-all{display:block;width:100%;padding:12px 0;border:0;background:none;color:var(--mp-accent);font-size:14px}
/* 時間割 */
.mp-tt,.mp-tt-big .mp-tt{grid-template-columns:16px repeat(var(--days),minmax(0,1fr));gap:3px}
.mp-tt-cell.mp-filled,.mp-tt-big .mp-tt-cell.mp-filled{font-size:12px;line-height:1.3;padding:5px 4px;border-radius:6px;overflow:hidden}
.mp-tt-big .mp-tt-cell.mp-filled{font-size:13px}
.mp-tt-cell{min-height:76px;border-radius:6px}
.mp-tt-name{-webkit-line-clamp:4}
.mp-tt-cell.mp-filled .mp-pill,.mp-tt-big .mp-tt-cell.mp-filled .mp-pill{font-size:10px;padding:0 4px;max-width:100%;overflow:hidden}
.mp-tt.mp-tt-editing{grid-template-columns:20px repeat(var(--days),130px)!important;overflow-x:auto;padding-bottom:8px}
.mp-tt-select{font-size:16px;min-height:42px}
.mp-chip{font-size:14px;padding:7px 12px}
/* カレンダー */
.mp-cal-day,.mp-grid-tasks .mp-cal-day{min-height:50px;padding:3px 2px;flex-direction:row;flex-wrap:wrap;align-content:flex-start;cursor:pointer}
.mp-cal-num{width:100%;font-size:13px;text-align:center;padding:0;white-space:nowrap}
.mp-cal-md{font-size:12px;line-height:19.5px;letter-spacing:-.3px}
.mp-cal-day .mp-cal-ev{width:8px;height:8px;padding:0;border-radius:50%;pointer-events:none;background:currentColor!important}
.mp-cal-day .mp-cal-ev.mp-done{color:#c4c7ca!important;background:#c4c7ca!important}
.mp-cal-day .mp-cal-ev.mp-cal-over{box-shadow:0 0 0 2px var(--mp-red)}
.mp-cal-day .mp-cal-ev>*{display:none}
.mp-cal-more{pointer-events:none;font-size:0}
.mp-cal-more::after{content:'＋';font-size:10px}
.mp-cal-day.mp-cal-sel{box-shadow:inset 0 0 0 2px var(--mp-accent)}
.mp-cal-detail{display:block;margin-top:12px}
.mp-cal-legend{display:none}
/* コースページ */
.mp-bd-row{flex-direction:column;gap:5px;padding:11px 4px}
.mp-bd-new{padding-left:8px;padding-right:8px}
.mp-bd-date{flex:none}
.mp-bd-item{min-height:40px;padding:6px 11px}
.mp-bd-row .mp-bd-note{min-height:0;padding:2px 0}
.mp-bd-no{display:inline;margin-left:8px}
.mp-bd-list .mp-bd-item{min-height:44px;padding:8px 2px}
.mp-bd-only-side .mp-bd-side{grid-template-columns:minmax(0,1fr)}
.mp-search{position:static}
.mp-jump{min-height:36px;padding:5px 12px}
.mp-peek{padding-left:0}
.mp-peek-chip{padding-top:5px;padding-bottom:5px}
.popover-region-container{position:fixed!important;top:calc(var(--mp-nav,60px) + 6px)!important;left:8px!important;right:8px!important;bottom:auto!important;width:auto!important;height:70vh!important}
.discussion-list .topic,.discussion-list .topic *{text-align:left!important}
.fileuploadsubmissiontime{float:none!important;display:block;font-size:13px;color:var(--mp-gray)}
/* 元のMoodleの表を縦積みに */
.submissionstatustable table.submissionsummarytable>tbody>tr,.submissionstatustable .submissionsummarytable>table>tbody>tr,.submissionstatustable .submissionsummarytable .table-responsive>table>tbody>tr{display:block;border-top:1px solid var(--mp-line)}
.submissionstatustable .submissionsummarytable>table>tbody>tr>*,.submissionstatustable .submissionsummarytable .table-responsive>table>tbody>tr>*{display:block;width:100%!important;border-top:0!important;padding:8px 12px!important}
.submissionstatustable .submissionsummarytable>table>tbody>tr>th,.submissionstatustable .submissionsummarytable .table-responsive>table>tbody>tr>th{padding:5px 12px!important}
.quizreviewsummary>tbody>tr{display:flex}
.quizreviewsummary>tbody>tr>th{flex:0 0 96px}
.quizreviewsummary>tbody>tr>td{flex:1}
.discussion-list,.discussion-list>tbody{display:block}
.discussion-list>thead{display:none}
.discussion-list>tbody>tr{display:flex;flex-wrap:wrap;align-items:center;gap:2px 10px;padding:12px 14px;border-bottom:1px solid var(--mp-line)}
.discussion-list>tbody>tr:last-child{border-bottom:0}
.discussion-list>tbody>tr>*{display:block;border:0!important;padding:0!important;width:auto!important;font-size:13px;color:var(--mp-gray)}
.discussion-list>tbody>tr>.topic{flex:1 0 100%;min-width:0;max-width:none!important}
.discussion-list>tbody>tr>.topic .p-3{padding:0!important}
.discussion-list>tbody>tr>.topic a{font-size:16px;line-height:1.4}
.discussion-list>tbody>tr>.author,.discussion-list>tbody>tr>td:first-child,.discussion-list>tbody>tr>td:last-child,.discussion-list>tbody>tr>td:nth-child(5):not(:has([data-mp-replies])){display:none}
.discussion-list>tbody>tr>td:nth-child(5)::before{content:"${T('返信 ')}"}
.discussion-list>tbody>tr>td:nth-child(5) *{display:inline}
.discussion-list>tbody>tr img.userpicture{display:none}
.discussion-list>tbody>tr .author-info{display:flex;gap:10px;margin:0!important}
.discussion-list>tbody>tr .author-info,.discussion-list>tbody>tr .author-info>*{margin:0!important;padding:0!important;width:auto!important;max-width:none!important;overflow:visible!important}
.discussion-list>tbody>tr>.limit-width{max-width:none!important}
.discussion-list>tbody>tr .author-info a{color:var(--mp-gray)!important}
.discussion-list .topic *{white-space:normal!important;max-width:none!important}
/* 評定 */
.mp-gr-row,.mp-gr-nopct .mp-gr-row{grid-template-columns:minmax(0,1fr) auto 42px;gap:8px;padding:10px 2px}
.mp-gr-nopct .mp-gr-row{grid-template-columns:minmax(0,1fr) auto}
}

/* 右上のボタンとパネル */
.mp-has-tools #usernavigation>*:not(#mp-tools):not(.mp-keep){display:none!important}
#mp-tools{display:flex;align-items:center;gap:6px}
.mp-tool{position:relative;display:flex;align-items:center;justify-content:center;width:40px;height:40px;padding:0;border:0;border-radius:10px;background:var(--mp-gray-bg);color:var(--mp-gray);font-size:13px;font-weight:700}
.mp-tool[data-p="me"]{background:#e3effc;color:var(--mp-accent)}
.mp-tool:hover,.mp-tool[aria-expanded="true"]{background:var(--mp-accent);color:#fff}
.mp-tool:focus-visible,.mp-p-row:focus-visible,.mp-p-more:focus-visible{outline:2px solid var(--mp-accent);outline-offset:2px}
.mp-count{position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;line-height:18px;padding:0 5px;border-radius:999px;background:var(--mp-red);color:#fff;font-size:11px;text-align:center}
#mp-panel{position:fixed;top:calc(var(--mp-nav,60px) + 6px);right:12px;z-index:1040;display:flex;flex-direction:column;width:440px;max-width:calc(100vw - 16px);max-height:calc(100vh - var(--mp-nav,60px) - 24px);background:var(--mp-card);color:#1d2125;border:1px solid var(--mp-line);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.16);overflow:hidden}
#mp-panel.mp-panel-me{width:240px}
.mp-p-head{display:flex;align-items:center;justify-content:space-between;padding:8px 8px 8px 14px;border-bottom:1px solid var(--mp-line)}
.mp-p-head h3{margin:0;font-size:16px;font-weight:700}
.mp-p-body{overflow-y:auto;overscroll-behavior:contain;padding:8px}
.mp-p-input{width:100%;height:42px;padding:0 12px;border:1px solid #8f959e;border-radius:10px;font-size:16px;background:var(--mp-card);color:inherit}
.mp-p-input:focus{outline:2px solid var(--mp-accent);outline-offset:0;border-color:transparent}
.mp-p-group{margin:4px 0 10px}
.mp-p-group h4{margin:0;padding:6px;font-size:13px;font-weight:700;color:var(--mp-gray);border-bottom:2px solid var(--mp-line)}
.mp-p-group h4 small{margin-left:6px;font-weight:400}
.mp-p-row{display:flex;align-items:flex-start;gap:8px;padding:9px 6px;border-bottom:1px solid var(--mp-line);color:inherit!important;text-decoration:none!important}
.mp-p-row:hover{background:var(--mp-gray-bg)}
.mp-p-main{flex:1;min-width:0}
.mp-p-title{display:block;font-size:15px;line-height:1.4;overflow-wrap:anywhere}
.mp-p-sub{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;margin-top:2px;font-size:13px;line-height:1.5;color:var(--mp-gray);overflow-wrap:anywhere}
.mp-p-sub .mp-tag{margin-right:6px}
.mp-p-right{flex:none;font-size:12.5px;color:var(--mp-gray);line-height:21px;white-space:nowrap}
.mp-p-kind{flex:none;width:84px;padding:2px 6px;border-radius:6px;background:var(--mp-gray-bg);color:var(--mp-gray);font-size:12px;text-align:center}
.mp-p-unread{background:#eef5fd}
.mp-p-unread .mp-p-title{font-weight:700}
.mp-p-more{display:block;width:100%;padding:9px;border:0;background:none;color:var(--mp-accent);font-size:14px;text-align:center}
.mp-p-deep{display:block;margin:4px auto 8px}
.mp-p-foot{display:flex;justify-content:center;gap:8px;padding:6px}
.mp-p-line{margin-top:6px;border-top:1px solid var(--mp-line);border-bottom:0}
/* 通知 */
.mp-n-tabs{display:flex;gap:4px;padding:0 0 8px}
.mp-n-tab{flex:1;min-height:38px;padding:4px 2px;border:0;border-radius:9px;background:var(--mp-gray-bg);color:#1d2125;font-size:13.5px;white-space:nowrap}
.mp-n-tab small{margin-left:4px;color:var(--mp-gray);font-size:12px}
.mp-n-tab[aria-pressed="true"]{background:var(--mp-accent);color:#fff;font-weight:700}
.mp-n-tab[aria-pressed="true"] small{color:#fff}
.mp-n-tab:disabled{opacity:.45}
.mp-n-tab:focus-visible{outline:2px solid var(--mp-accent);outline-offset:2px}
.mp-n-top{display:flex;align-items:center;gap:6px;min-width:0}
.mp-n-top .mp-tag{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mp-n-kind{flex:none;font-size:12.5px;color:var(--mp-gray)}
.mp-n-title{color:#1d2125;font-size:15px;line-height:1.4}
.mp-n-row.mp-p-unread .mp-n-title{font-weight:700}
/* 左上のロゴ */
.navbar .mp-logo,.drawerheader .mp-logo{display:inline-flex;align-items:center;gap:7px;padding:0;margin-right:18px;text-decoration:none!important}
.mp-sign svg{display:block;width:auto}
.mp-sign-top{display:inline-flex;align-items:center;padding-left:12px;border-left:1px solid var(--mp-line)}
.mp-sign-top svg{height:12px}
.mp-foot-update{display:inline-block;padding:8px 6px;font-size:13px}
.mp-tt-term{font:inherit;color:inherit;border:1px solid var(--mp-line);border-radius:8px;background:var(--mp-card);padding:2px 6px;min-height:36px}
.mp-foot{text-align:center;font-size:11px;color:var(--mp-gray);padding:18px 0 6px}
.mp-sign-foot{display:none;justify-content:center;padding-bottom:4px}
.mp-sign-foot svg{height:13px}
@media (max-width:767.98px){.mp-sign-top{display:none}.mp-sign-foot{display:flex}}
.mp-logo-mark{width:34px;height:34px;flex:none}
.mp-logo-word{width:88px;height:22px;flex:none}
.primary-navigation{display:none!important}
.mp-phone-nav{display:none;align-items:center;gap:8px;margin-left:4px}
.navbar .mp-phone-nav .mp-logo{margin:0}
@media (max-width:767.98px){.navbar .navbar-brand.mp-logo{display:none!important}.mp-phone-nav{display:flex}}
/* メッセージのページ */
body.mp-talk-list.mp-hide-orig [role="main"] > :not(#mp-root){display:none!important}
.mp-talk-back{display:inline-block;margin:0 0 8px}
.mp-talk-one .message-app.main{height:calc(100vh - 220px)!important;min-height:380px!important;max-height:none!important}
.mp-talk-one .message-app .conversationcontainer{display:none!important}
.mp-talk-one .message-app .conversationcontainer+*{flex:0 0 100%!important;width:100%!important;max-width:100%!important}
.mp-talk-one .message-app [data-action="close-conversation"],.mp-talk-one .message-app [data-route-back]{display:none!important}
/* いらないもの */
.mp-extra,#page-user-profile #page-header .singlebutton{display:none!important}
.mp-show-extra .mp-extra{display:inline-block!important}
.mp-show-extra li.mp-extra{display:list-item!important}
.mp-home-page.mp-hide-orig .drawer-right,.mp-home-page.mp-hide-orig .drawer-right-toggle{display:none!important}
@media (min-width:992px){.mp-home-page.mp-hide-orig #page.drawers.show-drawer-right{margin-right:0!important}}
@media (max-width:700px){
#mp-panel,#mp-panel.mp-panel-me{left:8px;right:8px;width:auto;max-height:calc(100dvh - var(--mp-nav,60px) - 20px)}
.mp-p-row{padding:11px 6px}
}
`;
    document.head.append(el('style', { id: 'mp-style' }, css));
  }

  // 固定メニューと締切バーの高さに合わせて、貼り付く位置を調整する
  function syncOffsets() {
    const nav = document.querySelector('nav.navbar.fixed-top, nav.fixed-top');
    const summary = document.querySelector('#mp-bar .mp-bar-summary');
    const root = document.documentElement.style;
    root.setProperty('--mp-nav', (nav ? nav.getBoundingClientRect().height : 0) + 'px');
    root.setProperty('--mp-bar-h', (summary ? summary.getBoundingClientRect().height : 0) + 'px');
  }
  addEventListener('resize', syncOffsets);

  // ---------- 起動 ----------
  async function main() {
    if (!isLoggedIn() || !sesskey()) return;
    en = !/^ja/i.test(document.documentElement.lang || 'ja');
    injectCSS();
    document.body.classList.toggle('mp-en', en);
    const restored = restoreSettings(); // 待たずに先へ進む。読めたら時間割だけ出し直す
    rememberDone();
    const cls = document.body.classList;
    // メッセージなど、同じレイアウトを使う別のページは置き換えない
    const isDash = cls.contains('pagelayout-mydashboard') && isHomePath;
    const isMyCourses = cls.contains('pagelayout-mycourses');
    if (isDash) cls.add('mp-home-page');
    forgetOthers();
    // 一番見たいものから先に出す
    if (isDash || isMyCourses) startHome(!isDash);
    tweakNav();
    polish();
    try { tidyActivity(); } catch (e) { console.warn('[クマコマ] このページは元のままにします', e); }
    try { addTools(); } catch (e) { console.warn('[クマコマ] 右上のボタンは元のままにします', e); }
    brandLogo();
    makerSign();
    tidyProfile();
    tidyNotices();
    syncOffsets();
    showPage();
    if (isDash) updateNotice();
    if (isDash || isMyCourses) return;

    // ほかのページ：締切バーは前回の内容をすぐ出す
    const old = eventsNow();
    if (old) { renderBar(old); syncOffsets(); }
    onHidden(() => {
      const p = document.querySelector('#mp-bar .mp-bar-panel');
      const evs = eventsNow();
      if (p && evs) { renderBar(evs, !p.hidden); syncOffsets(); }
    });
    if (document.body.id === 'page-grade-report-user-index') renderGrades();
    const loading = getEvents().catch((e) => { console.warn('[クマコマ] 締切を取得できませんでした', e); return null; });
    if ((document.body.id || '').startsWith('page-course-view') && location.pathname.startsWith('/course/')) {
      // 「未提出なし」を間違えないように、30分より古い内容なら新しいものを待つ
      const c = peek('events3');
      const recent = c && Date.now() - c.t < 30 * 60e3;
      if (lsGet('courseView') === null) await within(restored, 600);
      enhanceCourse((recent ? old : await loading) || old || []);
    }
    if (location.pathname === '/message/index.php') {
      try { await renderTalkPage(); } catch (e) { console.warn('[クマコマ] メッセージは元の画面のままにします', e); }
    }
    if (document.body.id === 'page-grade-report-overview-index') {
      let courses = coursesNow();
      if (!courses) { try { courses = await getCourses(); } catch { /* 学期で分けられないだけ */ } }
      renderGradeOverview(courses || []);
    }
    const events = await loading;
    const panel = document.querySelector('#mp-bar .mp-bar-panel');
    if (events && !same(events, old) && !(panel && !panel.hidden)) renderBar(events);
    syncOffsets();
  }

  // 画面の部品がそろったらすぐ始める（ページの読み込みが全部終わるのは待たない）
  let started = false;
  const start = () => {
    if (started || !(document.readyState !== 'loading' || document.querySelector('#page-footer'))) return;
    started = true;
    watch.disconnect();
    main().catch((e) => console.warn('[クマコマ]', e)).finally(showPage);
  };
  const watch = new MutationObserver(start);
  watch.observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', start);
  start();
})();
