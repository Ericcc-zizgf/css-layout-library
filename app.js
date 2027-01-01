// 六個階段，由淺到深
const STAGES = ['方塊與留白', '排成一排', '排成格子', '手機與電腦', '重疊與固定', '完整區塊'];

// 速查：想做什麼、寫哪一行、看哪個版面
const LINES = [
  ['內容放在畫面中間', 'margin: 0 auto;', 'page'],
  ['東西之間留空', 'gap: 16px;', 'space'],
  ['照片裁切不變形', 'object-fit: cover;', 'photo'],
  ['排成一排', 'display: flex;', 'row'],
  ['推到左右兩端', 'justify-content: space-between;', 'nav'],
  ['上下置中', 'align-items: center;', 'align'],
  ['放不下就換行', 'flex-wrap: wrap;', 'tags'],
  ['拿走剩下的寬度', 'flex: 1;', 'media'],
  ['一排三個', 'grid-template-columns: repeat(3, 1fr);', 'three'],
  ['占兩格', 'grid-column: span 2;', 'mosaic'],
  ['占滿一整排', 'grid-column: 1 / -1;', 'form'],
  ['手機才套用', '@media (max-width: 700px) { }', 'columns'],
  ['疊在照片上', 'position: absolute;', 'overlay'],
  ['捲動時停住', 'position: sticky;', 'sticky'],
];

// 每個版面都會先用到的基本樣式
const BASE = `:root { color-scheme: dark; }
* { box-sizing: border-box; }
body { margin: 0; background: black; color: white; font: 16px/1.6 "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif; }
h1, h2, h3, p { margin: 0; }
h3 { font-size: 17px; }
img { display: block; }
a { color: inherit; text-decoration: none; }
button, input, textarea { font: inherit; color: inherit; }
button { min-height: 44px; padding: 8px 16px; border: 1px solid #666666; border-radius: 10px; background: none; }`;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const safe = (text) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// ---------- 學會了哪些（只存在這個瀏覽器） ----------
let learned = [];
try { learned = JSON.parse(localStorage.getItem('css-db-learned')) || []; } catch {}
function saveLearned() {
  try { localStorage.setItem('css-db-learned', JSON.stringify(learned)); } catch {}
}

let layout = null;   // 現在看的版面，null 是總覽

// ---------- 左邊選單 ----------
const CHECK = '<svg class="check" viewBox="0 0 14 14" role="img" aria-label="學會了"><path d="M2 7.5 5.5 11 12 3.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

const opened = new Set([1]);   // 左邊選單哪幾個階段是展開的
function drawNav() {
  if (layout) opened.add(layout.stage);
  $('#nav').innerHTML = `<a href="#" ${layout ? '' : 'aria-current="page"'}>總覽</a>` + STAGES.map((name, i) => {
    const items = LAYOUTS.filter((f) => f.stage === i + 1);
    return `<details data-stage="${i + 1}" ${opened.has(i + 1) ? 'open' : ''}><summary>${i + 1}　${name}<span>${items.length}</span></summary>${items.map((f) =>
      `<a href="#${f.id}" ${f === layout ? 'aria-current="page"' : ''}>${f.title}${learned.includes(f.id) ? CHECK : ''}</a>`).join('')}</details>`;
  }).join('');
  $$('#nav details').forEach((d) => d.addEventListener('toggle', () => {
    opened[d.open ? 'add' : 'delete'](Number(d.dataset.stage));
  }));
  $('#nav [aria-current]').scrollIntoView({ block: 'nearest' });
}

function openMenu(open) {
  document.body.classList.toggle('nav-open', open);
  $('#menu-open').setAttribute('aria-expanded', open);
}
$('#menu-open').addEventListener('click', () => openMenu(true));
$('#shade').addEventListener('click', () => openMenu(false));
$('#nav').addEventListener('click', (event) => { if (event.target.closest('a')) openMenu(false); });
addEventListener('keydown', (event) => { if (event.key === 'Escape') openMenu(false); });

// ---------- 總覽 ----------
// 把 thumb 的數字畫成小圖，五個數字是一個方塊
function thumb(f) {
  const n = f.thumb.split(' ').map(Number);
  let boxes = '';
  for (let i = 0; i < n.length; i += 5) {
    boxes += `<rect class="t${n[i + 4]}" x="${n[i]}" y="${n[i + 1]}" width="${n[i + 2]}" height="${n[i + 3]}" rx="1.5"/>`;
  }
  return `<svg class="thumb" viewBox="0 0 96 64" aria-hidden="true">${boxes}</svg>`;
}
const card = (f) => `<li><a href="#${f.id}">${thumb(f)}<span>${f.title}${learned.includes(f.id) ? CHECK : ''}</span></a></li>`;

