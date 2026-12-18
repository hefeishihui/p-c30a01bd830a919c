(function () {
  const HC = window.HC;
  const { icon, offices, services, news } = HC;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Toast */
  function toast(msg, iconName = 'check') {
    const wrap = $('#hcToast');
    const el = document.createElement('div');
    el.className = 'hc-toast-item';
    el.innerHTML = icon(iconName, 16) + '<span>' + esc(msg) + '</span>';
    wrap.appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 280); }, 2300);
  }

  /* ===== Modal ===== */
  const backdrop = $('#hcHomeModal');
  const modalEl = $('.hc-modal', backdrop);
  let lastFocus = null;
  function openModal({ title, sub = '', body = '', foot = '', size = '' }) {
    lastFocus = document.activeElement;
    modalEl.className = 'hc-modal' + (size ? ' ' + size : '');
    $('#hcModalTitle').textContent = title;
    const subEl = $('#hcModalSub');
    subEl.textContent = sub;
    subEl.style.display = sub ? '' : 'none';
    $('#hcModalBody').innerHTML = body;
    const footEl = $('#hcModalFoot');
    footEl.hidden = !foot;
    footEl.innerHTML = foot || '';
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    $('#hcModalBody').scrollTop = 0;
    setTimeout(() => { const c = $('.hc-modal-close', backdrop); if (c) c.focus({ preventScroll: true }); }, 40);
  }
  function closeModal() {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    if (!$('#mobileSheet').classList.contains('open')) document.body.classList.remove('no-scroll');
    activeSearchList = [];
    searchListOwner = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  backdrop.addEventListener('click', e => {
    if (e.target === backdrop || e.target.closest('[data-close-modal]')) { closeModal(); return; }
    const sr = e.target.closest('[data-search-idx]');
    if (sr) { const item = activeSearchList[Number(sr.dataset.searchIdx)]; if (item) item.action(); return; }
    const all = e.target.closest('[data-all-services]');
    if (all) { openAllServices(); return; }
    const sd = e.target.closest('[data-service-open]');
    if (sd) { openServiceModal(sd.dataset.serviceOpen); return; }
    const cs = e.target.closest('[data-consult-open]');
    if (cs) { openConsultModal({ service: cs.dataset.service || '', office: cs.dataset.office || 'beijing' }); return; }
    const hot = e.target.closest('[data-modal-search]');
    if (hot) { openSearchResults(hot.dataset.modalSearch); return; }
  });

  /* ===== Hero offices ===== */
  $('#heroOffices').innerHTML = offices.map(o =>
    `<a class="hero-office" href="#/workbench?office=${o.id}" title="进入汉宸${o.city}事务所工作台">${o.city}</a>`
  ).join('');

  /* ===== Services ===== */
  function renderServices() {
    const quick = services.slice(0, 7).map(s => `
      <button class="service-item" type="button" data-service="${s.id}" aria-label="${s.name}">
        <span class="service-icon">${icon(s.icon, 31, 1.65)}</span>
        <span class="service-name">${s.name}</span>
        <span class="service-short">${s.short}</span>
      </button>`).join('');
    const all = `
      <button class="service-item" type="button" data-all-services-btn aria-label="全部服务">
        <span class="service-icon">${icon('grid', 29, 1.65)}</span>
        <span class="service-name">全部服务</span>
        <span class="service-short">12 大专业领域</span>
      </button>`;
    $('#servicesGrid').innerHTML = quick + all;
  }
  function openServiceModal(id) {
    const s = services.find(x => x.id === id);
    if (!s) return;
    openModal({
      title: s.name,
      sub: '汉宸专业领域 · ' + s.short,
      body: `
        <div class="service-detail-top">
          <span class="service-detail-icon">${icon(s.icon, 30, 1.6)}</span>
          <div><h4>${s.name}</h4><p>${s.short}</p></div>
        </div>
        <p class="service-detail-desc">${s.desc}</p>
        <div class="detail-block-title">服务范围</div>
        <ul class="service-scope">${s.scope.map(item => `<li>${icon('check-circle', 16)}<span>${item}</span></li>`).join('')}</ul>
        <div class="detail-block-title">推荐律师</div>
        <div class="service-lawyers">${s.lawyers.map(l => `<span class="lawyer-chip"><span class="lawyer-avatar">${l.name[0]}</span><span><b>${l.name}</b><small>${l.office}事务所</small></span></span>`).join('')}</div>`,
      foot: `<button class="btn btn-outline" type="button" data-close-modal>关闭</button>
             <button class="btn btn-primary" type="button" data-consult-open data-service="${s.id}">${icon('calendar', 17)}预约该领域咨询</button>`
    });
  }
  function openAllServices() {
    openModal({
      title: '全部专业领域', sub: '汉宸十二大业务领域，覆盖企业与个人全生命周期', size: 'wide',
      body: `<div class="all-services-grid">${services.map(s => `
        <button class="all-service-btn" type="button" data-service-open="${s.id}">
          <span class="as-icon">${icon(s.icon, 21)}</span>
          <span style="min-width:0"><b>${s.name}</b><small>${s.short}</small></span>
          <span class="s-arrow">${icon('chevron-right', 17)}</span>
        </button>`).join('')}</div>`,
      foot: `<button class="btn btn-outline" type="button" data-close-modal>关闭</button>
             <button class="btn btn-primary" type="button" data-consult-open>${icon('calendar', 17)}预约法律咨询</button>`
    });
  }

  /* ===== Consult ===== */
  function openConsultModal({ office = 'beijing', service = '' } = {}) {
    const o = HC.officeById(office) || offices[0];
    const body = `
      <div class="consult-office-note" id="consultOfficeNote">${icon('map-pin', 17)}<span><b>汉宸${o.city}事务所</b> · ${o.address} · ${o.phone}</span></div>
      <form id="consultForm" novalidate>
        <div class="field-row">
          <div class="field"><label for="cfName">您的称呼<span class="req">*</span></label><input class="input" id="cfName" name="name" placeholder="请输入姓名" maxlength="20"></div>
          <div class="field"><label for="cfPhone">手机号码<span class="req">*</span></label><input class="input" id="cfPhone" name="phone" placeholder="用于顾问与您联系" maxlength="11" inputmode="tel"></div>
        </div>
        <div class="field-row">
          <div class="field"><label for="cfOffice">意向事务所</label>
            <select class="input" id="cfOffice" name="office">${offices.map(x => `<option value="${x.id}" ${x.id === o.id ? 'selected' : ''}>汉宸${x.city}事务所</option>`).join('')}</select>
          </div>
          <div class="field"><label for="cfService">咨询领域</label>
            <select class="input" id="cfService" name="service">
              <option value="">请选择（可稍后确认）</option>
              ${services.map(x => `<option value="${x.id}" ${x.id === service ? 'selected' : ''}>${x.name}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="field"><label for="cfDesc">简要描述您的问题</label><textarea class="input" id="cfDesc" name="desc" placeholder="例如：公司股权转让款逾期未付，希望了解诉讼与保全方案（选填）" maxlength="300"></textarea></div>
        <p class="field-hint">提交即表示同意汉宸律师顾问通过电话或短信与您联系，您的信息仅用于本次咨询安排。</p>
      </form>`;
    openModal({
      title: '预约法律咨询', sub: '专业顾问将在 1 个工作日内与您联系', body, size: 'narrow',
      foot: `<button class="btn btn-outline" type="button" data-close-modal>暂不预约</button>
             <button class="btn btn-primary" type="submit" form="consultForm">${icon('send', 16)}提交预约</button>`
    });
    const form = $('#consultForm');
    const officeSelect = $('#cfOffice');
    officeSelect.addEventListener('change', () => {
      const x = HC.officeById(officeSelect.value);
      $('#consultOfficeNote').innerHTML = `${icon('map-pin', 17)}<span><b>汉宸${x.city}事务所</b> · ${x.address} · ${x.phone}</span>`;
    });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const phone = String(fd.get('phone') || '').trim();
      if (name.length < 2) { toast('请填写您的姓名', 'info'); $('#cfName').focus(); return; }
      if (!/^1[3-9]\d{9}$/.test(phone)) { toast('请填写正确的 11 位手机号码', 'info'); $('#cfPhone').focus(); return; }
      const x = HC.officeById(fd.get('office'));
      const svc = services.find(s => s.id === fd.get('service'));
      const ref = 'HC' + String(Date.now()).slice(-6);
      $('#hcModalTitle').textContent = '预约已提交';
      $('#hcModalSub').textContent = '感谢您的信任，我们将尽快与您联系';
      $('#hcModalBody').innerHTML = `
        <div class="consult-success">
          <div class="consult-success-icon">${icon('check', 34, 2.2)}</div>
          <h4>${esc(name)}，您的预约已收到</h4>
          <p>已为您分配至<b>汉宸${x.city}事务所</b>${svc ? ' · ' + svc.name + '团队' : ''}，顾问将在 1 个工作日内通过 ${esc(phone.slice(0, 3))}****${esc(phone.slice(7))} 与您联系。</p>
          <div class="consult-ref">${icon('file-text', 15)}预约编号 ${ref}</div>
        </div>`;
      $('#hcModalFoot').innerHTML = `<button class="btn btn-primary" type="button" data-close-modal>完成</button>`;
    });
  }

  /* ===== News ===== */
  let newsCat = '全部';
  let newsExpanded = false;
  const newsCats = ['全部', '律所新闻', '专业洞察', '通知公告'];
  const newsDate = d => d.slice(5).replace('-', '.');
  const newsDateFull = d => d.replace(/-/g, '.');
  function renderNewsTabs() {
    $('#newsTabs').innerHTML = newsCats.map(c => {
      const count = c === '全部' ? news.length : news.filter(n => n.category === c).length;
      return `<button class="news-tab ${c === newsCat ? 'active' : ''}" type="button" role="tab" aria-selected="${c === newsCat}" data-news-cat="${c}">${c}<small>${count}</small></button>`;
    }).join('');
  }
  function renderNews() {
    const filtered = newsCat === '全部' ? news : news.filter(n => n.category === newsCat);
    const canExpand = filtered.length > 4;
    const items = newsExpanded ? filtered : filtered.slice(0, 4);
    const [featured, ...rest] = items;
    const moreBtn = $('#newsMoreBtn');
    moreBtn.style.visibility = canExpand ? 'visible' : 'hidden';
    moreBtn.classList.toggle('open', newsExpanded && canExpand);
    moreBtn.querySelector('span').textContent = newsExpanded && canExpand ? '收起' : '更多';
    const featureHtml = `
      <article class="news-feature" tabindex="0" role="button" data-news-open="${featured.id}" aria-label="${featured.title}">
        <div class="news-cover">
          <img src="${featured.cover}" alt="${featured.title}" loading="lazy">
          <span class="news-badge">${icon('newspaper', 13)}${featured.category}</span>
          <span class="news-date-chip">${newsDateFull(featured.date)}</span>
        </div>
        <div class="news-feature-body">
          <h3>${featured.title}</h3>
          <p>${featured.excerpt}</p>
          <div class="news-meta-row">
            <span>汉宸律师事务所 · 阅读约 ${featured.readTime}</span>
            <span class="read-more">阅读全文${icon('arrow-right', 15)}</span>
          </div>
        </div>
      </article>`;
    const sideHtml = rest.length ? `<div class="news-side">${rest.map(n => `
      <article class="news-compact" tabindex="0" role="button" data-news-open="${n.id}" aria-label="${n.title}">
        <div class="news-thumb"><img src="${n.cover}" alt="${n.title}" loading="lazy"></div>
        <div class="news-compact-body">
          <div class="news-compact-meta"><span class="cat">${n.category}</span><span>${newsDateFull(n.date)}</span></div>
          <h3>${n.title}</h3>
          <p>${n.excerpt}</p>
        </div>
      </article>`).join('')}</div>` : '';
    $('#newsLayout').innerHTML = featureHtml + sideHtml;
  }
  function openNewsModal(id) {
    const n = news.find(x => x.id === id);
    if (!n) return;
    openModal({
      title: n.title, sub: `${n.category} · ${newsDateFull(n.date)} · 阅读约 ${n.readTime}`, size: 'wide',
      body: `
        <img class="article-cover" src="${n.cover}" alt="${n.title}">
        <div class="article-meta"><span class="pill pill-purple">${n.category}</span><span>汉宸律师事务所</span><span>·</span><span>${newsDateFull(n.date)}</span></div>
        <div class="article-content">${n.content.map(p => `<p>${p}</p>`).join('')}</div>
        <div class="article-end">本文为汉宸律师事务所原创内容，仅供一般参考，不构成正式法律意见。如需针对具体问题的法律建议，请联系我们的专业律师。</div>`,
      foot: `<button class="btn btn-outline" type="button" data-close-modal>关闭</button>
             <button class="btn btn-primary" type="button" data-consult-open>${icon('calendar', 17)}预约法律咨询</button>`
    });
  }
  $('#newsTabs').addEventListener('click', e => {
    const t = e.target.closest('[data-news-cat]');
    if (!t) return;
    newsCat = t.dataset.newsCat;
    newsExpanded = false;
    renderNewsTabs(); renderNews();
  });
  $('#newsMoreBtn').addEventListener('click', () => {
    newsExpanded = !newsExpanded;
    renderNews();
    if (!newsExpanded) $('#news').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  document.addEventListener('click', e => {
    const n = e.target.closest('[data-news-open]');
    if (n) openNewsModal(n.dataset.newsOpen);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && document.activeElement && document.activeElement.dataset && document.activeElement.dataset.newsOpen) {
      openNewsModal(document.activeElement.dataset.newsOpen);
    }
  });

  /* ===== Offices ===== */
  const skylineOpen = '<svg class="office-skyline" viewBox="0 0 400 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true">';
  const skylines = {
    beijing: `${skylineOpen}<g fill="currentColor" fill-opacity=".22"><rect x="0" y="72" width="26" height="38"/><rect x="28" y="54" width="18" height="56"/><rect x="48" y="66" width="28" height="44"/><rect x="78" y="80" width="24" height="30"/><path d="M128 79c8-7 19-11 34-13-13-4-24-13-29-25h50c-5 12-16 21-29 25 15 2 26 6 34 13l-8 7h-44z"/><rect x="143" y="86" width="38" height="24"/><rect x="238" y="62" width="18" height="48"/><path d="M258 110V48l9-14 9 14v62z"/><rect x="278" y="74" width="22" height="36"/><path d="M304 110V58c0-12 8-24 15-33 7 9 15 21 15 33v52z"/><rect x="338" y="66" width="18" height="44"/><rect x="360" y="82" width="40" height="28"/></g><g fill="none" stroke="currentColor" stroke-opacity=".3"><path d="M0 108h400"/><path d="M194 46v-9"/><path d="M170 79h82"/></g></svg>`,
    hefei: `${skylineOpen}<g fill="currentColor" fill-opacity=".22"><rect x="0" y="76" width="34" height="34"/><rect x="36" y="60" width="22" height="50"/><rect x="60" y="72" width="26" height="38"/><path d="M96 110V72c0-18 20-30 46-30s46 12 46 30v38h-8V74c0-13-16-23-38-23s-38 10-38 23v36z"/><rect x="112" y="55" width="6" height="22"/><rect x="166" y="55" width="6" height="22"/><rect x="208" y="68" width="20" height="42"/><rect x="232" y="56" width="14" height="54"/><rect x="274" y="58" width="5" height="52"/><circle cx="276.5" cy="46" r="13"/><path d="M275 33l1.5-23 1.5 23z"/><rect x="306" y="70" width="22" height="40"/><rect x="330" y="58" width="18" height="52"/><rect x="352" y="82" width="48" height="28"/></g><g fill="none" stroke="currentColor" stroke-opacity=".3"><path d="M0 108h400"/><path d="M216 62h90"/></g></svg>`,
    chengdu: `${skylineOpen}<path d="M0 76L46 46l30 20 40-36 44 42 38-24 42 34 38-20 46 34 36-22 40 30v6H0z" fill="currentColor" fill-opacity=".1"/><g fill="currentColor" fill-opacity=".22"><rect x="18" y="72" width="24" height="38"/><rect x="46" y="58" width="16" height="52"/><rect x="66" y="78" width="28" height="32"/><path d="M142 110V48l7-22 7 22v62z"/><rect x="172" y="68" width="24" height="42"/><rect x="200" y="52" width="18" height="58"/><rect x="222" y="74" width="28" height="36"/><path d="M262 92c18-4 38-15 54-32 14 14 38 25 78 32v18H262z"/><rect x="338" y="64" width="18" height="46"/><rect x="360" y="80" width="40" height="30"/></g><g fill="none" stroke="currentColor" stroke-opacity=".3"><path d="M0 108h400"/><path d="M156 48h-14"/></g></svg>`,
    wuhan: `${skylineOpen}<g fill="currentColor" fill-opacity=".22"><rect x="0" y="78" width="28" height="32"/><rect x="32" y="62" width="20" height="48"/><rect x="56" y="72" width="30" height="38"/><rect x="90" y="52" width="18" height="58"/><rect x="112" y="76" width="26" height="34"/><path d="M179 84h52l-7-10h-38z"/><path d="M176 74h58l-9-11h-40z"/><path d="M174 63h62l-10-12h-42z"/><path d="M194 51h22l2-12h-26z"/><path d="M211 39l1-14 1 14z"/><rect x="202" y="84" width="16" height="26"/><rect x="250" y="66" width="22" height="44"/><rect x="276" y="48" width="18" height="62"/><rect x="298" y="70" width="24" height="40"/><rect x="326" y="58" width="16" height="52"/><rect x="346" y="80" width="54" height="30"/></g><g fill="none" stroke="currentColor" stroke-opacity=".3"><path d="M0 106h400"/><path d="M0 98h148"/><path d="M150 98c18-14 40-14 58 0"/><path d="M248 98h152"/></g></svg>`,
    changsha: `${skylineOpen}<g fill="currentColor" fill-opacity=".22"><rect x="0" y="78" width="30" height="32"/><rect x="34" y="62" width="20" height="48"/><rect x="58" y="74" width="26" height="36"/><circle cx="132" cy="72" r="31" fill="none" stroke="currentColor" stroke-width="7" stroke-opacity=".2"/><circle cx="132" cy="72" r="17" fill="none" stroke="currentColor" stroke-width="4" stroke-opacity=".16"/><rect x="172" y="66" width="22" height="44"/><rect x="198" y="54" width="18" height="56"/><path d="M228 110V44h22v66z"/><path d="M228 44l11-14 11 14z"/><rect x="256" y="76" width="28" height="34"/><path d="M292 110V40h24v70z"/><path d="M297 40h14l-2-16h-10z"/><rect x="324" y="68" width="22" height="42"/><rect x="350" y="82" width="50" height="28"/></g><g fill="none" stroke="currentColor" stroke-opacity=".3"><path d="M0 108h400"/><path d="M58 94h220"/></g></svg>`,
    suzhou: `${skylineOpen}<g fill="currentColor" fill-opacity=".22"><path d="M0 110V86h26V72h16v14h22V62h16v24h20V74h20v36z"/><path d="M28 94c9-8 19-12 29-12s20 4 29 12l-6 4H34z"/><rect x="116" y="76" width="24" height="34"/><rect x="144" y="64" width="18" height="46"/><path d="M210 110V66c0-28 23-49 54-49s54 21 54 49v44h-19V68c0-19-15-33-35-33s-35 14-35 33v42z"/><rect x="328" y="68" width="20" height="42"/><rect x="352" y="54" width="18" height="56"/><rect x="374" y="80" width="26" height="30"/></g><g fill="none" stroke="currentColor" stroke-opacity=".3"><path d="M0 108h400"/><path d="M238 36h52" stroke-width="4" stroke-linecap="round"/><path d="M0 98c22-10 46-10 68 0"/></g></svg>`
  };
  const officeGrads = {
    beijing: 'linear-gradient(135deg,#2c0d3f 0%,#5b1a7d 58%,#7c2ba3 100%)',
    hefei: 'linear-gradient(135deg,#291340 0%,#522283 58%,#6f33a0 100%)',
    chengdu: 'linear-gradient(135deg,#33103f 0%,#6b2178 58%,#8a3a8a 100%)',
    wuhan: 'linear-gradient(135deg,#221238 0%,#44257a 58%,#5f3d9c 100%)',
    changsha: 'linear-gradient(135deg,#31103c 0%,#70216e 58%,#8f3a80 100%)',
    suzhou: 'linear-gradient(135deg,#1f1638 0%,#3a2a74 58%,#55489a 100%)'
  };
  let pinnedOffice = 'beijing';
  let shownOffice = '';
  function renderOfficesMap() {
    const mapEl = $('#officesMap');
    const listEl = $('#officesMapList');
    if (!mapEl || !listEl) return;
    listEl.innerHTML = offices.map(o => `
      <button type="button" class="omc-row" data-map-office="${o.id}">
        <span class="omc-row-city">${o.city}<small>${o.district.split(' · ')[1] || o.district}</small></span>
        <span class="omc-row-sub">${o.lawyers} 位律师 · ${o.focus.slice(0, 2).join(' / ')}</span>
        <span class="omc-row-arrow">${icon('arrow-right', 15)}</span>
      </button>`).join('');
    focusOffice(pinnedOffice, false);
  }
  function focusOffice(id, scroll) {
    const mapCard = $('#officesMapCard');
    const geo = (window.HC_GEO || {})[id];
    if (!mapCard || !geo) return;
    $$('.omc-row', mapCard).forEach(r => r.classList.toggle('is-active', r.dataset.mapOffice === id));
    if (shownOffice !== id) {
      shownOffice = id;
      const canvas = $('#officesMap');
      if (canvas) canvas.innerHTML = HC.provinceMap(id, { uid: 'home' });
      const title = $('#omcMapTitle'), sub = $('#omcMapSub'), legend = $('#omcMapLegend');
      if (title) title.textContent = geo.title;
      if (sub) sub.textContent = id === 'beijing'
        ? '浅紫色为北京市域 · 深紫色为朝阳区，汉宸总部所在地'
        : `浅紫色为${geo.provFull} · 深紫色为${geo.area}，汉宸${geo.city}事务所所在地`;
      if (legend) legend.innerHTML = `<span class="pm-legend"><i class="pm-sw-prov"></i>${geo.provFull}</span><span class="pm-legend"><i class="pm-sw-city"></i>${geo.area}</span>`;
    }
    if (!scroll) return;
    const card = document.getElementById('office-' + id);
    if (!card) return;
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    $$('.office-card.flash').forEach(c => c.classList.remove('flash'));
    void card.offsetWidth;
    card.classList.add('flash');
  }
  document.addEventListener('click', e => {
    const m = e.target.closest('[data-map-office]');
    if (!m) return;
    pinnedOffice = m.dataset.mapOffice;
    focusOffice(pinnedOffice, true);
  });
  document.addEventListener('mouseover', e => {
    const m = e.target.closest('[data-map-office]');
    if (m) focusOffice(m.dataset.mapOffice, false);
  });
  document.addEventListener('mouseout', e => {
    const m = e.target.closest('[data-map-office]');
    if (m && !m.contains(e.relatedTarget)) focusOffice(pinnedOffice, false);
  });
  function renderOffices() {
    $('#officesGrid').innerHTML = offices.map(o => `
      <article class="office-card" id="office-${o.id}">
        <div class="office-cover" style="--office-grad:${officeGrads[o.id]}">
          ${skylines[o.id]}
          <span class="office-watermark">${o.city}</span>
          <div class="office-cover-top">
            <span class="office-tag">${icon('map-pin', 12)}${o.tag}</span>
            <span class="office-founded">${o.founded} 年设立</span>
          </div>
          <div class="office-title"><h3>${o.city}</h3><span>事务所</span></div>
        </div>
        <div class="office-body">
          <div class="office-district">${icon('map-pin', 15)}${o.district}</div>
          <p class="office-address">${o.address}</p>
          <div class="office-info">
            <div><small>事务所主任</small><b>${o.director} · ${o.directorTitle}</b></div>
            <div><small>专业团队</small><b>${o.lawyers} 人</b></div>
            <div><small>联系电话</small><b>${o.phone}</b></div>
          </div>
          <div class="office-tags">${o.focus.map(f => `<span class="pill pill-purple">${f}</span>`).join('')}</div>
          <div class="office-actions">
            <a class="btn btn-primary" href="#/workbench?office=${o.id}">${icon('layout', 16)}进入${o.city}工作台</a>
            <button class="office-book" type="button" data-book-office="${o.id}">预约到所</button>
          </div>
        </div>
      </article>`).join('');
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-book-office]');
    if (b) openConsultModal({ office: b.dataset.bookOffice });
  });

  /* ===== Search ===== */
  let searchIndex = [];
  function buildSearchIndex() {
    const list = [];
    services.forEach(s => list.push({ type: '专业领域', icon: s.icon, title: s.name, sub: s.short + ' · ' + s.scope.slice(0, 2).join(' / '), key: [s.name, s.short, s.desc, ...s.scope].join(' ').toLowerCase(), action: () => openServiceModal(s.id) }));
    const seenLawyers = new Set();
    services.forEach(s => s.lawyers.forEach(l => {
      if (seenLawyers.has(l.name + l.office)) return; seenLawyers.add(l.name + l.office);
      list.push({ type: '律师团队', icon: 'user', title: l.name + ' 律师', sub: `汉宸${l.office}事务所 · ${s.name}`, key: [l.name, l.office, s.name].join(' ').toLowerCase(), action: () => openServiceModal(s.id) });
    }));
    offices.forEach(o => list.push({ type: '六地事务所', icon: 'building', title: `汉宸${o.city}事务所`, sub: `${o.district} · ${o.focus.join(' / ')}`, key: [o.city, o.en, o.district, o.address, o.director, o.focus.join(' '), o.intro].join(' ').toLowerCase(), action: () => { window.location.hash = '#/workbench?office=' + o.id; } }));
    news.forEach(n => list.push({ type: '汉宸动态', icon: 'newspaper', title: n.title, sub: n.category + ' · ' + n.excerpt, key: [n.title, n.category, n.excerpt, n.content.join(' ')].join(' ').toLowerCase(), action: () => openNewsModal(n.id) }));
    searchIndex = list;
  }
  function matchItems(q) {
    const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return searchIndex.map((item, idx) => ({ item, idx })).filter(({ item }) => {
      const hay = (item.title + ' ' + item.sub + ' ' + item.key).toLowerCase();
      return terms.every(t => hay.includes(t));
    }).map(x => ({ ...x.item, index: x.idx }));
  }
  let activeSearchList = [];
  let searchListOwner = '';
  const sugg = $('#searchSuggest');
  const searchInput = $('#heroSearchInput');
  function renderSuggest(q, forceHot) {
    const query = q.trim();
    if (!query) {
      if (!forceHot) { sugg.hidden = true; return; }
      activeSearchList = ['股权纠纷', '刑事辩护', '知识产权', '数据合规', '成都事务所'].map(k => ({ type: '热门搜索', icon: 'trending-up', title: k, sub: '点击查看相关结果', action: () => openSearchResults(k) }));
      sugg.innerHTML = `<div class="suggest-group">热门搜索</div>` + activeSearchList.map((item, i) => suggestRow(item, i)).join('');
      sugg.hidden = false; return;
    }
    const results = matchItems(query);
    activeSearchList = results.slice(0, 6);
    if (!results.length) {
      sugg.innerHTML = `<div class="suggest-empty">未找到与“<b>${esc(query)}</b>”直接相关的内容<br>按 Enter 查看完整搜索结果，或换个关键词试试</div>`;
      sugg.hidden = false; return;
    }
    let html = '', lastType = '';
    activeSearchList.forEach((item, i) => {
      if (item.type !== lastType) { html += `<div class="suggest-group">${item.type}</div>`; lastType = item.type; }
      html += suggestRow(item, i);
    });
    html += `<div class="suggest-foot"><button type="button" class="suggest-item" data-suggest-all><span class="s-icon">${icon('search', 17)}</span><span class="s-text"><b>查看“${esc(query)}”的全部 ${results.length} 条结果</b></span><span class="s-arrow">${icon('arrow-right', 15)}</span></button></div>`;
    sugg.innerHTML = html; sugg.hidden = false;
  }
  function suggestRow(item, i) {
    return `<button type="button" class="suggest-item" data-suggest-idx="${i}"><span class="s-icon">${icon(item.icon, 17)}</span><span class="s-text"><b>${esc(item.title)}</b><small>${esc(item.sub)}</small></span><span class="s-arrow">${icon('chevron-right', 15)}</span></button>`;
  }
  sugg.addEventListener('mousedown', e => e.preventDefault());
  sugg.addEventListener('click', e => {
    const allBtn = e.target.closest('[data-suggest-all]');
    if (allBtn) { openSearchResults(searchInput.value.trim()); return; }
    const row = e.target.closest('[data-suggest-idx]');
    if (row) {
      const item = activeSearchList[Number(row.dataset.suggestIdx)];
      sugg.hidden = true;
      if (item) item.action();
    }
  });
  searchInput.addEventListener('input', () => renderSuggest(searchInput.value, false));
  searchInput.addEventListener('focus', () => { if (searchInput.value.trim() || true) renderSuggest(searchInput.value, true); });
  document.addEventListener('click', e => {
    if (!e.target.closest('.hero-search')) sugg.hidden = true;
  });
  function openSearchResults(q) {
    const query = (q || '').trim();
    sugg.hidden = true;
    if (!query) { toast('请输入搜索关键词', 'info'); searchInput.focus(); return; }
    const results = matchItems(query);
    activeSearchList = results;
    searchListOwner = 'modal';
    let body;
    if (!results.length) {
      body = `<div class="search-empty"><span class="se-icon">${icon('search', 28)}</span><h4>未找到与“${esc(query)}”相关的内容</h4><p>您可以尝试更简短的关键词，或直接预约法律咨询</p>
        <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin-top:16px">
          ${['刑事辩护', '股权纠纷', '数据合规', '知识产权', '成都事务所'].map(k => `<button class="btn btn-ghost btn-sm" type="button" data-modal-search="${k}">${k}</button>`).join('')}
        </div></div>`;
    } else {
      let html = '', lastType = '';
      results.forEach((item, i) => {
        if (item.type !== lastType) { if (lastType) html += '</div>'; html += `<div class="search-result-group"><h4>${item.type}</h4>`; lastType = item.type; }
        html += `<button class="search-result-item" type="button" data-search-idx="${i}"><span class="s-icon">${icon(item.icon, 18)}</span><span style="min-width:0"><b>${esc(item.title)}</b><small>${esc(item.sub)}</small></span><span class="s-arrow">${icon('chevron-right', 16)}</span></button>`;
      });
      html += '</div>';
      body = html;
    }
    openModal({
      title: `搜索“${query}”`, sub: results.length ? `共找到 ${results.length} 条相关内容` : '暂无直接匹配结果', body,
      foot: `<button class="btn btn-primary" type="button" data-close-modal>完成</button>`
    });
    if (!results.length) { /* delegate hot buttons through [data-modal-search] */ }
  }
  $('#heroSearch').addEventListener('submit', e => { e.preventDefault(); openSearchResults(searchInput.value); });
  $$('[data-search]').forEach(b => b.addEventListener('click', () => { searchInput.value = b.dataset.search; openSearchResults(b.dataset.search); }));
  $('#headerSearchBtn').addEventListener('click', () => {
    closeMobileSheet();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => { searchInput.focus({ preventScroll: true }); renderSuggest(searchInput.value, true); }, 260);
  });

  /* ===== Mobile sheet ===== */
  const sheet = $('#mobileSheet');
  function openMobileSheet() { sheet.classList.add('open'); sheet.setAttribute('aria-hidden', 'false'); document.body.classList.add('no-scroll'); }
  function closeMobileSheet() { sheet.classList.remove('open'); sheet.setAttribute('aria-hidden', 'true'); if (!backdrop.classList.contains('open')) document.body.classList.remove('no-scroll'); }
  $('#mobileMenuBtn').addEventListener('click', openMobileSheet);
  $('#mobileSheetClose').addEventListener('click', closeMobileSheet);
  sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('[data-sheet-link]')) closeMobileSheet(); });
  $('#mobileConsultBtn').addEventListener('click', () => { closeMobileSheet(); openConsultModal({}); });
  $('#footerConsultBtn').addEventListener('click', () => openConsultModal({}));

  /* ===== Delegated global clicks ===== */
  document.addEventListener('click', e => {
    const svc = e.target.closest('[data-service]');
    if (svc) { openServiceModal(svc.dataset.service); return; }
    if (e.target.closest('[data-all-services-btn]')) { openAllServices(); return; }
    const fs = e.target.closest('[data-footer-service]');
    if (fs) { e.preventDefault(); openServiceModal(fs.dataset.footerService); }
  });

  /* ===== Header state / active nav ===== */
  const header = $('#siteHeader');
  const navIds = ['home', 'services', 'news', 'offices'];
  let ticking = false;
  function updateScroll() {
    ticking = false;
    header.classList.toggle('scrolled', window.scrollY > 24);
    let active = 'home';
    const line = window.innerHeight * 0.42;
    navIds.forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= line) active = id; });
    $$('.main-nav a').forEach(a => a.classList.toggle('active', a.dataset.nav === active));
    $$('.mobile-tabbar a[data-tab]').forEach(a => a.classList.toggle('active', a.dataset.tab === active));
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(updateScroll); } }, { passive: true });

  /* ===== Reveal on scroll ===== */
  function initReveal() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    els.forEach(el => io.observe(el));
  }

  /* ===== ESC & scroll lock cleanup ===== */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (backdrop.classList.contains('open')) closeModal();
      else if (sheet.classList.contains('open')) closeMobileSheet();
    }
  });

  /* ===== Init ===== */
  HC.hydrateIcons();
  renderServices();
  renderNewsTabs();
  renderNews();
  renderOffices();
  renderOfficesMap();
  buildSearchIndex();
  initReveal();
  updateScroll();
  document.querySelectorAll('.site-footer .footer-bottom span:first-child').forEach(el => {});
})();
