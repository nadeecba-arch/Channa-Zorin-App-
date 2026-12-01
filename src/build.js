const fs = require('fs');
const path = require('path');
const distDir = path.join(__dirname, '..', 'dist');
fs.mkdirSync(distDir, { recursive: true });
const htmlContent = `<!DOCTYPE html>
<html lang="si">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Channa Zorin AI Studio</title>
  <style>
    :root {
      --bg: #0f172a;
      --card: #1e293b;
      --card-2: #090d16;
      --accent: #38bdf8;
      --accent-2: #c084fc;
      --phrase-accent: #f472b6;
      --text: #f8fafc;
      --muted: #94a3b8;
      --border: #334155;
      --ok: #22c55e;
      --err: #ef4444;
    }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    body { margin: 0; font-family: system-ui, -apple-system, 'Noto Sans Sinhala', sans-serif; background: var(--bg); color: var(--text); padding-bottom: 82px; }
    .auth-overlay { position: fixed; inset: 0; z-index: 100; background: radial-gradient(circle at top, #1e293b 0%, #090d16 75%); display: flex; align-items: center; justify-content: center; padding: 16px; overflow-y: auto; }
    .auth-box { width: 100%; max-width: 440px; background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 20px; box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
    .auth-title { margin: 0 0 6px; font-size: 1.2rem; color: var(--accent); }
    .auth-sub { margin: 0 0 14px; font-size: 0.8rem; color: var(--muted); line-height: 1.45; }
    .auth-msg { font-size: 0.8rem; color: #fca5a5; background: rgba(239,68,68,0.12); border: 1px solid rgba(239,68,68,0.3); border-radius: 10px; padding: 9px 11px; margin-bottom: 12px; display: none; }
    .pin-input { text-align: center; letter-spacing: 0.45em; font-size: 1.25rem !important; font-weight: 700; }
    header { position: sticky; top: 0; z-index: 25; background: rgba(15, 23, 42, 0.94); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); padding: 12px 16px; display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    header h1 { margin: 0; font-size: 1.05rem; font-weight: 700; color: var(--accent); }
    header p { margin: 2px 0 0; font-size: 0.7rem; color: var(--muted); }
    main { padding: 14px; max-width: 780px; margin: 0 auto; }
    .panel { display: none; }
    .panel.active { display: block; }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 14px; margin-bottom: 14px; }
    .card h2 { margin: 0 0 8px; font-size: 0.98rem; color: #e2e8f0; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px; }
    label { display: block; font-size: 0.78rem; color: var(--muted); margin-bottom: 5px; }
    textarea, input, select { width: 100%; background: var(--card-2); color: var(--text); border: 1px solid var(--border); border-radius: 10px; padding: 10px 12px; font-size: 0.92rem; margin-bottom: 10px; }
    textarea { min-height: 82px; resize: vertical; }
    button { background: linear-gradient(135deg, var(--accent), var(--accent-2)); color: #fff; border: none; border-radius: 10px; padding: 10px 14px; font-size: 0.88rem; font-weight: 600; cursor: pointer; }
    button.secondary { background: var(--card-2); border: 1px solid var(--border); color: var(--text); }
    button.small { padding: 6px 10px; font-size: 0.74rem; }
    .out-box { background: var(--card-2); border: 1px dashed var(--accent); border-radius: 10px; padding: 12px; min-height: 52px; font-size: 0.98rem; font-weight: 600; color: #bae6fd; word-break: break-word; white-space: pre-wrap; }
    .auto-banner { margin-top: 8px; font-size: 0.76rem; color: #86efac; background: rgba(34, 197, 94, 0.12); border: 1px solid rgba(34, 197, 94, 0.3); border-radius: 8px; padding: 8px 10px; }
    .chip-row { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
    .chip { font-size: 0.74rem; background: var(--card-2); border: 1px solid var(--border); padding: 6px 10px; border-radius: 999px; color: var(--muted); cursor: pointer; }
    .tokens-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(175px, 1fr)); gap: 8px; margin-top: 10px; }
    .tok-card { background: var(--card-2); border: 1px solid var(--border); border-radius: 10px; padding: 10px; }
    .tok-zorin { font-weight: 700; color: var(--accent); font-size: 0.95rem; }
    .tok-meta { font-size: 0.74rem; color: var(--muted); margin-top: 3px; }
    .dict-item { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; padding: 10px 0; border-bottom: 1px solid var(--border); }
    .dict-item:last-child { border-bottom: none; }
    .zorin-word { font-weight: 700; color: var(--accent); font-size: 0.96rem; word-break: break-word; }
    .zorin-phrase { font-weight: 700; color: #f9a8d4; font-size: 0.96rem; word-break: break-word; }
    .meaning { font-size: 0.8rem; color: var(--muted); margin-top: 2px; }
    .pos-badge { font-size: 0.68rem; padding: 3px 8px; border-radius: 6px; background: rgba(56, 189, 248, 0.15); color: var(--accent); text-transform: uppercase; white-space: nowrap; }
    .phrase-badge { font-size: 0.68rem; padding: 3px 8px; border-radius: 6px; background: rgba(244, 114, 182, 0.16); color: #f9a8d4; text-transform: uppercase; white-space: nowrap; }
    .status-pill { font-size: 0.72rem; padding: 4px 9px; border-radius: 999px; background: rgba(34, 197, 94, 0.15); color: #86efac; border: 1px solid rgba(34, 197, 94, 0.35); cursor: pointer; }
    .section-tabs { display: flex; gap: 8px; margin-bottom: 10px; flex-wrap: wrap; }
    nav.bottom-nav { position: fixed; bottom: 0; left: 0; right: 0; height: 64px; background: rgba(15, 23, 42, 0.96); border-top: 1px solid var(--border); display: grid; grid-template-columns: repeat(4, 1fr); z-index: 30; }
    nav.bottom-nav button { background: transparent; border-radius: 0; color: var(--muted); font-size: 0.72rem; padding: 6px 4px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; }
    nav.bottom-nav button.active { color: var(--accent); }
  </style>
</head>
<body>
  <div id="authScreen" class="auth-overlay">
    <!-- 1. First-time Email + Password Setup -->
    <div class="auth-box" id="setupAuthCard" style="display:none;">
      <h2 class="auth-title">Account Setup (Email + Password)</h2>
      <p class="auth-sub">මුල් වරට Email එක සහ Password එක සකසන්න. Password දුන්නට පස්සේ ඉලක්කම් 6ක PIN එකක් සකසන්න ඕනේ.</p>
      <div id="setupErr" class="auth-msg"></div>
      <label for="setupEmail">Email Address</label>
      <input id="setupEmail" type="email" placeholder="example@gmail.com" autocomplete="email" />
      <label for="setupPass">Password (අවම අකුරු 4)</label>
      <input id="setupPass" type="password" placeholder="Password එක ඇතුළත් කරන්න" autocomplete="new-password" />
      <label for="setupPass2">Confirm Password</label>
      <input id="setupPass2" type="password" placeholder="Password එක නැවත ඇතුළත් කරන්න" autocomplete="new-password" />
      <button style="width:100%;" onclick="createAccountProceedPin()">Next: Set 6-Digit PIN</button>
    </div>
    <!-- 2. Create 6-Digit PIN & Confirm -->
    <div class="auth-box" id="createPinCard" style="display:none;">
      <h2 class="auth-title">Set 6-Digit PIN</h2>
      <p class="auth-sub">ඉලක්කම් 6ක (0-9) PIN එකක් ඇතුළත් කර, එය Confirm කරන්න. ඉන්පසු සෑම log වීමකදීම PIN එක අවශ්‍ය වේ.</p>
      <div id="createPinErr" class="auth-msg"></div>
      <label for="pinNew1">6-Digit PIN (ඉලක්කම් 6ක්)</label>
      <input id="pinNew1" class="pin-input" type="password" inputmode="numeric" maxlength="6" placeholder="••••••" />
      <label for="pinNew2">Confirm 6-Digit PIN</label>
      <input id="pinNew2" class="pin-input" type="password" inputmode="numeric" maxlength="6" placeholder="••••••" />
      <button style="width:100%;" onclick="saveNewPinAndEnter()">Confirm PIN &amp; Enter App</button>
    </div>
    <!-- 3. Returning Entry: Always Ask 6-Digit PIN -->
    <div class="auth-box" id="pinLoginCard" style="display:none;">
      <h2 class="auth-title">Enter 6-Digit PIN</h2>
      <p id="pinAccountHint" class="auth-sub">ඇප් එකට ඇතුළු වීමට ඔයාගේ ඉලක්කම් 6ක PIN එක ඇතුළත් කරන්න. PIN එක නිවැරදි නම් පමණක් ඇතුළට යයි.</p>
      <div id="pinLoginErr" class="auth-msg"></div>
      <label for="pinEntry">6-Digit PIN</label>
      <input id="pinEntry" class="pin-input" type="password" inputmode="numeric" maxlength="6" placeholder="••••••" />
      <button style="width:100%; margin-bottom:8px;" onclick="verifyPinAndEnter()">Unlock App</button>
      <button class="secondary small" style="width:100%;" onclick="openForgotPinScreen()">Forgot PIN</button>
    </div>
    <!-- 4. Forgot PIN: Verify Saved Email & Password -> Set New 6-Digit PIN -->
    <div class="auth-box" id="forgotPinCard" style="display:none;">
      <h2 class="auth-title">Forgot PIN — Reset with Email &amp; Password</h2>
      <p class="auth-sub">PIN අමතක වුණා නම් කලින් දුන්න Email එක සහ Password එක නිවැරදිව ලබා දී අලුත් ඉලක්කම් 6ක PIN එකක් සකසන්න.</p>
      <div id="forgotPinErr" class="auth-msg"></div>
      <label for="fpEmail">Saved Email Address</label>
      <input id="fpEmail" type="email" placeholder="example@gmail.com" />
      <label for="fpPass">Saved Password</label>
      <input id="fpPass" type="password" placeholder="Password ඇතුළත් කරන්න" />
      <label for="fpNewPin1">New 6-Digit PIN</label>
      <input id="fpNewPin1" class="pin-input" type="password" inputmode="numeric" maxlength="6" placeholder="••••••" />
      <label for="fpNewPin2">Confirm New 6-Digit PIN</label>
      <input id="fpNewPin2" class="pin-input" type="password" inputmode="numeric" maxlength="6" placeholder="••••••" />
      <button style="width:100%; margin-bottom:8px;" onclick="resetPinWithCredentials()">Verify &amp; Set New PIN</button>
      <button class="secondary small" style="width:100%;" onclick="backToPinLogin()">Back to PIN Login</button>
    </div>
  </div>
  <header>
    <div>
      <h1>Channa Zorin AI</h1>
      <p id="userSubtitle">Auto Words &amp; Phrases Dictionary + Gemini AI</p>
    </div>
    <span id="apiStatus" class="status-pill" onclick="switchTab('settings')">API Key</span>
  </header>
  <main>
    <section id="tab-ai" class="panel active">
      <div class="card">
        <h2>AI Grammar Analyzer &amp; Translator</h2>
        <div class="chip-row">
          <span class="chip" onclick="setExample('මම බත් කනවා')">මම බත් කනවා</span>
          <span class="chip" onclick="setExample('අපි ගෙදර යමු')">අපි ගෙදර යමු</span>
          <span class="chip" onclick="setExample('එයා ඊයේ ගියා')">එයා ඊයේ ගියා</span>
          <span class="chip" onclick="setExample('මට සල්ලි 2500ක් ඕනේ')">මට සල්ලි 2500ක් ඕනේ</span>
        </div>
        <label for="aiInput">සිංහල හෝ English වාක්‍යය / වචනය</label>
        <textarea id="aiInput" placeholder="උදා: මම ඊයේ චන්නගේ ගෙදර ගියා..."></textarea>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button id="aiBtn" onclick="runGeminiTranslate()">Translate &amp; Auto-Save</button>
          <button class="secondary" onclick="runRuleFallback()">Offline Rule &amp; Auto-Save</button>
        </div>
        <label style="margin-top:12px;">Channa Zorin Translation</label>
        <div id="aiOutput" class="out-box">Unio bonnokath kalea</div>
        <div id="autoSaveLog" class="auto-banner">Translate කරන හැම වාරයකදීම වචන වෙනමත්, වාක්‍ය වෙනමත් Dictionary එකට auto save වේ.</div>
        <div id="tokenBreakdown" class="tokens-grid"></div>
      </div>
    </section>
    <section id="tab-tools" class="panel">
      <div class="card">
        <h2>Prefix + First-Letter Swap</h2>
        <label for="swapBase">මූල වචනය (Base word)</label>
        <input id="swapBase" type="text" value="poth" />
        <label for="swapCat">වර්ගය (Category)</label>
        <select id="swapCat">
          <option value="noun">Common Noun (konno / k-swap)</option>
          <option value="adj">Adjective (pipo / p-swap)</option>
          <option value="question">Question Word (sea / s-swap)</option>
          <option value="conj">Conjunction (line / l-swap)</option>
        </select>
        <button onclick="doSwap()">Swap Word</button>
        <label style="margin-top:10px;">Result</label>
        <div id="swapOut" class="out-box">ponnokoth</div>
      </div>
      <div class="card">
        <h2>Alphabetical Number System (0 - 9,999,999)</h2>
        <label for="numVal">ඉලක්කම (Number)</label>
        <input id="numVal" type="number" min="0" max="9999999" value="2500" />
        <button onclick="doNumber()">Convert Number</button>
        <label style="margin-top:10px;">Zorin Number</label>
        <div id="numOut" class="out-box">Bmba Eapin</div>
      </div>
    </section>
    <section id="tab-dict" class="panel">
      <div class="card">
        <h2>
          <span>Auto Dictionary (වචන &amp; වාක්‍ය)</span>
          <button class="secondary small" onclick="clearAutoHistory()">Clear Auto Items</button>
        </h2>
        <input id="dictFilter" type="text" placeholder="සොයන්න (Search word / phrase / meaning)..." oninput="renderAllDictViews()" />
        <div class="section-tabs">
          <button class="small" id="filter-all" onclick="setDictFilterMode('all')">All</button>
          <button class="secondary small" id="filter-words" onclick="setDictFilterMode('words')">වචන (Words)</button>
          <button class="secondary small" id="filter-phrases" onclick="setDictFilterMode('phrases')">වාක්‍ය (Phrases)</button>
        </div>
      </div>
      <div class="card" id="wordsSectionCard">
        <h2><span>වචන ශබ්දකෝෂය (Individual Words)</span><span id="wordCountBadge" class="pos-badge">0</span></h2>
        <div id="wordsContainer"></div>
      </div>
      <div class="card" id="phrasesSectionCard">
        <h2><span>වාක්‍ය ශබ්දකෝෂය (Saved Sentences / Phrases)</span><span id="phraseCountBadge" class="phrase-badge">0</span></h2>
        <div id="phrasesContainer"></div>
      </div>
      <div class="card">
        <h2>AI Smart Word Generator</h2>
        <label for="aiTopic">මාතෘකාව / විෂය (Topic)</label>
        <input id="aiTopic" type="text" placeholder="උදා: සොබාදහම, තාක්ෂණය, කෑම..." />
        <button onclick="generateAiWords()">Generate 10 Words with Gemini</button>
      </div>
    </section>
    <section id="tab-settings" class="panel">
      <div class="card">
        <h2>Security &amp; 6-Digit PIN</h2>
        <p id="accountInfoText" style="font-size:0.82rem; color:var(--muted); margin-top:0;"></p>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="secondary small" onclick="lockAppNow()">Lock Now (PIN Required)</button>
          <button class="secondary small" onclick="openForgotPinScreen()">Forgot / Reset PIN</button>
        </div>
      </div>
      <div class="card">
        <h2>Gemini API Key Settings</h2>
        <p style="font-size:0.8rem; color:var(--muted); margin-top:0;">ඔයාගේ Gemini API Key එක phone එකේ localStorage එකේ පමණක් සුරැකේ (GitHub code එකේ hardcode කර නැත).</p>
        <label for="apiKeyInput">Gemini API Key</label>
        <input id="apiKeyInput" type="password" placeholder="AIza..." />
        <label for="modelSelect">Model</label>
        <select id="modelSelect">
          <option value="gemini-2.5-flash">gemini-2.5-flash</option>
          <option value="gemini-2.5-pro">gemini-2.5-pro</option>
        </select>
        <div style="display:flex; gap:8px;">
          <button onclick="saveApiSettings()">Save Key</button>
          <button class="secondary" onclick="clearApiSettings()">Clear Key</button>
        </div>
      </div>
    </section>
  </main>
  <nav class="bottom-nav">
    <button id="nav-ai" class="active" onclick="switchTab('ai')"><span>AI Studio</span></button>
    <button id="nav-tools" onclick="switchTab('tools')"><span>Swap/Num</span></button>
    <button id="nav-dict" onclick="switchTab('dict')"><span>Dictionary</span></button>
    <button id="nav-settings" onclick="switchTab('settings')"><span>API Key</span></button>
  </nav>
  <script>
    const KEY_STORAGE = 'channa_zorin_gemini_key_v1';
    const MODEL_STORAGE = 'channa_zorin_gemini_model_v1';
    const WORDS_STORAGE = 'channa_zorin_auto_words_v1';
    const PHRASES_STORAGE = 'channa_zorin_auto_phrases_v1';
    const AUTH_USER_STORAGE = 'channa_zorin_auth_user_v1';
    const AUTH_PIN_STORAGE = 'channa_zorin_auth_pin_v1';
    function hashString(str) {
      let h = 2166136261;
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return (h >>> 0).toString(16);
    }
    function getSavedAccount() {
      try { const raw = localStorage.getItem(AUTH_USER_STORAGE); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
    }
    function getSavedPinHash() {
      return localStorage.getItem(AUTH_PIN_STORAGE) || '';
    }
    function isValidSixDigitPin(pin) {
      return /^\d{6}$/.test((pin || '').trim());
    }
    function showAuthErr(id, msg) {
      const el = document.getElementById(id);
      el.textContent = msg;
      el.style.display = 'block';
    }
    function hideAuthErr(id) {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    }
    function showOnlyAuthCard(cardId) {
      document.getElementById('authScreen').style.display = 'flex';
      ['setupAuthCard', 'createPinCard', 'pinLoginCard', 'forgotPinCard'].forEach(id => {
        document.getElementById(id).style.display = (id === cardId) ? 'block' : 'none';
      });
    }
    function updateAccountUi() {
      const acc = getSavedAccount();
      const sub = document.getElementById('userSubtitle');
      const info = document.getElementById('accountInfoText');
      const hint = document.getElementById('pinAccountHint');
      if (acc && acc.email) {
        sub.textContent = `${acc.email} • 6-Digit PIN Protected`;
        info.textContent = `Account: ${acc.email} (සෑම log වීමකදීම ඉලක්කම් 6ක PIN එක අවශ්‍ය වේ).`;
        hint.textContent = `${acc.email} ගිණුමට ඇතුළු වීමට ඔයාගේ ඉලක්කම් 6ක PIN එක ඇතුළත් කරන්න.`;
      } else {
        sub.textContent = 'Auto Words & Phrases Dictionary + Gemini AI';
        info.textContent = 'Account set කර නැත.';
      }
    }
    function evaluateAuthGate(forceLoginIfPinExists = true) {
      const acc = getSavedAccount();
      const pinHash = getSavedPinHash();
      updateAccountUi();
      if (!acc) {
        showOnlyAuthCard('setupAuthCard');
        return;
      }
      if (!pinHash) {
        showOnlyAuthCard('createPinCard');
        return;
      }
      if (forceLoginIfPinExists) {
        document.getElementById('pinEntry').value = '';
        hideAuthErr('pinLoginErr');
        showOnlyAuthCard('pinLoginCard');
      }
    }
    function createAccountProceedPin() {
      hideAuthErr('setupErr');
      const email = (document.getElementById('setupEmail').value || '').trim().toLowerCase();
      const p1 = document.getElementById('setupPass').value || '';
      const p2 = document.getElementById('setupPass2').value || '';
      if (!email || !email.includes('@')) { showAuthErr('setupErr', 'වලංගු Email ලිපිනයක් ඇතුළත් කරන්න.'); return; }
      if (p1.length < 4) { showAuthErr('setupErr', 'Password එක අවම අකුරු 4ක් වත් තිබිය යුතුය.'); return; }
      if (p1 !== p2) { showAuthErr('setupErr', 'Password දෙක එකිනෙකට ගැළපෙන්නේ නැහැ.'); return; }
      const record = { email, passHash: hashString(email + '::' + p1) };
      localStorage.setItem(AUTH_USER_STORAGE, JSON.stringify(record));
      updateAccountUi();
      document.getElementById('pinNew1').value = '';
      document.getElementById('pinNew2').value = '';
      hideAuthErr('createPinErr');
      showOnlyAuthCard('createPinCard');
    }
    function saveNewPinAndEnter() {
      hideAuthErr('createPinErr');
      const pin1 = (document.getElementById('pinNew1').value || '').trim();
      const pin2 = (document.getElementById('pinNew2').value || '').trim();
      if (!isValidSixDigitPin(pin1)) { showAuthErr('createPinErr', 'PIN එක අනිවාර්යයෙන්ම ඉලක්කම් 6ක් (0-9) විය යුතුය.'); return; }
      if (pin1 !== pin2) { showAuthErr('createPinErr', 'PIN දෙක එකිනෙකට ගැළපෙන්නේ නැහැ. නැවත Confirm කරන්න.'); return; }
      localStorage.setItem(AUTH_PIN_STORAGE, hashString('PIN::' + pin1));
      document.getElementById('authScreen').style.display = 'none';
    }
    function verifyPinAndEnter() {
      hideAuthErr('pinLoginErr');
      const pinHash = getSavedPinHash();
      if (!pinHash) { evaluateAuthGate(); return; }
      const entered = (document.getElementById('pinEntry').value || '').trim();
      if (!isValidSixDigitPin(entered)) {
        showAuthErr('pinLoginErr', 'කරුණාකර ඉලක්කම් 6ක PIN එක ඇතුළත් කරන්න.');
        return;
      }
      if (hashString('PIN::' + entered) !== pinHash) {
        showAuthErr('pinLoginErr', 'PIN එක වැරදියි! නිවැරදි PIN එක ඇතුළත් කරන්න.');
        document.getElementById('pinEntry').value = '';
        return;
      }
      document.getElementById('authScreen').style.display = 'none';
    }
    function lockAppNow() {
      evaluateAuthGate(true);
    }
    function openForgotPinScreen() {
      hideAuthErr('forgotPinErr');
      document.getElementById('fpEmail').value = '';
      document.getElementById('fpPass').value = '';
      document.getElementById('fpNewPin1').value = '';
      document.getElementById('fpNewPin2').value = '';
      showOnlyAuthCard('forgotPinCard');
    }
    function backToPinLogin() {
      evaluateAuthGate(true);
    }
    function resetPinWithCredentials() {
      hideAuthErr('forgotPinErr');
      const acc = getSavedAccount();
      if (!acc) { showOnlyAuthCard('setupAuthCard'); return; }
      const email = (document.getElementById('fpEmail').value || '').trim().toLowerCase();
      const pass = document.getElementById('fpPass').value || '';
      const p1 = (document.getElementById('fpNewPin1').value || '').trim();
      const p2 = (document.getElementById('fpNewPin2').value || '').trim();
      if (email !== acc.email || hashString(email + '::' + pass) !== acc.passHash) {
        showAuthErr('forgotPinErr', 'කලින් දුන්න Email එක හෝ Password එක වැරදියි.');
        return;
      }
      if (!isValidSixDigitPin(p1)) {
        showAuthErr('forgotPinErr', 'අලුත් PIN එක ඉලක්කම් 6ක් (0-9) විය යුතුය.');
        return;
      }
      if (p1 !== p2) {
        showAuthErr('forgotPinErr', 'අලුත් PIN දෙක එකිනෙකට ගැළපෙන්නේ නැහැ.');
        return;
      }
      localStorage.setItem(AUTH_PIN_STORAGE, hashString('PIN::' + p1));
      document.getElementById('authScreen').style.display = 'none';
      alert('අලුත් ඉලක්කම් 6ක PIN එක සාර්ථකව සකසන ලදී.');
    }
    const PRONOUNS = {
      'මම': 'Unio', 'i': 'Unio',
      'අපි': 'Uniyo', 'we': 'Uniyo',
      'ඔයා': 'Simio', 'you': 'Simio',
      'ඔයාලා': 'Simiyo',
      'ඇය': 'Silio', 'she': 'Silio',
      'එයා': 'Sigio', 'he': 'Sigio',
      'ඔවුන්': 'Sigiyo', 'they': 'Sigiyo'
    };
    const SWAP_MAP = {
      noun: { prefix: 'konno', swapChar: 'k' },
      adj: { prefix: 'pipo', swapChar: 'p' },
      question: { prefix: 'sea', swapChar: 's' },
      conj: { prefix: 'line', swapChar: 'l' }
    };
    const DEFAULT_WORDS = [
      { word: 'ponnokoth', pos: 'noun', si: 'පොත', en: 'Book', auto: false },
      { word: 'bonnokath', pos: 'noun', si: 'බත්', en: 'Rice', auto: false },
      { word: 'gonnokedara', pos: 'noun', si: 'ගෙදර', en: 'House', auto: false },
      { word: 'sonnokalli', pos: 'noun', si: 'සල්ලි', en: 'Money', auto: false },
      { word: 'wonnakathura', pos: 'noun', si: 'වතුර', en: 'Water', auto: false },
      { word: 'hipopoda', pos: 'adj', si: 'හොඳ', en: 'Good', auto: false },
      { word: 'keasoheda', pos: 'question', si: 'කොහෙද', en: 'Where', auto: false },
      { word: 'keasawada', pos: 'question', si: 'කවදාද', en: 'When', auto: false },
      { word: 'ninelisa', pos: 'conj', si: 'නිසා', en: 'Because', auto: false },
      { word: 'einelth', pos: 'conj', si: 'ඒත්', en: 'But', auto: false }
    ];
    const DEFAULT_PHRASES = [
      { source: 'මම බත් කනවා', zorin: 'Unio bonnokath kalea', auto: false },
      { source: 'අපි ගෙදර යමු', zorin: 'Uniyo gonnokedara yaleaza', auto: false }
    ];
    let dictFilterMode = 'all';
    let wordEntries = loadJson(WORDS_STORAGE, DEFAULT_WORDS);
    let phraseEntries = loadJson(PHRASES_STORAGE, DEFAULT_PHRASES);
    function loadJson(key, fallback) {
      try { const raw = localStorage.getItem(key); if (raw) { const p = JSON.parse(raw); if (Array.isArray(p)) return p; } } catch (e) {}
      return fallback.slice();
    }
    function saveAllDicts() {
      try {
        localStorage.setItem(WORDS_STORAGE, JSON.stringify(wordEntries));
        localStorage.setItem(PHRASES_STORAGE, JSON.stringify(phraseEntries));
      } catch (e) {}
    }
    function isSentenceOrPhrase(text) {
      const clean = (text || '').trim();
      if (!clean) return false;
      return /\s+/.test(clean) || /[.?!,;:]$/.test(clean) || clean.length > 14;
    }
    function recordAutoTranslation(sourceText, zorinText, tokens) {
      const src = (sourceText || '').trim();
      const zOut = (zorinText || '').trim();
      if (!src || !zOut) return { addedWords: 0, addedPhrase: false };
      let addedWords = 0;
      let addedPhrase = false;
      const srcTokens = src.split(/\s+/).filter(Boolean);
      const zTokens = zOut.split(/\s+/).filter(Boolean);
      if (Array.isArray(tokens) && tokens.length) {
        tokens.forEach(tk => {
          const zWord = (tk.zorin || '').trim();
          const origWord = (tk.orig || '').trim();
          const pos = (tk.rule || 'word').trim();
          if (!zWord || zWord.includes(' ')) return;
          const exists = wordEntries.some(w => w.word.toLowerCase() === zWord.toLowerCase() || (origWord && w.si === origWord));
          if (!exists) {
            wordEntries.unshift({ word: zWord, pos: pos, si: origWord || zWord, en: origWord || zWord, auto: true });
            addedWords++;
          }
        });
      } else if (srcTokens.length === zTokens.length) {
        for (let i = 0; i < zTokens.length; i++) {
          const zw = zTokens[i];
          const sw = srcTokens[i];
          const exists = wordEntries.some(w => w.word.toLowerCase() === zw.toLowerCase());
          if (!exists) {
            wordEntries.unshift({ word: zw, pos: 'auto-word', si: sw, en: sw, auto: true });
            addedWords++;
          }
        }
      } else {
        zTokens.forEach((zw, idx) => {
          const exists = wordEntries.some(w => w.word.toLowerCase() === zw.toLowerCase());
          if (!exists) {
            wordEntries.unshift({ word: zw, pos: 'auto-word', si: srcTokens[idx] || zw, en: srcTokens[idx] || zw, auto: true });
            addedWords++;
          }
        });
      }
      if (isSentenceOrPhrase(src) || zTokens.length > 1) {
        const pExists = phraseEntries.some(p => p.source.toLowerCase() === src.toLowerCase() && p.zorin.toLowerCase() === zOut.toLowerCase());
        if (!pExists) {
          phraseEntries.unshift({ source: src, zorin: zOut, auto: true });
          addedPhrase = true;
        }
      } else {
        const singleExists = wordEntries.some(w => w.word.toLowerCase() === zOut.toLowerCase());
        if (!singleExists) {
          wordEntries.unshift({ word: zOut, pos: 'word', si: src, en: src, auto: true });
          addedWords++;
        }
      }
      saveAllDicts();
      renderAllDictViews();
      return { addedWords, addedPhrase };
    }
    function switchTab(t) {
      document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
      document.querySelectorAll('nav.bottom-nav button').forEach(b => b.classList.remove('active'));
      document.getElementById('tab-' + t).classList.add('active');
      document.getElementById('nav-' + t).classList.add('active');
      if (t === 'dict') renderAllDictViews();
    }
    function setExample(txt) { document.getElementById('aiInput').value = txt; }
    function updateStatusBadge() {
      const k = (localStorage.getItem(KEY_STORAGE) || '').trim();
      document.getElementById('apiStatus').textContent = k ? 'Gemini Ready' : 'Set API Key';
    }
    function saveApiSettings() {
      const k = (document.getElementById('apiKeyInput').value || '').trim();
      const m = document.getElementById('modelSelect').value;
      localStorage.setItem(KEY_STORAGE, k);
      localStorage.setItem(MODEL_STORAGE, m);
      updateStatusBadge();
      alert('API settings saved on this device.');
    }
    function clearApiSettings() {
      localStorage.removeItem(KEY_STORAGE);
      document.getElementById('apiKeyInput').value = '';
      updateStatusBadge();
    }
    function applySwap(word, cat) {
      const clean = (word || '').trim(); if (!clean) return '';
      const rule = SWAP_MAP[cat] || SWAP_MAP.noun;
      const pRest = rule.prefix.slice(1);
      const wFirst = clean.charAt(0).toLowerCase();
      const wRest = clean.slice(1);
      return `${wFirst}${pRest}${rule.swapChar}${wRest}`;
    }
    function doSwap() {
      document.getElementById('swapOut').textContent = applySwap(document.getElementById('swapBase').value, document.getElementById('swapCat').value);
    }
    function numberToZorin(n) {
      const num = Math.floor(Number(n));
      if (!Number.isFinite(num) || num < 0) return 'Invalid';
      if (num === 0) return 'Rei';
      const ones = ['', 'Ario', 'Brio', 'Crio', 'Drio', 'Erio', 'Frio', 'Grio', 'Hrio', 'Irio'];
      const tens = ['', 'Ako', 'Bako', 'Tako', 'Dako', 'Eako', 'Fako', 'Gako', 'Hako', 'Iako'];
      const huns = ['', 'Apin', 'Bapin', 'Tapin', 'Dapin', 'Eapin', 'Fapin', 'Gapin', 'Hapin', 'Iapin'];
      const thou = ['', 'Amba', 'Bmba', 'Cmba', 'Dmba', 'Emba', 'Fmba', 'Gmba', 'Hmba', 'Imba'];
      const lakh = ['', 'Amo', 'Bmo', 'Cmo', 'Dmo', 'Emo', 'Fmo', 'Gmo', 'Hmo', 'Imo'];
      const parts = []; let rem = num;
      if (rem >= 100000) { const l = Math.floor(rem / 100000); parts.push(l < 10 ? lakh[l] : numberToZorin(l) + ' Amo'); rem %= 100000; }
      if (rem >= 1000) { const t = Math.floor(rem / 1000); parts.push(t < 10 ? thou[t] : numberToZorin(t) + ' Amba'); rem %= 1000; }
      if (rem >= 100) { parts.push(huns[Math.floor(rem / 100)]); rem %= 100; }
      if (rem >= 10) { parts.push(tens[Math.floor(rem / 10)]); rem %= 10; }
      if (rem > 0) parts.push(ones[rem]);
      return parts.join(' ');
    }
    function doNumber() { document.getElementById('numOut').textContent = numberToZorin(document.getElementById('numVal').value); }
    function runRuleFallback() {
      const raw = (document.getElementById('aiInput').value || '').trim();
      if (!raw) return;
      const toks = raw.split(/\s+/).filter(Boolean);
      const cards = [];
      const out = toks.map(t => {
        const low = t.toLowerCase();
        if (PRONOUNS[t] || PRONOUNS[low]) {
          const z = PRONOUNS[t] || PRONOUNS[low];
          cards.push({ orig: t, zorin: z, rule: 'Pronoun' });
          return z;
        }
        if (/^\d+$/.test(t)) {
          const z = numberToZorin(Number(t));
          cards.push({ orig: t, zorin: z, rule: 'Number' });
          return z;
        }
        const found = wordEntries.find(w => w.si === t || w.en.toLowerCase() === low || w.word.toLowerCase() === low);
        if (found) {
          cards.push({ orig: t, zorin: found.word, rule: found.pos });
          return found.word;
        }
        const sw = applySwap(t, 'noun');
        cards.push({ orig: t, zorin: sw, rule: 'konno swap' });
        return sw;
      });
      const finalTranslation = out.join(' ');
      document.getElementById('aiOutput').textContent = finalTranslation;
      renderTokens(cards);
      const res = recordAutoTranslation(raw, finalTranslation, cards);
      document.getElementById('autoSaveLog').textContent = `Auto-saved: +${res.addedWords} වචන, ${res.addedPhrase ? '+1 වාක්‍යය' : 'වාක්‍යය දැනටමත් ඇත / තනි වචනයකි'}`;
    }
    function renderTokens(cards) {
      const el = document.getElementById('tokenBreakdown');
      el.innerHTML = (cards || []).map(c => `<div class="tok-card"><div class="tok-zorin">${c.zorin || ''}</div><div class="tok-meta">${c.orig || ''} • ${c.rule || ''}</div></div>`).join('');
    }
    async function runGeminiTranslate() {
      const text = (document.getElementById('aiInput').value || '').trim();
      if (!text) return;
      const apiKey = (localStorage.getItem(KEY_STORAGE) || '').trim();
      const model = localStorage.getItem(MODEL_STORAGE) || 'gemini-2.5-flash';
      if (!apiKey) {
        runRuleFallback();
        return;
      }
      const btn = document.getElementById('aiBtn');
      btn.disabled = true; btn.textContent = 'Analyzing...';
      const prompt = `Translate this into Channa Zorin spoken language using SOV word order, pronouns (Unio/Uniyo/Simio/Simiyo/Silio/Sigio/Sigiyo), proper name endings (-n/-k/-m/-dea/-l), prefix+first-letter swap (konno/pipo/sea/line), time/place words (ditan/yitaye/hiteta/mipetha/eipetha/ipikman), alphabetical numbers (-rio/-ko/-pin/-mba/-mo), and verb markers (+lea/-leata/-leara/-leaza/+leva/-leazi/-leazu/cana/needa/da/ma). Return strict JSON: {"translation":"...","tokens":[{"orig":"...","zorin":"...","rule":"..."}]}. Input: ${text}`;
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json' } })
        });
        const data = await res.json();
        const rawTxt = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const parsed = JSON.parse(rawTxt);
        const finalTranslation = parsed.translation || '';
        document.getElementById('aiOutput').textContent = finalTranslation;
        const toks = parsed.tokens || [];
        renderTokens(toks);
        const saved = recordAutoTranslation(text, finalTranslation, toks);
        document.getElementById('autoSaveLog').textContent = `Gemini Auto-saved: +${saved.addedWords} වචන, ${saved.addedPhrase ? '+1 වාක්‍යය' : 'වාක්‍යය save වුණා / තනි වචනයකි'}`;
      } catch (err) {
        runRuleFallback();
      } finally {
        btn.disabled = false; btn.textContent = 'Translate & Auto-Save';
      }
    }
    async function generateAiWords() {
      const topic = (document.getElementById('aiTopic').value || '').trim();
      if (!topic) return;
      const apiKey = (localStorage.getItem(KEY_STORAGE) || '').trim();
      const model = localStorage.getItem(MODEL_STORAGE) || 'gemini-2.5-flash';
      if (!apiKey) { alert('පළමුව API Key tab එකෙන් Gemini API Key එක save කරන්න.'); return; }
      const prompt = `Generate 10 Channa Zorin dictionary words for topic "${topic}" following prefix+first-letter swap (konno/pipo/sea/line) or verb +lea. Return strict JSON array: [{"word":"...","pos":"noun|adj|question|conj|verb","si":"...","en":"..."}]`;
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json' } })
        });
        const data = await res.json();
        const arr = JSON.parse(data?.candidates?.[0]?.content?.parts?.[0]?.text || '[]');
        if (Array.isArray(arr) && arr.length) {
          arr.forEach(item => {
            if (item && item.word && !wordEntries.some(w => w.word.toLowerCase() === item.word.toLowerCase())) {
              wordEntries.unshift({ word: item.word, pos: item.pos || 'ai', si: item.si || '', en: item.en || '', auto: true });
            }
          });
          saveAllDicts();
          renderAllDictViews();
        }
      } catch (e) { alert('Error generating words.'); }
    }
    function setDictFilterMode(mode) {
      dictFilterMode = mode;
      ['all', 'words', 'phrases'].forEach(m => {
        const btn = document.getElementById('filter-' + m);
        if (btn) btn.className = (m === mode) ? 'small' : 'secondary small';
      });
      renderAllDictViews();
    }
    function clearAutoHistory() {
      wordEntries = wordEntries.filter(w => w.auto === false);
      phraseEntries = phraseEntries.filter(p => p.auto === false);
      saveAllDicts();
      renderAllDictViews();
    }
    function renderAllDictViews() {
      const q = (document.getElementById('dictFilter').value || '').trim().toLowerCase();
      const filteredWords = wordEntries.filter(w =>
        (w.word || '').toLowerCase().includes(q) ||
        (w.si || '').toLowerCase().includes(q) ||
        (w.en || '').toLowerCase().includes(q)
      );
      const filteredPhrases = phraseEntries.filter(p =>
        (p.source || '').toLowerCase().includes(q) ||
        (p.zorin || '').toLowerCase().includes(q)
      );
      document.getElementById('wordCountBadge').textContent = filteredWords.length;
      document.getElementById('phraseCountBadge').textContent = filteredPhrases.length;
      document.getElementById('wordsSectionCard').style.display = (dictFilterMode === 'phrases') ? 'none' : 'block';
      document.getElementById('phrasesSectionCard').style.display = (dictFilterMode === 'words') ? 'none' : 'block';
      document.getElementById('wordsContainer').innerHTML = filteredWords.map(item =>
        `<div class="dict-item"><div><div class="zorin-word">${item.word} ${item.auto ? '<span style="font-size:0.68rem;color:#86efac;">(AUTO)</span>' : ''}</div><div class="meaning">${item.si || ''} - ${item.en || ''}</div></div><span class="pos-badge">${item.pos || 'word'}</span></div>`
      ).join('') || '<p style="color:var(--muted);font-size:0.85rem;">No words found.</p>';
      document.getElementById('phrasesContainer').innerHTML = filteredPhrases.map(item =>
        `<div class="dict-item"><div><div class="zorin-phrase">${item.zorin} ${item.auto ? '<span style="font-size:0.68rem;color:#86efac;">(AUTO)</span>' : ''}</div><div class="meaning">${item.source}</div></div><span class="phrase-badge">Phrase</span></div>`
      ).join('') || '<p style="color:var(--muted);font-size:0.85rem;">No saved phrases yet.</p>';
    }
    document.getElementById('apiKeyInput').value = localStorage.getItem(KEY_STORAGE) || '';
    const savedModel = localStorage.getItem(MODEL_STORAGE);
    if (savedModel) document.getElementById('modelSelect').value = savedModel;
    updateStatusBadge();
    renderAllDictViews();
    evaluateAuthGate(true);
  </script>
</body>
</html>`;
fs.writeFileSync(path.join(distDir, 'index.html'), htmlContent, 'utf8');
console.log('Built dist/index.html with Email+Password setup, 6-digit PIN create/confirm, strict PIN gate, and Forgot PIN recovery.');