function drawHome() {
  const words = $('#word').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const found = LAYOUTS.filter((f) => {
    const all = [f.title, f.need, f.who, f.how, f.phone, f.use, STAGES[f.stage - 1], f.css].join(' ').toLowerCase();
    return words.every((word) => all.includes(word));
  });

  $('#boards').hidden = $('#lookup').hidden = words.length > 0;
  $('#count').textContent = !words.length ? '全部版面' : found.length ? `${words.join(' ')}：${found.length} 個版面` : `${words.join(' ')}：沒有符合的版面`;
  $('#list').innerHTML = STAGES.map((name, i) => {
    const items = found.filter((f) => f.stage === i + 1);
    return items.length ? `<h3>${i + 1}　${name}</h3><ul class="thumbs">${items.map(card).join('')}</ul>` : '';
  }).join('');

  const first = LAYOUTS.filter((f) => f.first);
  $('#first-count').textContent = first.length;
  $('#first').innerHTML = first.map(card).join('');

  $('#learned-count').textContent = LAYOUTS.filter((f) => learned.includes(f.id)).length;
  $('#all-count').textContent = LAYOUTS.length;
  $('#progress').innerHTML = STAGES.map((name, i) => {
    const items = LAYOUTS.filter((f) => f.stage === i + 1);
    const done = items.filter((f) => learned.includes(f.id)).length;
    return `<p>${i + 1}　${name}<i aria-hidden="true"><b style="width:${done / items.length * 100}%"></b></i><span>${done} / ${items.length}</span></p>`;
  }).join('');
}
$('#word').addEventListener('input', drawHome);
$('#lines').innerHTML = LINES.map(([want, line, id]) => `<li><a href="#${id}"><span>${want}</span><code>${line}</code></a></li>`).join('');

