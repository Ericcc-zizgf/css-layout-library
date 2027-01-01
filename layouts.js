// 版面資料。要加新版面，複製一組 { } 貼在同一階段的最後面，改掉裡面的內容。
// html、css、look 用反引號 ` 包起來。css 只放排版，look 放顏色、圓角、字的大小。
// thumb：小圖，每個方塊是「左 上 寬 高 亮度」，畫布寬 96、高 64，亮度 1 暗、2 中、3 亮。
// knobs：調調看的按鈕，[選擇器, 屬性, [可以選的值]]。選擇器前面加 @ 代表改 @media 裡面的那一個。
const LAYOUTS = [
  // ---------- 1 方塊與留白 ----------
  {
    id: 'box',
    stage: 1,
    title: '內距、框線、外距',
    need: '文字不要貼著框線，方塊和方塊也不要黏在一起。',
    who: '每一張卡片 .card',
    how: '從裡到外是：內容、padding 內距、border 框線、margin 外距',
    phone: '不用改',
    use: '卡片、按鈕、公告',
    width: 480,
    thumb: '20 6 56 22 1 28 11 26 5 3 28 19 16 4 2 20 36 56 22 1 28 41 26 5 3 28 49 16 4 2',
    html: `<div class="card">
  <h3>粉玫瑰花束</h3>
  <p>NT$ 1,280</p>
</div>
<div class="card">
  <h3>海芋花束</h3>
  <p>NT$ 980</p>
</div>`,
    css: `.card {
  box-sizing: border-box;   /* 寬度要包含內距和框線 */
  width: 260px;
  padding: 24px;            /* 內距：框線到文字 */
  border: 2px solid white;  /* 框線 */
  margin: 20px;             /* 外距：跟別的東西 */
}`,
    look: `.card { background: #1c1c1c; }`,
    knobs: [
      ['.card', 'padding', ['0', '12px', '24px', '48px']],
      ['.card', 'margin', ['0', '20px', '40px', '20px auto']],
      ['.card', 'box-sizing', ['border-box', 'content-box']],
    ],
    edit: [
      'padding: 24px 是四邊一樣。12px 24px 是上下 12、左右 24',
      '只改一邊：padding-top、margin-left',
    ],
    errors: [
      ['設了寬度，方塊卻比較寬', '少了 box-sizing: border-box，內距和框線會另外加上去'],
      ['兩個方塊的外距沒有加在一起', '上下相鄰的 margin 只會取比較大的那個。想要好算，就改用 gap'],
    ],
  },
  {
    id: 'page',
    stage: 1,
    first: true,
    title: '內容放在畫面中間',
    need: '電腦螢幕很寬，文字不要拉得很長，左右留一樣的空白。',
    who: '包住全部內容的 .page',
    how: '限制最大寬度，左右外距設成 auto，兩邊就會平分空白',
    phone: '自動變窄，左右還有 20px 內距，不會貼邊',
    use: '每一個網頁的最外層',
    thumb: '24 6 48 8 3 24 20 48 4 2 24 28 48 4 2 24 36 40 4 2 24 46 48 12 1',
    html: `<div class="page">
  <h1>春天的花束課</h1>
  <p>從選花開始，學會配色、修剪和包裝。課程小班進行，不用有經驗，工具和花材都會準備好。</p>
  <p>完成的花束可以帶回家，也會教你怎麼換水，讓花開得更久。</p>
</div>`,
    css: `.page {
  max-width: 640px;   /* 最寬到這裡，畫面小就跟著縮 */
  margin: 0 auto;     /* 上下 0，左右平分 */
  padding: 0 20px;    /* 手機上不貼邊 */
}`,
    look: `h1 { margin: 48px 0 16px; font-size: 36px; line-height: 1.3; }
p { margin-bottom: 16px; }
.page { background: #1c1c1c; }`,
    knobs: [
      ['.page', 'max-width', ['400px', '640px', '900px', 'none']],
      ['.page', 'margin', ['0 auto', '0', '0 0 0 auto']],
      ['.page', 'padding', ['0', '0 20px', '0 60px']],
    ],
    edit: [
      '文字為主的頁面用 640px 左右，商品列表用 1100px 到 1200px',
    ],
    errors: [
      ['margin: 0 auto 沒有置中', '沒有設 max-width 或 width。方塊本來就是滿的，沒有空白可以平分'],
      ['手機上出現左右捲動', '用了 width: 640px，要改成 max-width'],
    ],
  },
  {
    id: 'space',
    stage: 1,
    title: '用留白分組',
    need: '同一組的文字靠近一點，不同組離遠一點，一眼看出誰跟誰有關。',
    who: '.page 管組和組，.group 管組裡面',
    how: '兩層都用 gap，外層大、內層小',
    phone: '不用改',
    use: '文章、說明、表單',
    width: 600,
    thumb: '14 5 40 6 3 14 14 68 3 2 14 19 60 3 2 14 36 40 6 3 14 45 68 3 2 14 50 60 3 2',
    html: `<div class="page">
  <div class="group">
    <h3>訂購時間</h3>
    <p>請在三天前訂購。</p>
    <p>節日請提早一週。</p>
  </div>
  <div class="group">
    <h3>取花方式</h3>
    <p>可以到店自取。</p>
    <p>也可以請人代領。</p>
  </div>
</div>`,
    css: `.page {
  display: grid;
  gap: 40px;      /* 組和組：大 */
  padding: 24px;
}

.group {
  display: grid;
  gap: 8px;       /* 組裡面：小 */
}`,
    look: `h3 { font-size: 20px; }
p { color: #bbbbbb; }`,
    knobs: [
      ['.page', 'gap', ['8px', '24px', '40px', '80px']],
      ['.group', 'gap', ['0', '8px', '16px', '40px']],
    ],
    edit: [
      '外層的 gap 至少是內層的兩倍，分組才明顯',
      '整個網頁固定用幾個數字，例如 8、16、24、40，看起來會整齊',
    ],
    errors: [
      ['gap 沒有作用', '外框要有 display: grid 或 display: flex'],
      ['間距比設定的還大', '標題和段落本來就有 margin。先寫 h1, h2, h3, p { margin: 0; }'],
    ],
  },
  {
    id: 'photo',
    stage: 1,
    first: true,
    title: '照片裁切不變形',
    need: '照片有大有小，都要變成一樣的比例，花不能被壓扁。',
    who: '照片 .photo',
    how: '先決定比例 aspect-ratio，再用 object-fit: cover 裁掉多的',
    phone: '照片跟著外框縮小，比例不變',
    use: '商品照、課程照、首圖',
    width: 480,
    thumb: '8 10 36 27 2 52 10 36 27 2 8 43 24 5 3 52 43 24 5 3 8 52 14 3 1 52 52 14 3 1',
    html: `<div class="card">
  <img class="photo" src="images/rose.svg" alt="玫瑰花束">
  <h3>粉玫瑰花束</h3>
</div>`,
    css: `.card {
  max-width: 360px;
  margin: 24px;
}

.photo {
  width: 100%;              /* 跟外框一樣寬 */
  aspect-ratio: 4 / 3;      /* 寬 / 高的比例 */
  object-fit: cover;        /* cover：填滿，多的裁掉 */
  object-position: center;  /* 裁切時留哪一邊 */
}`,
    look: `.photo { border-radius: 12px; background: #444444; }
h3 { margin-top: 12px; }`,
    knobs: [
      ['.photo', 'aspect-ratio', ['1 / 1', '4 / 3', '16 / 9', '3 / 4']],
      ['.photo', 'object-fit', ['cover', 'contain', 'fill']],
      ['.photo', 'object-position', ['top', 'center', 'bottom']],
    ],
    edit: [
      '商品照常用 1 / 1 或 3 / 4，橫的首圖常用 16 / 9',
      '花在照片上半部時，object-position 改成 top',
    ],
    errors: [
      ['照片被壓扁', '同時設了寬和高，卻沒有 object-fit: cover'],
      ['照片超出外框', '少了 width: 100%，照片會用原本的大小'],
    ],
  },

  // ---------- 2 排成一排 ----------
  {
    id: 'row',
    stage: 2,
    first: true,
    title: '三個東西排成一排',
    need: '東西本來是上下疊，想要變成左右排。',
    who: '包住三個按鈕的 .row',
    how: '在外框寫 display: flex，裡面的東西就會排成一排',
    phone: '還是一排，太多才需要換行',
    use: '按鈕、圖示、選單',
    width: 480,
    thumb: '8 24 24 16 3 36 24 24 16 3 64 24 24 16 3',
    html: `<div class="row">
  <div class="item">花束</div>
  <div class="item">盆花</div>
  <div class="item">花圈</div>
</div>`,
    css: `.row {
  display: flex;         /* 排成一排 */
  flex-direction: row;   /* 方向：row 左右、column 上下 */
  gap: 16px;             /* 東西之間的距離 */
  padding: 24px;
}`,
    look: `.item { padding: 16px 24px; border-radius: 10px; background: white; color: black; }`,
    knobs: [
      ['.row', 'display', ['flex', 'block']],
      ['.row', 'flex-direction', ['row', 'column', 'row-reverse']],
      ['.row', 'gap', ['0', '16px', '40px']],
    ],
    edit: [
      'flex-direction 不寫就是 row',
      '要每一個一樣寬：加上 .item { flex: 1; }',
    ],
    errors: [
      ['寫了 display: flex 還是上下排', '寫在按鈕上了。要寫在包住它們的外框'],
      ['東西被擠得很窄', '排不下時會先縮小。加上 flex-wrap: wrap 讓它換行'],
    ],
  },
  {
    id: 'align',
    stage: 2,
    title: '靠左、置中、推到兩邊',
    need: '一排東西要放在哪裡：靠左、中間、右邊，或上下置中。',
    who: '外框 .bar',
    how: 'justify-content 管左右，align-items 管上下',
    phone: '不用改',
    use: '幾乎每一個一排的版面',
    width: 600,
    thumb: '6 6 84 52 1 12 26 14 12 3 41 20 14 24 3 70 28 14 8 3',
    html: `<div class="bar">
  <div class="item small">小</div>
  <div class="item big">大</div>
  <div class="item">中</div>
</div>`,
    css: `.bar {
  display: flex;
  justify-content: space-between;  /* 左右怎麼放 */
  align-items: center;             /* 上下怎麼放 */
  height: 240px;
  margin: 24px;
}`,
    look: `.bar { background: #1c1c1c; border-radius: 12px; }
.item { padding: 20px; background: white; color: black; }
.small { padding: 8px 20px; }
.big { padding: 48px 20px; }`,
    knobs: [
      ['.bar', 'justify-content', ['flex-start', 'center', 'flex-end', 'space-between', 'space-evenly']],
      ['.bar', 'align-items', ['flex-start', 'center', 'flex-end', 'stretch']],
    ],
    edit: [
      '要放在正中間：justify-content 和 align-items 都寫 center',
      'flex-direction 是 column 時，兩個會對調：justify-content 變成管上下',
    ],
    errors: [
      ['align-items: center 看不出變化', '外框沒有多的高度。要先有 height 或 min-height'],
      ['justify-content 看不出變化', '裡面的東西已經填滿，沒有空白可以分'],
    ],
  },
  {
    id: 'nav',
    stage: 2,
    first: true,
    title: '頁首：店名在左，選單在右',
    need: '店名靠左，選單靠右，上下對齊在同一條線。',
    who: '外層 .top 和選單 .links，兩個都是 flex',
    how: 'space-between 把兩個東西推到兩端',
    phone: '改成上下排，店名在上、選單在下',
    use: '每一頁的最上面',
    thumb: '4 6 88 14 1 9 10 18 6 3 52 11 10 4 2 65 11 10 4 2 78 11 10 4 2 4 26 88 32 1',
    html: `<header class="top">
  <a class="logo" href="#">小花店</a>
  <nav class="links">
    <a href="#">花禮</a>
    <a href="#">課程</a>
    <a href="#">位置</a>
  </nav>
</header>`,
    css: `.top {
  display: flex;
  justify-content: space-between;  /* space-between：推到兩端 */
  align-items: center;             /* 上下置中 */
  gap: 12px;
  padding: 20px 32px;
}

.links {
  display: flex;
  gap: 28px;
}

@media (max-width: 700px) {
  .top {
    flex-direction: column;        /* 手機改成上下 */
  }
}`,
    look: `.top { border-bottom: 1px solid #444444; }
.logo { font-size: 24px; font-weight: 700; }`,
    knobs: [
      ['.top', 'justify-content', ['space-between', 'center', 'flex-start']],
      ['.links', 'gap', ['8px', '28px', '56px']],
      ['@.top', 'flex-direction', ['column', 'row']],
    ],
    edit: [
      '選單項目很多時，手機改用側邊滑出的選單，需要 JavaScript',
    ],
    errors: [
      ['選單沒有靠右', '.top 裡面只能有兩個東西。多一個就會分成左中右'],
      ['店名和選單沒有對齊', '少了 align-items: center'],
    ],
  },
  {
    id: 'tags',
    stage: 2,
    title: '放不下就換行',
    need: '標籤有很多個，一行放不下時自動排到下一行。',
    who: '包住標籤的 .tags',
    how: 'flex-wrap: wrap 允許換行',
    phone: '自動多換幾行，不用另外寫',
    use: '類別標籤、時段按鈕',
    width: 600,
    thumb: '8 12 20 10 2 32 12 28 10 3 64 12 18 10 2 8 27 30 10 2 42 27 20 10 2 66 27 22 10 2 8 42 18 10 2 30 42 28 10 2',
    html: `<div class="tags">
  <span>玫瑰</span>
  <span>海芋</span>
  <span>向日葵</span>
  <span>繡球花</span>
  <span>乾燥花</span>
  <span>永生花</span>
  <span>康乃馨</span>
  <span>滿天星</span>
  <span>鬱金香</span>
  <span>百合</span>
</div>`,
    css: `.tags {
  display: flex;
  flex-wrap: wrap;              /* 放不下就換行 */
  justify-content: flex-start;
  gap: 10px;                    /* 標籤之間的距離 */
  padding: 24px;
}`,
    look: `.tags span { padding: 8px 18px; border: 1px solid #777777; border-radius: 99px; white-space: nowrap; }`,
    knobs: [
      ['.tags', 'flex-wrap', ['wrap', 'nowrap']],
      ['.tags', 'justify-content', ['flex-start', 'center', 'space-between']],
      ['.tags', 'gap', ['4px', '10px', '10px 24px', '24px 10px']],
    ],
    edit: [
      'gap 寫兩個數字時，前面是上下，後面是左右',
    ],
    errors: [
      ['畫面可以左右捲', 'flex 本來就不換行，要加 flex-wrap: wrap'],
      ['一個標籤裡的字斷成兩行', '在標籤加上 white-space: nowrap'],
    ],
  },
  {
    id: 'media',
    stage: 2,
    title: '左邊照片，右邊文字',
    need: '照片和介紹並排，照片固定比例，剩下的寬度都給文字。',
    who: '外框 .intro',
    how: '照片設寬度，文字寫 flex: 1，代表「剩下的都給我」',
    phone: '改成上下排，照片變滿版',
    use: '課程介紹、關於我們',
    thumb: '6 10 36 44 2 48 18 32 7 3 48 30 42 3 2 48 36 42 3 2 48 42 34 3 2',
    html: `<section class="intro">
  <img src="images/calla.svg" alt="海芋">
  <div class="words">
    <h2>海芋花束課</h2>
    <p>學會螺旋花腳，讓花束自己站起來。</p>
    <p>每班六人，兩小時完成。</p>
  </div>
</section>`,
    css: `.intro {
  display: flex;
  flex-direction: row;
  align-items: center;   /* 文字對齊照片中間 */
  gap: 40px;
  padding: 32px;
}

.intro img {
  width: 40%;
}

.words {
  flex: 1;               /* 剩下的寬度都給文字 */
}

@media (max-width: 700px) {
  .intro {
    flex-direction: column;
    align-items: stretch;  /* 每一塊都拉滿寬度 */
    gap: 20px;
    padding: 20px;
  }

  .intro img {
    width: 100%;
  }
}`,
    look: `.intro img { border-radius: 16px; }
h2 { font-size: 32px; margin-bottom: 12px; }`,
    knobs: [
      ['.intro', 'flex-direction', ['row', 'row-reverse']],
      ['.intro', 'align-items', ['flex-start', 'center', 'flex-end']],
      ['.intro img', 'width', ['25%', '40%', '60%']],
    ],
    edit: [
      '照片換到右邊：flex-direction 改成 row-reverse，HTML 不用動',
    ],
    errors: [
      ['手機上照片只有一小塊', '@media 裡忘了把 width 改回 100%'],
      ['@media 寫了沒作用', '@media 要放在最後面。寫在前面會被後面的蓋過去'],
    ],
  },

  // ---------- 3 排成格子 ----------
  {
    id: 'three',
    stage: 3,
    first: true,
    title: '一排三個商品',
    need: '商品整齊排成格子，每一格一樣寬，滿三個就換下一排。',
    who: '包住商品的 .goods',
    how: 'repeat(3, 1fr) 是分成三等份，1fr 就是一份',
    phone: '還是三個，會太擠。第 4 階段教怎麼改',
    use: '商品列表、作品集',
    thumb: '6 5 25 20 2 36 5 25 20 2 66 5 25 20 2 6 28 16 3 3 36 28 16 3 3 66 28 16 3 3 6 37 25 20 2 36 37 25 20 2 66 37 25 20 2',
    html: `<div class="goods">
  <div class="card"><img src="images/rose.svg" alt="玫瑰花束"><h3>玫瑰花束</h3></div>
  <div class="card"><img src="images/calla.svg" alt="海芋花束"><h3>海芋花束</h3></div>
  <div class="card"><img src="images/wreath.svg" alt="乾燥花圈"><h3>乾燥花圈</h3></div>
  <div class="card"><img src="images/calla.svg" alt="白色海芋"><h3>白色海芋</h3></div>
  <div class="card"><img src="images/wreath.svg" alt="迎賓花圈"><h3>迎賓花圈</h3></div>
  <div class="card"><img src="images/rose.svg" alt="生日花束"><h3>生日花束</h3></div>
</div>`,
    css: `.goods {
  display: grid;                          /* 排成格子 */
  grid-template-columns: repeat(3, 1fr);  /* repeat(3, 1fr)：三等份 */
  gap: 24px;
  padding: 24px;
}

.card img {
  width: 100%;   /* 照片跟格子一樣寬 */
}`,
    look: `.card img { border-radius: 12px; }
.card h3 { margin-top: 10px; }`,
    knobs: [
      ['.goods', 'grid-template-columns', ['repeat(2, 1fr)', 'repeat(3, 1fr)', 'repeat(4, 1fr)', '2fr 1fr 1fr']],
      ['.goods', 'gap', ['0', '24px', '48px', '48px 12px']],
    ],
    edit: [
      '加商品：HTML 多寫一張卡片，CSS 不用改，會自己排到下一格',
      '2fr 1fr 1fr：第一欄是其他欄的兩倍寬',
    ],
    errors: [
      ['每一格寬度不一樣', '裡面有很長的字或很大的照片把格子撐開。照片加 width: 100%，欄位改成 repeat(3, minmax(0, 1fr))'],
      ['全部擠在第一欄', 'grid-template-columns 拼錯，或寫到卡片上了'],
    ],
  },
  {
    id: 'auto',
    stage: 3,
    title: '自動決定一排幾個',
    need: '不管螢幕多寬，每一格最少 220px，放得下幾個就排幾個。',
    who: '包住商品的 .goods',
    how: 'auto-fit 算數量，minmax(220px, 1fr) 是最少 220px、最多平分',
    phone: '自動變一個或兩個，不用寫 @media',
    use: '作品集、文章列表',
    thumb: '4 8 20 22 2 27 8 20 22 2 50 8 20 22 2 73 8 20 22 2 4 35 20 22 2 27 35 20 22 2',
    html: `<div class="goods">
  <div class="card">1</div>
  <div class="card">2</div>
  <div class="card">3</div>
  <div class="card">4</div>
  <div class="card">5</div>
  <div class="card">6</div>
</div>`,
    css: `.goods {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  padding: 24px;
}`,
    look: `.card { height: 140px; display: grid; place-items: center; border-radius: 12px; background: white; color: black; font-size: 28px; font-weight: 700; }`,
    knobs: [
      ['.goods', 'grid-template-columns', ['repeat(auto-fit, minmax(140px, 1fr))', 'repeat(auto-fit, minmax(220px, 1fr))', 'repeat(auto-fit, minmax(360px, 1fr))']],
      ['.goods', 'gap', ['8px', '16px', '40px']],
    ],
    edit: [
      '220px：每一格最窄多少。想要一排多一點就改小',
      '東西很少時不想被拉很寬，把 auto-fit 改成 auto-fill',
    ],
    errors: [
      ['手機上超出畫面', '最小寬度比手機還寬。改成 minmax(min(100%, 360px), 1fr)'],
    ],
  },
  {
    id: 'bottom',
    stage: 3,
    title: '按鈕對齊卡片底部',
    need: '每張卡片的文字長短不同，按鈕還是要排在同一條線上。',
    who: '外層 .goods 是 grid，每張 .card 是上下排的 flex',
    how: '按鈕寫 margin-top: auto，把上面的空白全部吃掉',
    phone: '一排一個，按鈕接在文字下面',
    use: '商品卡片、方案比較',
    thumb: '5 6 26 52 1 35 6 26 52 1 65 6 26 52 1 9 12 16 4 3 39 12 16 4 3 69 12 16 4 3 9 20 18 3 2 39 20 18 3 2 39 25 18 3 2 39 30 14 3 2 69 20 18 3 2 69 25 10 3 2 9 46 18 7 3 39 46 18 7 3 69 46 18 7 3',
    html: `<div class="goods">
  <div class="card">
    <h3>單堂體驗</h3>
    <p>做一束花帶回家。</p>
    <button>看內容</button>
  </div>
  <div class="card">
    <h3>四堂基礎</h3>
    <p>花束、盆花、花圈、桌花各一堂，適合想把基本功練熟的人，花材每週更換。</p>
    <button>看內容</button>
  </div>
  <div class="card">
    <h3>親子花藝</h3>
    <p>大人小孩一起做，兩人一組。</p>
    <button>看內容</button>
  </div>
</div>`,
    css: `.goods {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding: 24px;
}

.card {
  display: flex;
  flex-direction: column;  /* 裡面上下排 */
  gap: 12px;
  padding: 24px;
}

.card button {
  margin-top: auto;        /* 推到最底下 */
}

@media (max-width: 700px) {
  .goods {
    grid-template-columns: 1fr;
  }
}`,
    look: `.card { border-radius: 16px; background: #1c1c1c; }
.card p { color: #bbbbbb; }`,
    knobs: [
      ['.card button', 'margin-top', ['0', 'auto']],
      ['.card', 'gap', ['0', '12px', '28px']],
    ],
    edit: [
      '同一排的卡片本來就會一樣高，這是 grid 自己做的',
    ],
    errors: [
      ['margin-top: auto 沒有作用', '卡片少了 display: flex 和 flex-direction: column'],
      ['卡片高度不一樣', '外層寫了 align-items: start，拿掉就會一樣高'],
    ],
  },
  {
    id: 'mosaic',
    stage: 3,
    title: '一張大照片，四張小照片',
    need: '第一張照片特別大，占四格，旁邊放四張小的。',
    who: '外框 .photos 和大照片 .big',
    how: 'span 2 是占兩格，左右和上下都寫就會占四格',
    phone: '改成一排兩個，大照片變滿版',
    use: '作品集、課程花絮',
    thumb: '5 10 42 44 3 51 10 19 20 2 73 10 19 20 2 51 34 19 20 2 73 34 19 20 2',
    html: `<div class="photos">
  <img class="big" src="images/rose.svg" alt="玫瑰花束">
  <img src="images/calla.svg" alt="海芋">
  <img src="images/wreath.svg" alt="花圈">
  <img src="images/wreath.svg" alt="花圈">
  <img src="images/calla.svg" alt="海芋">
</div>`,
    css: `.photos {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  padding: 24px;
}

.photos img {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}

.big {
  grid-column: span 2;   /* 左右占兩格 */
  grid-row: span 2;      /* 上下占兩格 */
}

@media (max-width: 700px) {
  .photos {
    grid-template-columns: repeat(2, 1fr);
  }
}`,
    look: `.photos img { border-radius: 12px; }`,
    knobs: [
      ['.big', 'grid-column', ['span 1', 'span 2', '3 / span 2']],
      ['.photos', 'gap', ['0', '12px', '32px']],
    ],
    edit: [
      '大照片放右邊：grid-column 改成 3 / span 2，意思是從第 3 條線開始占兩格',
      '從頭到尾占滿一整排：grid-column: 1 / -1',
    ],
    errors: [
      ['中間空了一格', '東西的數量排不滿。加上 grid-auto-flow: dense，讓後面的往前補'],
      ['手機上多出奇怪的欄', 'span 的數字比欄數還大，@media 裡要一起改小'],
    ],
  },
  {
    id: 'areas',
    stage: 3,
    title: '用名字排整頁骨架',
    need: '頁首、側邊、內容、頁尾，像畫圖一樣決定位置。',
    who: '包住整頁的 .page',
    how: '先幫每一塊取名字，再用 grid-template-areas 畫出位置',
    phone: '重畫一次，全部排成一欄',
    use: '後台、整頁的骨架',
    thumb: '4 4 88 10 3 4 17 22 32 2 29 17 63 32 1 4 52 88 8 2',
    html: `<div class="page">
  <header>頁首</header>
  <aside>側邊</aside>
  <main>內容</main>
  <footer>頁尾</footer>
</div>`,
    css: `.page {
  display: grid;
  grid-template-columns: 220px 1fr;    /* 左欄固定，右欄剩下的 */
  grid-template-rows: auto 1fr auto;   /* 中間那列撐高 */
  grid-template-areas:
    "top  top"
    "side main"
    "foot foot";
  gap: 12px;
  min-height: 100vh;                   /* 至少跟畫面一樣高 */
}

header { grid-area: top; }
aside  { grid-area: side; }
main   { grid-area: main; }
footer { grid-area: foot; }

@media (max-width: 700px) {
  .page {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto 1fr auto;
    grid-template-areas:
      "top"
      "side"
      "main"
      "foot";
  }
}`,
    look: `.page { padding: 12px; }
header, aside, main, footer { padding: 20px; border-radius: 12px; background: #2a2a2a; }
main { background: white; color: black; }`,
    knobs: [
      ['.page', 'grid-template-columns', ['120px 1fr', '220px 1fr', '1fr 1fr']],
      ['.page', 'gap', ['0', '12px', '32px']],
    ],
    edit: [
      '側邊換到右邊：把 "side main" 改成 "main side"，欄寬也對調成 1fr 220px',
      '想留一格空的：名字的位置寫一個點 .',
    ],
    errors: [
      ['整個版面亂掉', '每一行的名字數量要一樣，同一個名字要連成長方形'],
      ['名字沒有作用', 'grid-area: top 的名字不用加引號，畫圖的那一段才要'],
    ],
  },

  // ---------- 4 手機與電腦 ----------
  {
    id: 'columns',
    stage: 4,
    first: true,
    title: '電腦四個，手機兩個',
    need: '同一份商品列表，電腦一排四個，手機一排兩個。',
    who: '包住商品的 .goods',
    how: '先寫電腦版，再用 @media 寫「螢幕小於 700px 時要改什麼」',
    phone: '欄數變兩個，間距變小',
    use: '所有商品列表',
    thumb: '3 12 15 17 2 21 12 15 17 2 39 12 15 17 2 57 12 15 17 2 3 33 15 17 2 21 33 15 17 2 39 33 15 17 2 57 33 15 17 2 77 10 17 44 1 79 14 6 8 3 87 14 5 8 3 79 25 6 8 3 87 25 5 8 3 79 36 6 8 3 87 36 5 8 3',
    html: `<div class="goods">
  <div class="card"><img src="images/rose.svg" alt="玫瑰花束"><h3>玫瑰花束</h3></div>
  <div class="card"><img src="images/calla.svg" alt="海芋花束"><h3>海芋花束</h3></div>
  <div class="card"><img src="images/wreath.svg" alt="乾燥花圈"><h3>乾燥花圈</h3></div>
  <div class="card"><img src="images/calla.svg" alt="白色海芋"><h3>白色海芋</h3></div>
</div>`,
    css: `.goods {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  padding: 24px;
}

.card img {
  width: 100%;
}

/* 螢幕寬度在 700px 以下，才會用到這裡 */
@media (max-width: 700px) {
  .goods {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
}`,
    look: `.card img { border-radius: 12px; }
.card h3 { margin-top: 10px; }`,
    knobs: [
      ['.goods', 'grid-template-columns', ['repeat(3, 1fr)', 'repeat(4, 1fr)', 'repeat(5, 1fr)']],
      ['@.goods', 'grid-template-columns', ['1fr', 'repeat(2, 1fr)', 'repeat(3, 1fr)']],
      ['@.goods', 'gap', ['4px', '12px', '24px']],
    ],
    edit: [
      '@media 裡只寫「不一樣」的地方，其他的會沿用上面',
      '平板想要三個：再加一段 @media (max-width: 1000px)，放在 700px 那段的前面',
    ],
    errors: [
      ['真的手機上沒有變，字還很小', 'HTML 的 head 少了 <meta name="viewport" content="width=device-width, initial-scale=1">'],
      ['@media 沒有作用', '少了一個 }，或放在電腦版前面被蓋過去'],
    ],
  },
  {
    id: 'fluid',
    stage: 4,
    title: '標題大小跟著螢幕變',
    need: '電腦上標題很大，手機上自動縮小，中間的寬度也順順地變。',
    who: '標題 h1 和外框 .page',
    how: 'clamp(最小, 跟著螢幕變, 最大)，7vw 是螢幕寬度的 7%',
    phone: '自動縮到最小值，不用寫 @media',
    use: '首頁大標題、段落留白',
    thumb: '6 14 64 14 3 6 34 50 4 2 6 41 44 4 2 76 14 16 36 1 78 20 12 5 3 78 29 10 2 2 78 33 9 2 2',
    html: `<div class="page">
  <h1>把春天帶回家</h1>
  <p>每週更換的花材，做成一束剛剛好的花。</p>
</div>`,
    css: `.page {
  padding: clamp(20px, 6vw, 80px);
}

h1 {
  font-size: clamp(32px, 7vw, 72px);  /* 最小、變動、最大 */
  margin-bottom: 16px;
}`,
    look: `h1 { line-height: 1.2; }
p { color: #bbbbbb; font-size: 18px; }`,
    knobs: [
      ['h1', 'font-size', ['clamp(20px, 3vw, 32px)', 'clamp(32px, 7vw, 72px)', 'clamp(32px, 12vw, 130px)']],
      ['.page', 'padding', ['20px', 'clamp(20px, 6vw, 80px)', 'clamp(20px, 14vw, 180px)']],
    ],
    edit: [
      '先決定手機和電腦各要多大，再拖動寬度，調中間的 vw',
    ],
    errors: [
      ['手機上的字小到看不清楚', '只寫了 7vw，沒有用 clamp 設最小值'],
      ['放大網頁時字不會變大', '只用 vw 的字不會跟著縮放。中間可以寫成 1rem + 5vw'],
    ],
  },
  {
    id: 'swipe',
    stage: 4,
    title: '左右滑動的一排卡片',
    need: '手機放不下全部卡片，可以用手指左右滑，滑完會對齊。',
    who: '可以滑的外框 .row，和每一張 .card',
    how: '外框寫 overflow-x: auto，卡片寫死寬度、不准縮小',
    phone: '最後一張露出一點，看得出來還能滑',
    use: '推薦商品、課程照片',
    width: 375,
    thumb: '6 12 32 40 2 42 12 32 40 2 78 12 18 40 1',
    html: `<div class="row">
  <div class="card"><img src="images/rose.svg" alt="玫瑰花束"><h3>玫瑰花束</h3></div>
  <div class="card"><img src="images/calla.svg" alt="海芋花束"><h3>海芋花束</h3></div>
  <div class="card"><img src="images/wreath.svg" alt="乾燥花圈"><h3>乾燥花圈</h3></div>
  <div class="card"><img src="images/rose.svg" alt="生日花束"><h3>生日花束</h3></div>
  <div class="card"><img src="images/calla.svg" alt="白色海芋"><h3>白色海芋</h3></div>
</div>`,
    css: `.row {
  display: flex;
  gap: 16px;
  padding: 24px;
  overflow-x: auto;               /* 超出時可以左右滑 */
  scroll-snap-type: x mandatory;  /* 滑完要對齊 */
  scroll-padding: 24px;           /* 對齊時留左邊的空白 */
}

.card {
  flex: 0 0 240px;                /* 不放大、不縮小、寬度 */
  scroll-snap-align: start;       /* 對齊卡片的左邊 */
}

.card img {
  width: 100%;
}`,
    look: `.card img { border-radius: 12px; }
.card h3 { margin-top: 10px; }`,
    knobs: [
      ['.card', 'flex', ['0 0 140px', '0 0 240px', '0 0 85%', '1 1 0']],
      ['.row', 'scroll-snap-type', ['x mandatory', 'none']],
    ],
    edit: [
      '240px：卡片寬度。85% 就是幾乎一次看一張',
    ],
    errors: [
      ['卡片全部縮在一起，不能滑', '少了 flex: 0 0 240px，flex 會先把卡片縮小'],
      ['整個網頁都能左右滑', 'overflow-x: auto 要寫在 .row，不是 body'],
    ],
  },
  {
    id: 'lessons',
    stage: 4,
    title: '課程表，手機變兩行',
    need: '電腦上日期、課名、費用排一行，手機上課名自己一行。',
    who: '每一堂課 .lesson',
    how: '用 grid 分三欄，中間寫 1fr 拿走剩下的寬度',
    phone: '變兩欄，課名用 1 / -1 占滿整行',
    use: '課程表、訂單列表',
    thumb: '5 12 86 10 1 9 15 14 4 2 30 15 30 4 3 76 15 11 4 2 5 27 86 10 1 9 30 14 4 2 30 30 24 4 3 76 30 11 4 2 5 42 86 10 1 9 45 14 4 2 30 45 34 4 3 76 45 11 4 2',
    html: `<div class="list">
  <div class="lesson">
    <p class="date">3 月 8 日</p>
    <h3 class="name">春天的手綁花束</h3>
    <p>NT$ 1,800</p>
  </div>
  <div class="lesson">
    <p class="date">3 月 15 日</p>
    <h3 class="name">乾燥花圈</h3>
    <p>NT$ 1,500</p>
  </div>
  <div class="lesson">
    <p class="date">3 月 22 日</p>
    <h3 class="name">母親節盆花</h3>
    <p>NT$ 2,000</p>
  </div>
</div>`,
    css: `.list {
  padding: 24px;
}

.lesson {
  display: grid;
  grid-template-columns: 120px 1fr auto;  /* 固定、剩下的、剛好 */
  align-items: center;
  gap: 4px 24px;
  padding: 20px 0;
}

@media (max-width: 700px) {
  .lesson {
    grid-template-columns: 1fr auto;
  }

  .name {
    grid-column: 1 / -1;   /* 從第一條線到最後一條線 */
    order: -1;             /* 移到最前面 */
  }
}`,
    look: `.lesson { border-bottom: 1px solid #444444; }
.date { color: #bbbbbb; }
.name { font-size: 20px; }`,
    knobs: [
      ['.lesson', 'grid-template-columns', ['120px 1fr auto', '1fr 1fr 1fr', 'auto auto auto']],
      ['@.name', 'order', ['-1', '0', '1']],
    ],
    edit: [
      'auto 是內容多寬就多寬，費用用 auto 就會貼齊右邊',
      'order 預設是 0，數字小的排前面',
    ],
    errors: [
      ['每一行的日期沒有對齊', '第一欄用了 auto，每行寬度都不同。改成固定的 120px'],
    ],
  },

  // ---------- 5 重疊與固定 ----------
  {
    id: 'overlay',
    stage: 5,
    title: '文字疊在照片上',
    need: '照片的左下角放課程名稱。',
    who: '外框 .cover 當基準，文字 .words 疊上去',
    how: '外框 relative，裡面的文字 absolute，再用 left、bottom 決定位置',
    phone: '照片改成 4 / 3，文字離邊近一點',
    use: '首圖、課程卡片、輪播',
    thumb: '5 5 86 54 2 12 40 32 6 3 12 49 24 4 3',
    html: `<div class="cover">
  <img src="images/garden.svg" alt="一排花束">
  <div class="words">
    <h2>春天的花束課</h2>
    <p>三月開課</p>
  </div>
</div>`,
    css: `.cover {
  position: relative;   /* 裡面的 absolute 以這裡為準 */
}

.cover img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.words {
  position: absolute;   /* 離開原本的位置，疊上去 */
  left: 32px;           /* 離左邊多遠 */
  bottom: 32px;         /* 離下面多遠 */
}

@media (max-width: 700px) {
  .cover img {
    aspect-ratio: 4 / 3;
  }

  .words {
    left: 16px;
    bottom: 16px;
  }
}`,
    look: `.words { padding: 16px 24px; border-radius: 12px; background: rgb(0 0 0 / 75%); }`,
    knobs: [
      ['.words', 'position', ['absolute', 'static']],
      ['.words', 'left', ['0', '32px', '50%']],
      ['.words', 'bottom', ['0', '32px', '50%']],
    ],
    edit: [
      '放右上角：left 換成 right，bottom 換成 top',
      '放正中間：inset: 0，再加 display: grid 和 place-items: center',
    ],
    errors: [
      ['文字跑到整個網頁的角落', '外框少了 position: relative'],
      ['照片太亮，字看不清楚', '文字後面加半透明的黑底，例如 rgb(0 0 0 / 75%)'],
    ],
  },
  {
    id: 'badge',
    stage: 5,
    title: '照片角落的標籤',
    need: '商品照右上角貼一個「新品」。',
    who: '包住照片的 .photo，標籤 .badge',
    how: '和文字疊在照片上一樣，位置換成 top 和 right',
    phone: '不用改',
    use: '新品、售完、額滿',
    width: 375,
    thumb: '24 6 48 42 2 54 10 14 8 3 24 52 26 5 3',
    html: `<div class="card">
  <div class="photo">
    <img src="images/wreath.svg" alt="乾燥花圈">
    <span class="badge">新品</span>
  </div>
  <h3>乾燥花圈</h3>
</div>`,
    css: `.card {
  max-width: 280px;
  margin: 24px;
}

.photo {
  position: relative;
}

.photo img {
  width: 100%;
}

.badge {
  position: absolute;
  top: 12px;
  right: 12px;
}`,
    look: `.photo img { border-radius: 12px; }
.badge { padding: 4px 14px; border-radius: 99px; background: white; color: black; font-size: 14px; font-weight: 700; }
h3 { margin-top: 12px; }`,
    knobs: [
      ['.badge', 'top', ['-10px', '0', '12px', '50%']],
      ['.badge', 'right', ['-10px', '0', '12px', '50%']],
    ],
    edit: [
      '負的數字會凸出照片外面，例如 top: -10px',
    ],
    errors: [
      ['標籤被切掉一半', '外框有 overflow: hidden，凸出去的部分會看不到'],
      ['標籤跑到標題旁邊', 'position: relative 寫在整張卡片上了，要寫在只包住照片的那一層'],
    ],
  },
  {
    id: 'sticky',
    stage: 5,
    title: '頁首一直停在最上面',
    need: '往下捲的時候，頁首不會跟著跑掉。',
    who: '頁首 .top',
    how: 'position: sticky 加 top: 0，捲到頂端就停住',
    phone: '一樣會停住，高度要小一點才不擋內容',
    use: '頁首、篩選列',
    width: 600,
    thumb: '4 4 88 12 3 4 20 88 10 1 4 34 88 10 1 4 48 88 12 1',
    html: `<header class="top">小花店</header>
<main>
  <p>花束</p>
  <p>盆花</p>
  <p>花圈</p>
  <p>桌花</p>
  <p>乾燥花</p>
  <p>永生花</p>
</main>`,
    css: `.top {
  position: sticky;   /* sticky：捲到指定位置就停住 */
  top: 0;             /* 停在最上面 */
  z-index: 1;         /* 蓋在別的東西上面 */
  padding: 16px 24px;
}

main {
  display: grid;
  gap: 16px;
  padding: 24px;
}`,
    look: `.top { background: white; color: black; font-weight: 700; }
main p { height: 220px; padding: 20px; border-radius: 12px; background: #2a2a2a; }`,
    knobs: [
      ['.top', 'position', ['sticky', 'static', 'fixed']],
      ['.top', 'top', ['0', '40px']],
    ],
    edit: [
      '頁首一定要有背景顏色，不然內容會從後面透出來',
      'fixed 也會停住，可是不占位置，下面的內容會被蓋住',
    ],
    errors: [
      ['sticky 沒有作用', '少了 top: 0，或外層有 overflow: hidden'],
      ['內容蓋到頁首上面', '頁首加上 z-index: 1'],
    ],
  },
  {
    id: 'side',
    stage: 5,
    title: '側邊類別跟著停住',
    need: '右邊商品很長，往下捲時左邊類別一直看得到。',
    who: '外框 .page 分兩欄，左邊 .side 停住',
    how: '左欄寫 sticky，外框寫 align-items: start',
    phone: '變一欄，類別不用停住',
    use: '商品頁、說明文件',
    thumb: '5 6 22 24 3 32 6 59 14 1 32 24 59 14 1 32 42 59 16 1',
    html: `<div class="page">
  <nav class="side">
    <a href="#">花束</a>
    <a href="#">盆花</a>
    <a href="#">花圈</a>
  </nav>
  <div class="content">
    <p>1</p><p>2</p><p>3</p><p>4</p><p>5</p><p>6</p>
  </div>
</div>`,
    css: `.page {
  display: grid;
  grid-template-columns: 200px 1fr;
  align-items: start;   /* 左欄不要被拉高，才有空間停住 */
  gap: 32px;
  padding: 24px;
}

.side {
  position: sticky;
  top: 24px;
}

.content {
  display: grid;
  gap: 16px;
}

@media (max-width: 700px) {
  .page {
    grid-template-columns: 1fr;
  }

  .side {
    position: static;   /* 取消停住 */
  }
}`,
    look: `.side { padding: 12px 20px; border-radius: 12px; background: white; color: black; }
.side a { display: block; padding: 8px 0; }
.content p { height: 260px; padding: 20px; border-radius: 12px; background: #2a2a2a; }`,
    knobs: [
      ['.page', 'align-items', ['start', 'stretch']],
      ['.side', 'top', ['0', '24px', '120px']],
      ['.page', 'grid-template-columns', ['140px 1fr', '200px 1fr', '1fr 200px']],
    ],
    edit: [
      '上面已經有停住的頁首時，top 要加上頁首的高度',
    ],
    errors: [
      ['左欄沒有停住', '少了 align-items: start。左欄被拉得跟右欄一樣高，就沒有地方可以滑動'],
    ],
  },
  {
    id: 'fixed',
    stage: 5,
    title: '固定在下面的按鈕',
    need: '不管捲到哪裡，「立即預約」都在畫面下方。',
    who: '按鈕 .book',
    how: 'position: fixed 以整個畫面為準，不跟著捲',
    phone: '左右都設 16px，按鈕就會拉滿',
    use: '預約、回到最上面',
    width: 375,
    thumb: '30 3 36 58 1 34 8 28 8 2 34 20 28 8 2 34 32 28 8 2 34 48 28 8 3',
    html: `<main class="page">
  <p>課程介紹</p>
  <p>課程內容</p>
  <p>注意事項</p>
  <p>交通方式</p>
</main>
<a class="book" href="#">立即預約</a>`,
    css: `.page {
  display: grid;
  gap: 16px;
  padding: 24px;
  padding-bottom: 100px;  /* 留位置，最後一段才不會被擋住 */
}

.book {
  position: fixed;        /* fixed：固定在畫面上 */
  right: 24px;
  bottom: 24px;
}

@media (max-width: 700px) {
  .book {
    left: 16px;           /* 左右都設，就會拉滿 */
    right: 16px;
    bottom: 16px;
  }
}`,
    look: `.page p { height: 240px; padding: 20px; border-radius: 12px; background: #2a2a2a; }
.book { padding: 14px 32px; border-radius: 99px; background: white; color: black; font-weight: 700; text-align: center; }`,
    knobs: [
      ['.book', 'position', ['fixed', 'static']],
      ['@.book', 'left', ['auto', '16px', '120px']],
      ['.page', 'padding-bottom', ['0', '100px', '200px']],
    ],
    edit: [
      '有些手機下面有橫條，bottom 可以寫成 calc(16px + env(safe-area-inset-bottom))',
    ],
    errors: [
      ['最後一段內容被按鈕擋住', '內容的 padding-bottom 要比按鈕高'],
      ['left 和 right 都設了，button 卻沒有拉滿', 'button 要再加 width，或改用 a'],
    ],
  },

  // ---------- 6 完整區塊 ----------
  {
    id: 'hero',
    stage: 6,
    title: '滿版首圖',
    need: '一打開網頁就是滿版照片，標題和按鈕在正中間。',
    who: '外框 .hero，照片墊在底下，文字 .words 在上面',
    how: '照片 absolute 鋪滿，外框用 place-items: center 把文字放中間',
    phone: '照片自動裁成直的，標題自動縮小',
    use: '首頁第一個畫面',
    thumb: '3 4 90 56 2 26 20 44 9 3 34 33 28 3 3 38 42 20 8 3',
    html: `<section class="hero">
  <img src="images/garden.svg" alt="">
  <div class="words">
    <h1>把春天帶回家</h1>
    <p>花束、盆花和花藝課</p>
    <a class="button" href="#">看花禮</a>
  </div>
</section>`,
    css: `.hero {
  position: relative;
  display: grid;
  place-items: center;   /* 左右和上下都置中 */
  min-height: 90vh;      /* vh：畫面高度的百分之幾 */
}

.hero img {
  position: absolute;
  inset: 0;              /* 四邊都貼齊 */
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.words {
  position: relative;    /* 排在照片上面 */
  display: grid;
  justify-items: center;
  gap: 16px;
  padding: 24px;
}

h1 {
  font-size: clamp(36px, 7vw, 76px);
}`,
    look: `.hero img { filter: brightness(0.45); }
.words { text-align: center; }
h1 { line-height: 1.2; }
.button { padding: 12px 32px; border-radius: 99px; background: white; color: black; font-weight: 700; }`,
    knobs: [
      ['.hero', 'place-items', ['center', 'end start', 'end center', 'center start']],
      ['.hero', 'min-height', ['50vh', '90vh', '100vh']],
      ['.words', 'gap', ['4px', '16px', '40px']],
    ],
    edit: [
      'place-items 寫兩個字時，前面管上下，後面管左右',
      '文字改靠左：justify-items 改成 start，外觀的 text-align 改成 left',
    ],
    errors: [
      ['文字不見了', '被照片蓋住。文字要有 position: relative，而且寫在照片後面'],
      ['首圖高度是 0', '照片是 absolute，不會撐高外框，一定要有 min-height'],
    ],
  },
  {
    id: 'shop',
    stage: 6,
    first: true,
    title: '商品列表：左邊類別，右邊商品',
    need: '左邊類別，右邊商品一排三個。手機一排兩個，類別移到上面。',
    who: '最外層 .shop，裡面還有 .kinds 和 .goods',
    how: '外層分左右兩欄，右欄裡面再分三欄',
    phone: '外層變一欄，類別變一排，商品變兩欄',
    use: '花禮頁、任何賣東西的頁面',
    thumb: '4 6 17 5 3 4 15 17 5 2 4 24 17 5 2 26 6 20 18 2 49 6 20 18 2 72 6 20 18 2 26 27 13 3 3 49 27 13 3 3 72 27 13 3 3 26 35 20 18 2 49 35 20 18 2 72 35 20 18 2 26 56 13 3 3 49 56 13 3 3 72 56 13 3 3',
    html: `<div class="shop">
  <nav class="kinds">
    <a class="now" href="#">全部</a>
    <a href="#">花束</a>
    <a href="#">盆花</a>
    <a href="#">花圈</a>
  </nav>
  <div class="goods">
    <div class="card"><img src="images/rose.svg" alt="玫瑰花束"><h3>玫瑰花束</h3><p>NT$ 1,280</p></div>
    <div class="card"><img src="images/calla.svg" alt="海芋花束"><h3>海芋花束</h3><p>NT$ 980</p></div>
    <div class="card"><img src="images/wreath.svg" alt="乾燥花圈"><h3>乾燥花圈</h3><p>NT$ 1,500</p></div>
    <div class="card"><img src="images/calla.svg" alt="白色海芋"><h3>白色海芋</h3><p>NT$ 1,100</p></div>
    <div class="card"><img src="images/wreath.svg" alt="迎賓花圈"><h3>迎賓花圈</h3><p>NT$ 1,800</p></div>
    <div class="card"><img src="images/rose.svg" alt="生日花束"><h3>生日花束</h3><p>NT$ 1,600</p></div>
  </div>
</div>`,
    css: `/* 1. 最外層：左邊類別，右邊商品 */
.shop {
  display: grid;
  grid-template-columns: 180px 1fr;
  align-items: start;
  gap: 32px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px;
}

/* 2. 類別：上下排 */
.kinds {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

/* 3. 商品：一排三個 */
.goods {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.card img {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}

/* 4. 手機 */
@media (max-width: 700px) {
  .shop {
    grid-template-columns: 1fr;  /* 變一欄，類別自然在上面 */
    gap: 16px;
    padding: 16px;
  }

  .kinds {
    flex-direction: row;         /* 類別變一排 */
  }

  .goods {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
}`,
    look: `.kinds a { padding: 8px 16px; border-radius: 10px; }
.kinds .now { background: white; color: black; font-weight: 700; }
.card img { border-radius: 12px; }
.card h3 { margin-top: 10px; }
.card p { color: #bbbbbb; }`,
    knobs: [
      ['.shop', 'grid-template-columns', ['120px 1fr', '180px 1fr', '1fr 180px']],
      ['.goods', 'grid-template-columns', ['repeat(2, 1fr)', 'repeat(3, 1fr)', 'repeat(4, 1fr)']],
      ['@.goods', 'grid-template-columns', ['1fr', 'repeat(2, 1fr)', 'repeat(3, 1fr)']],
    ],
    edit: [
      '先排最外層，再排裡面，一次只處理一層',
      '類別很多，手機放不下：在 @media 的 .kinds 加上 overflow-x: auto',
    ],
    errors: [
      ['商品跑到類別下面', '.shop 裡面只能有兩個東西：.kinds 和 .goods'],
      ['手機上類別和商品還是左右排', '@media 裡忘了把 .shop 改成 1fr'],
    ],
  },
  {
    id: 'zigzag',
    stage: 6,
    title: '照片和文字左右交錯',
    need: '第一段照片在左，第二段照片在右，一段一段交錯。',
    who: '每一段 .part',
    how: '分兩欄，第偶數段用 order 把照片換到後面',
    phone: '全部變成照片在上、文字在下',
    use: '品牌介紹、課程特色',
    thumb: '6 5 38 24 2 50 11 28 5 3 50 20 38 3 2 52 35 38 24 2 6 41 28 5 3 6 50 38 3 2',
    html: `<div class="parts">
  <section class="part">
    <img src="images/rose.svg" alt="玫瑰花束">
    <div><h2>選花</h2><p>從當季的花開始，學會看新鮮度。</p></div>
  </section>
  <section class="part">
    <img src="images/calla.svg" alt="海芋">
    <div><h2>配色</h2><p>同色系最容易上手，再加一點對比。</p></div>
  </section>
  <section class="part">
    <img src="images/wreath.svg" alt="花圈">
    <div><h2>完成</h2><p>包裝好帶回家，照片也拍好了。</p></div>
  </section>
</div>`,
    css: `.parts {
  display: grid;
  gap: 48px;
  max-width: 900px;
  margin: 0 auto;
  padding: 32px 24px;
}

.part {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 48px;
}

.part img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

/* even 是第 2、4、6 段 */
.part:nth-child(even) img {
  order: 1;              /* 照片排到文字後面 */
}

@media (max-width: 700px) {
  .part {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .part:nth-child(even) img {
    order: 0;            /* 照片回到上面 */
  }
}`,
    look: `.part img { border-radius: 16px; }
h2 { font-size: 30px; margin-bottom: 8px; }
p { color: #bbbbbb; }`,
    knobs: [
      ['.part', 'grid-template-columns', ['1fr 1fr', '2fr 1fr', '1fr 2fr']],
      ['.part:nth-child(even) img', 'order', ['0', '1']],
      ['.parts', 'gap', ['16px', '48px', '120px']],
    ],
    edit: [
      '第一段就想讓照片在右邊：even 改成 odd',
    ],
    errors: [
      ['手機上有的照片在上，有的在下', '@media 裡忘了把 order 改回 0'],
      ['even 算錯段', 'nth-child 會把同一層的全部東西都算進去，包含標題'],
    ],
  },
  {
    id: 'form',
    stage: 6,
    title: '兩欄的報名表單',
    need: '姓名和電話並排，備註和按鈕占滿一整排。',
    who: '表單 .form，每個欄位 label',
    how: '表單分兩欄，要占滿的加上 .wide',
    phone: '全部變一欄',
    use: '報名、聯絡、訂購',
    thumb: '8 6 36 4 2 52 6 36 4 2 8 12 36 9 1 52 12 36 9 1 8 26 30 4 2 8 32 80 14 1 8 50 80 9 3',
    html: `<form class="form">
  <label>姓名 <input></label>
  <label>電話 <input type="tel"></label>
  <label>日期 <input></label>
  <label>人數 <input></label>
  <label class="wide">備註 <textarea rows="3"></textarea></label>
  <button class="wide" type="button">送出</button>
</form>`,
    css: `.form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  max-width: 640px;
  margin: 0 auto;
  padding: 32px 20px;
}

label {
  display: grid;        /* 文字在上，輸入框在下 */
  gap: 6px;
}

input, textarea {
  width: 100%;
}

.wide {
  grid-column: 1 / -1;  /* 從第一條線到最後一條線 */
}

@media (max-width: 700px) {
  .form {
    grid-template-columns: 1fr;
  }
}`,
    look: `input, textarea { border: 1px solid #666666; border-radius: 10px; padding: 10px 12px; background: #1c1c1c; }
button { background: white; color: black; font-weight: 700; }`,
    knobs: [
      ['.form', 'grid-template-columns', ['1fr', '1fr 1fr', '2fr 1fr']],
      ['.form', 'gap', ['8px', '20px', '40px']],
      ['label', 'gap', ['0', '6px', '16px']],
    ],
    edit: [
      '哪一個要占滿一排，就在 HTML 幫它加 class="wide"',
      '輸入框的字至少 16px，iPhone 才不會自動放大畫面',
    ],
    errors: [
      ['輸入框凸出去', '少了 width: 100% 或 box-sizing: border-box'],
      ['按鈕只占一半', '.wide 少了 grid-column: 1 / -1'],
    ],
  },
  {
    id: 'foot',
    stage: 6,
    title: '三欄頁尾',
    need: '左邊是店名和介紹，比較寬，右邊兩欄放連結。',
    who: '頁尾 .foot，裡面每一欄 .col',
    how: '2fr 1fr 1fr，第一欄是其他的兩倍',
    phone: '店名占滿一排，兩欄連結並排',
    use: '每一頁的最下面',
    thumb: '4 6 88 52 1 10 14 24 7 3 10 26 30 3 2 10 32 26 3 2 52 14 12 4 3 52 23 14 3 2 52 30 14 3 2 74 14 12 4 3 74 23 14 3 2 74 30 14 3 2',
    html: `<footer class="foot">
  <div class="col about">
    <h2>小花店</h2>
    <p>每週三到週日，早上十點開始。</p>
  </div>
  <div class="col">
    <h3>花禮</h3>
    <a href="#">花束</a>
    <a href="#">盆花</a>
  </div>
  <div class="col">
    <h3>課程</h3>
    <a href="#">單堂</a>
    <a href="#">四堂</a>
  </div>
</footer>`,
    css: `.foot {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 40px;
  padding: 48px 32px;
}

.col {
  display: grid;
  align-content: start;  /* 內容靠上，不要被拉開 */
  gap: 10px;
}

@media (max-width: 700px) {
  .foot {
    grid-template-columns: 1fr 1fr;
    gap: 32px 20px;
    padding: 32px 20px;
  }

  .about {
    grid-column: 1 / -1;
  }
}`,
    look: `.foot { background: #1c1c1c; }
.col p, .col a { color: #bbbbbb; }`,
    knobs: [
      ['.foot', 'grid-template-columns', ['1fr 1fr 1fr', '2fr 1fr 1fr', '4fr 1fr 1fr']],
      ['.col', 'align-content', ['start', 'center', 'space-between']],
      ['.col', 'gap', ['0', '10px', '24px']],
    ],
    edit: [
      '多一欄：HTML 加一個 .col，欄數改成 2fr 1fr 1fr 1fr',
    ],
    errors: [
      ['每一欄的字被上下拉開', '少了 align-content: start'],
      ['內容太少，頁尾沒有在最下面', '整頁用 min-height: 100vh，中間那列寫 1fr，看「用名字排整頁骨架」'],
    ],
  },
];