// ---------- 組成一個完整的網頁 ----------
// extra 只有預覽時才放
function wholePage(page, extra = '') {
  return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${layout.title}</title>
<style>
/* 每頁都有的基本樣式 */
${BASE}
</style>
<style id="look">
/* 外觀：顏色、圓角、字的大小 */
${page.look}
</style>
<style id="css">
/* 排版 */
${page.css}
</style>
</head>
<body>

${page.html}
${extra}
</body>
</html>
`;
}

// 只在預覽裡執行：換樣式、畫外框、量每個方塊的位置
function helper() {
  const mark = document.createElement('style');
  document.head.append(mark);
  const all = () => [...document.body.querySelectorAll('*:not(script)')];
  let boxes = false;
  let wrong = null;

  function paint() {
    const phone = innerWidth <= 700;
    mark.textContent = boxes ? '* { outline: 1px dashed #8a8a8a; outline-offset: -1px; } [data-frame] { outline: 2px solid #8ecbff; }' : '';
    if (wrong) mark.textContent += '[data-wrong] { outline: 3px solid #ff6b6b !important; outline-offset: -3px; }';
    all().forEach((el, i) => {
      el.toggleAttribute('data-frame', /flex|grid/.test(getComputedStyle(el).display));
      el.toggleAttribute('data-wrong', !!wrong && wrong[phone ? 'phone' : 'desktop'].includes(i));
    });
  }
  function measure() {
    scrollTo(0, 0);
    return all().map((el) => {
      const r = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      const stay = /sticky|fixed/.test(s.position);
      return {
        box: [r.x, r.y, r.width, r.height],
        extra: [stay ? s.position : '', s.position === 'sticky' ? s.top : '', el.tagName === 'IMG' ? s.objectFit + s.objectPosition : '', /auto|scroll/.test(s.overflowX)].join(),
      };
    });
  }
  addEventListener('message', (event) => {
    if (event.source !== parent) return;
    const m = event.data;
    if ('css' in m) document.querySelector('#css').textContent = m.css;
    if ('look' in m) document.querySelector('#look').textContent = m.look;
    if ('boxes' in m) boxes = m.boxes;
    if ('wrong' in m) wrong = m.wrong;
    paint();
  });
  addEventListener('resize', paint);
  addEventListener('click', (e) => { if (e.target.closest('a')) e.preventDefault(); });
  addEventListener('load', () => document.fonts.ready.then(() => parent.postMessage({ rects: measure() }, '*')));
}
const HELPER = `<script>(${helper})()<\/script>\n`;

// ---------- 檢查 CSS 有沒有打錯 ----------
function findMistake(css) {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '));   // 註解換成空白，行數不變
  const line = (at) => text.slice(0, at).split('\n').length;
  const full = text.search(/[：；｛｝（），]/);
  if (full >= 0) return `第 ${line(full)} 行的「${text[full]}」是中文符號，要換成英文的`;
  if (text.includes('/*')) return `第 ${line(text.indexOf('/*'))} 行的註解少了 */`;

  let open = [];
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '{') open.push(i);
    if (text[i] === '}' && open.pop() === undefined) return `第 ${line(i)} 行多了一個 }`;
  }
  if (open.length) return `第 ${line(open.pop())} 行的 { 沒有對應的 }`;

  for (const block of text.matchAll(/\{([^{}]*)\}/g)) {
    let at = block.index + 1;
    for (const part of block[1].split(';')) {
      const start = at + part.length - part.trimStart().length;
      at += part.length + 1;
      if (!part.trim()) continue;
      const m = part.trim().match(/^([\w-]+)\s*:\s*([\s\S]*)$/);
      if (m && /\n\s*[\w-]+\s*:/.test(m[2])) return `第 ${line(start)} 行最後少了 ;`;
      if (!m) return `第 ${line(start)} 行看不懂：${part.trim().split('\n')[0]}`;
      const value = m[2].replace(/!important/, '').trim();
      if (!m[1].startsWith('--') && !CSS.supports(m[1], value)) return `第 ${line(start)} 行看不懂：${part.trim().split('\n')[0]}`;
    }
  }
  return '';
}

// ---------- 版面頁 ----------
let code = {};            // 現在的程式碼（可能被改過）
let tab = 'css';          // 現在看哪一種程式碼
let practice = false;     // 是不是在練習
let width = 1000;         // 預覽的寬度
let boxes = false;        // 要不要畫外框
const drafts = {};        // 練習寫到一半的程式碼

const TABS = { css: '排版', look: '外觀', html: 'HTML', base: '基本' };
const SIZES = [['手機', 375], ['平板', 768], ['電腦', 1000]];

// 替程式碼上色：註解、@ 和屬性
function paint(text, kind) {
  if (kind === 'html') return safe(text).replace(/(&lt;\/?)([\w-]+)/g, '$1<b>$2</b>');
  let out = '';
  let last = 0;
  for (const m of text.matchAll(/(\/\*[\s\S]*?\*\/)|("[^"\n]*")|(@[\w-]+|[\w-]+(?=\s*:[^{}]*[;}]))/g)) {
    const tag = m[1] ? 'i' : m[2] ? 'u' : 'b';
    out += safe(text.slice(last, m.index)) + `<${tag}>${safe(m[0])}</${tag}>`;
    last = m.index + m[0].length;
  }
  return out + safe(text.slice(last));
}

// 練習用：留下選擇器，把裡面清空
const blank = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^( *)([^{}\n]+)\{[^{}]*\}/gm, '$1$2{\n$1  \n$1}').replace(/\n{3,}/g, '\n\n').trim();

const mine = () => $('#mine iframe');
const send = (message) => $$('.screen iframe').forEach((f) => f.contentWindow?.postMessage(message, '*'));

function makeFrame(page, title) {
  const frame = document.createElement('iframe');
  frame.title = title;
  frame.srcdoc = wholePage(page, HELPER);
  frame.addEventListener('load', () => frame.contentWindow.postMessage({ boxes }, '*'));
  return frame;
}

function rebuild() {
  $('#mine').replaceChildren(makeFrame(code, '預覽'));
  if (practice) $('#goal').replaceChildren(makeFrame(layout, '目標'));
  fit();
}

// 把預覽縮小到放得下
function fit() {
  if (!layout) return;
  $$('.screen').forEach((screen) => {
    const frame = screen.querySelector('iframe');
    if (!frame || !screen.clientWidth) return;
    const scale = Math.min(1, screen.clientWidth / width);
    frame.style.width = width + 'px';
    frame.style.height = screen.clientHeight / scale + 'px';
    frame.style.transform = `scale(${scale})`;
    frame.style.left = (screen.clientWidth - width * scale) / 2 + 'px';
  });
  $('#width').value = width;
  $('#width-text').textContent = width + 'px';
  $$('#sizes button').forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.size) === width));
}
addEventListener('resize', fit);

function drawCode() {
  const text = tab === 'base' ? BASE : code[tab];
  $('.langs').innerHTML = Object.entries(TABS).map(([k, name]) => `<button data-tab="${k}" aria-pressed="${k === tab}">${name}</button>`).join('');
  $('#editor').value = text;
  $('#editor').readOnly = tab === 'base' || (practice && tab !== 'css');
  $('#editor').setAttribute('aria-label', TABS[tab] + '程式碼');
  $('#paint').innerHTML = paint(text, tab) + '\n';
  $('#mark').hidden = true;
}

function showMistake() {
  const text = findMistake(code.css) || (findMistake(code.look) && '外觀' + findMistake(code.look));
  $('#error').textContent = text;
  $('#error').hidden = !text;
}

// ---------- 調調看 ----------
// 找到某個選擇器裡的某個屬性，回傳值在程式碼裡的位置
function findValue([selector, prop]) {
  const inMedia = selector.startsWith('@');
  const name = selector.replace('@', '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const from = inMedia ? code.css.indexOf('@media') : 0;
  if (from < 0) return null;
  const end = inMedia || !code.css.includes('@media') ? code.css.length : code.css.indexOf('@media');
  const m = code.css.slice(from, end).match(new RegExp(`((?:^|\\n)\\s*${name}\\s*\\{(?:[^}]*?[;/{\\s])??${prop}:\\s*)([^;}]+)`));
  return m && { at: from + m.index + m[1].length, value: m[2] };
}

function drawKnobs() {
  $('#knobs').innerHTML = layout.knobs.map((knob, i) => {
    const now = findValue(knob);
    return now ? `<div><p>${knob[0].startsWith('@') ? '手機 ' : ''}<code>${safe(knob[0].replace('@', ''))}</code> ${knob[1]}</p><div>${knob[2].map((v) => `<button data-knob="${i}" data-value="${safe(v)}" aria-pressed="${v === now.value}">${safe(v)}</button>`).join('')}</div></div>` : '';
  }).join('');
}

function turn(i, value) {
  const knob = layout.knobs[i];
  const now = findValue(knob);
  // 值後面的註解要對齊，所以多的空白一起調整
  let after = code.css.slice(now.at + now.value.length);
  const gap = after.match(/^; +(?=\/\*)/);
  if (gap) after = ';' + ' '.repeat(Math.max(2, gap[0].length - 1 + now.value.length - value.length)) + after.slice(gap[0].length);
  code.css = code.css.slice(0, now.at) + value + after;
  if (knob[0].startsWith('@') && width > 700) width = 375;   // 改手機的值，就切到手機看
  tab = 'css';
  drawCode();
  fit();
  send({ css: code.css });
  showMistake();
  drawKnobs();
  $(`[data-knob="${i}"][data-value="${CSS.escape(value)}"]`).focus({ preventScroll: true });
  // 標出程式碼裡被改的那一行
  const line = code.css.slice(0, now.at).split('\n').length - 1;
  $('#mark').style.setProperty('--line', line);
  $('#mark').hidden = false;
  const top = $('#mark').offsetTop;
  const box = $('.code');
  if (top < box.scrollTop || top > box.scrollTop + box.clientHeight - 40) box.scrollTop = top - box.clientHeight / 2;
}

// ---------- 練習：把我的和目標各量一次，比位置 ----------
function measure(page, size) {
  return new Promise((done) => {
    const frame = document.createElement('iframe');
    frame.className = 'ruler';
    frame.style.width = size + 'px';
    frame.srcdoc = wholePage(page, HELPER);
    const listen = (event) => {
      if (event.source !== frame.contentWindow || !event.data.rects) return;
      removeEventListener('message', listen);
      frame.remove();
      done(event.data.rects);
    };
    addEventListener('message', listen);
    document.body.append(frame);
  });
}

async function check() {
  const now = layout;
  const my = { ...code };
  const [d1, d2, p1, p2] = await Promise.all([measure(now, 1000), measure(my, 1000), measure(now, 375), measure(my, 375)]);
  if (layout !== now || !practice || my.css !== code.css) return;
  const near = (x, y) => Math.abs(x - y) < 3;
  // 左右：左邊位置和寬度。上下：上面位置和高度
  const compare = (a, b) => {
    const rows = a.map((r, i) => {
      const same = r.extra === b[i].extra;
      const [x, y, w, h] = r.box;
      const [x2, y2, w2, h2] = b[i].box;
      return { side: near(x, x2) && near(w, w2), down: near(y, y2) && near(h, h2), same };
    });
    return {
      wrong: rows.flatMap((r, i) => r.side && r.down && r.same ? [] : [i]),
      side: rows.filter((r) => r.side).length,
      down: rows.filter((r) => r.down).length,
    };
  };
  const desktop = compare(d1, d2);
  const phone = compare(p1, p2);
  const wrong = { desktop: desktop.wrong, phone: phone.wrong };
  const total = d1.length;
  const say = (name, r) => !r.wrong.length ? `${name}：全對`
    : r.side === total && r.down === total ? `${name}：位置全對，還少了 position、object-fit 或 overflow`
    : `${name}：左右對了 ${r.side} / ${total}，上下對了 ${r.down} / ${total}`;
  send({ wrong: null });
  mine().contentWindow.postMessage({ wrong }, '*');
  $('#result').hidden = false;
  $('#result').innerHTML = !wrong.desktop.length && !wrong.phone.length
    ? '排對了，電腦和手機都一樣'
    : `${say('電腦', desktop)}<br>${say('手機', phone)}`;
}

function setPractice(on) {
  if (practice) drafts[layout.id] = code.css;
  practice = on;
  code = { html: layout.html, look: layout.look, css: on ? drafts[layout.id] ?? blank(layout.css) : layout.css };
  tab = 'css';
  $('#detail').classList.toggle('practice', on);
  $('#goal-box').hidden = $('#check').hidden = !on;
  $('#tune').hidden = on;
  $('#mine-name').hidden = !on;
  $('#result').hidden = true;
  $('#practice').textContent = on ? '看答案' : '自己排排看';
  drawCode();
  rebuild();
  drawKnobs();
  showMistake();
}

async function copy(button, text) {
  const before = button.dataset.text ??= button.textContent;
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = '已複製';
  } catch {
    button.textContent = '無法複製';
  }
  setTimeout(() => { button.textContent = before; }, 1600);
}

function drawDetail() {
  const at = LAYOUTS.indexOf(layout);
  const before = LAYOUTS[at - 1];
  const after = LAYOUTS[at + 1];
  practice = false;
  width = innerWidth <= 860 ? 375 : layout.width || 1000;

  $('#detail').innerHTML = `
    <div class="title">
      <h3>${layout.stage}　${STAGES[layout.stage - 1]}</h3>
      <div class="line"><h1>${layout.title}</h1><button id="learned" aria-pressed="${learned.includes(layout.id)}">我學會了</button></div>
      <p>${layout.need}</p>
    </div>
    <div class="three">
      <div class="panel"><h3>寫在誰身上</h3><p>${safe(layout.who)}</p></div>
      <div class="panel"><h3>怎麼排</h3><p>${safe(layout.how)}</p></div>
      <div class="panel"><h3>手機怎麼變</h3><p>${safe(layout.phone)}</p></div>
    </div>
    <div class="work">
      <section class="panel try">
        <div class="bar">
          <div class="group" id="sizes">${SIZES.map(([name, size]) => `<button data-size="${size}">${name}</button>`).join('')}</div>
          <label class="drag"><span class="sr">預覽寬度</span><input id="width" type="range" min="320" max="1000"><output id="width-text"></output></label>
          <button id="boxes" aria-pressed="${boxes}">看外框</button>
        </div>
        <div id="goal-box" hidden><h3>目標</h3><div class="screen" id="goal"></div></div>
        <h3 id="mine-name" hidden>我的</h3>
        <div class="screen" id="mine"></div>
        <div id="tune"><h2>調調看</h2><div id="knobs"></div></div>
      </section>
      <section class="panel">
        <div class="bar"><div class="group langs"></div><button id="check" class="main" hidden>對答案</button><button id="practice">自己排排看</button></div>
        <p id="result" role="status" hidden></p>
        <div class="code"><div><pre id="paint" aria-hidden="true"></pre><textarea id="editor" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off"></textarea><span id="mark" hidden></span></div></div>
        <p id="error" role="status" hidden></p>
        <div class="bar"><button id="reset">還原</button><button id="copy" class="copy">複製</button><button id="copy-page" class="copy">複製整個網頁</button><button id="download" class="copy">下載成 HTML 檔</button></div>
      </section>
    </div>
    <div class="help">
      <section class="panel"><h2>要改哪裡</h2><ul>${layout.edit.map((t) => `<li>${safe(t)}</li>`).join('')}</ul><h3>常用在</h3><p>${layout.use}</p></section>
      <section class="panel"><h2>常見錯誤</h2><dl>${layout.errors.map(([a, b]) => `<dt>${safe(a)}</dt><dd>${safe(b)}</dd>`).join('')}</dl></section>
    </div>
    <div class="next">
      ${before ? `<a href="#${before.id}">上一個：${before.title}</a>` : '<span></span>'}
      ${after ? `<a href="#${after.id}">下一個：${after.title}</a>` : '<span></span>'}
    </div>`;

  setPractice(false);

  $('.langs').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    tab = button.dataset.tab;
    drawCode();
    $(`[data-tab=${tab}]`).focus();
  });
  let wait;
  $('#editor').addEventListener('input', () => {
    code[tab] = $('#editor').value;
    $('#paint').innerHTML = paint(code[tab], tab) + '\n';
    $('#mark').hidden = $('#result').hidden = true;
    if (tab === 'html') {          // 改 HTML 要整個重畫，等打完再畫
      clearTimeout(wait);
      const now = layout;
      wait = setTimeout(() => { if (layout === now) rebuild(); }, 500);
    } else {
      send({ wrong: null });
      mine().contentWindow.postMessage({ [tab]: code[tab] }, '*');
      drawKnobs();
    }
    clearTimeout(showMistake.wait);
    showMistake.wait = setTimeout(() => { if (layout) showMistake(); }, 900);   // 打字打到一半先不要提醒
  });
  $('#editor').addEventListener('keydown', (event) => {
    // 按 Enter 時，下一行自動縮排
    if (event.key !== 'Enter' || event.isComposing || $('#editor').readOnly) return;
    event.preventDefault();
    const text = $('#editor').value.slice(0, $('#editor').selectionStart);
    const indent = text.split('\n').pop().match(/^ */)[0] + (text.trimEnd().endsWith('{') ? '  ' : '');
    $('#editor').setRangeText('\n' + indent, $('#editor').selectionStart, $('#editor').selectionEnd, 'end');
    $('#editor').dispatchEvent(new Event('input'));
  });
  $('#sizes').addEventListener('click', (event) => {
    if (!event.target.dataset.size) return;
    width = Number(event.target.dataset.size);
    fit();
  });
  $('#width').addEventListener('input', () => { width = Number($('#width').value); fit(); });
  $('#boxes').addEventListener('click', () => {
    boxes = !boxes;
    $('#boxes').setAttribute('aria-pressed', boxes);
    send({ boxes });
  });
  $('#knobs').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button) turn(Number(button.dataset.knob), button.dataset.value);
  });
  $('#practice').addEventListener('click', () => setPractice(!practice));
  $('#check').addEventListener('click', check);
  $('#reset').addEventListener('click', () => {
    if (tab === 'base') return;
    code[tab] = practice && tab === 'css' ? blank(layout.css) : layout[tab];
    $('#result').hidden = true;
    drawCode();
    rebuild();
    drawKnobs();
    showMistake();
  });
  $('#copy').addEventListener('click', (event) => copy(event.target, tab === 'base' ? BASE : code[tab]));
  $('#copy-page').addEventListener('click', (event) => copy(event.target, wholePage(code)));
  $('#download').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([wholePage(code)], { type: 'text/html' }));
    a.download = layout.id + '.html';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  $('#learned').addEventListener('click', () => {
    const on = !learned.includes(layout.id);
    learned = on ? [...learned, layout.id] : learned.filter((id) => id !== layout.id);
    $('#learned').setAttribute('aria-pressed', on);
    saveLearned();
    drawNav();
  });
}

// ---------- 換頁：網址 # 後面是版面的 id ----------
let homeY = 0;
function route() {
  const next = LAYOUTS.find((f) => f.id === location.hash.slice(1)) || null;
  if (practice && layout) drafts[layout.id] = code.css;
  if (!layout && next) homeY = scrollY;
  layout = next;
  $('#home').hidden = !!layout;
  $('#detail').hidden = !layout;
  document.title = (layout ? layout.title + '｜' : '') + 'CSS 排版資料庫';
  drawNav();
  if (layout) { drawDetail(); scrollTo(0, 0); } else { $('#detail').innerHTML = ''; drawHome(); scrollTo(0, homeY); }
}
addEventListener('hashchange', route);
route();
