(function () {
  'use strict';
  const HC = window.HC;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const icon = (name, size = 18) => HC.icon(name, size);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hydrate = (root) => HC.hydrateIcons(root || document);

  /* ============================================================
     State & data
     ============================================================ */
  const OFFICE_IDS = HC.offices.map((o) => o.id);
  function initialOffice() {
    try {
      const m = /^#\/workbench(?:\?(.*))?$/.exec(location.hash || '');
      const q = new URLSearchParams(m ? (m[1] || '') : location.search).get('office');
      if (OFFICE_IDS.includes(q)) return q;
      const s = localStorage.getItem('hc_office');
      if (OFFICE_IDS.includes(s)) return s;
    } catch (e) { /* ignore */ }
    return 'beijing';
  }
  const state = {
    officeId: initialOffice(),
    view: 'overview',
    caseFilter: '全部',
    caseQuery: '',
    taskFilter: 'all',
    scheduleDay: 0,
    activeClientId: null
  };
  const store = {};
  HC.offices.forEach((o) => { store[o.id] = JSON.parse(JSON.stringify(o)); });
  const office = () => store[state.officeId];
  const officeMeta = () => HC.officeById(state.officeId);

  const VIEW_META = {
    overview: { crumb: '工作概览', title: '工作概览' },
    cases: { crumb: '案件管理', title: '案件管理' },
    schedule: { crumb: '日程任务', title: '日程任务' },
    docs: { crumb: '文书中心', title: '文书中心' },
    clients: { crumb: '客户管理', title: '客户管理' },
    billing: { crumb: '费用回款', title: '费用回款' },
    collab: { crumb: '六所协同', title: '六所协同' }
  };

  /* ============================================================
     Small helpers
     ============================================================ */
  function toast(msg, ic = 'check-circle') {
    const wrap = $('#hcToast');
    if (!wrap) return;
    const el = document.createElement('div');
    el.className = 'hc-toast-item';
    el.innerHTML = `${icon(ic, 17)}<span>${esc(msg)}</span>`;
    wrap.appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 280); }, 2400);
  }

  function todayISO() {
    const dt = HC.dateAfter(0);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  }
  function parseISO(iso) {
    const p = String(iso).split('-').map(Number);
    return new Date(p[0], (p[1] || 1) - 1, p[2] || 1, 12, 0, 0, 0);
  }
  function fmtWan(n) {
    const v = Math.round(Number(n) * 10) / 10;
    return '¥' + v.toLocaleString('zh-CN') + ' 万';
  }
  function statusPill(status) {
    if (status === '已结案') return '<span class="pill pill-green">已结案</span>';
    if (status === '待开庭') return '<span class="pill pill-gold">待开庭</span>';
    return '<span class="pill pill-purple">进行中</span>';
  }
  function priorityPill(p) {
    if (p === '紧急') return '<span class="pill pill-red">紧急</span>';
    if (p === '高') return '<span class="pill pill-orange">高</span>';
    return '<span class="pill pill-gray">普通</span>';
  }
  function dueClass(n) {
    if (n < 0) return 'is-over';
    if (n <= 1) return 'is-soon';
    return '';
  }
  function dueLabel(n) {
    if (n < 0) return `已逾期 ${Math.abs(n)} 天`;
    if (n === 0) return '今天';
    if (n === 1) return '明天';
    return HC.fmtMD(n, false);
  }
  function schedTone(type) {
    if (type === '开庭' || type === '听证') return 'red';
    if (type === '会议' || type === '研讨' || type === '评审') return 'purple';
    if (type === '会见' || type === '拜访') return 'blue';
    if (type === '签约') return 'gold';
    return 'green';
  }
  function emptyHTML(ic, title, desc) {
    return `<div class="wb-empty"><span class="ic">${icon(ic, 24)}</span><b>${esc(title)}</b>${esc(desc || '')}</div>`;
  }

  /* ============================================================
     Popovers / modal / sheet
     ============================================================ */
  function setPop(menuSel, btnSel, open) {
    const menu = $(menuSel), btn = $(btnSel);
    if (menu) menu.hidden = !open;
    if (btn) {
      btn.classList.toggle('is-open', !!open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
  }
  function closePopovers() {
    setPop('#cityMenu', '#cityBtn', false);
    setPop('#wbNewMenu', '#wbNewBtn', false);
    setPop('#wbNotifPanel', '#wbBellBtn', false);
  }
  function togglePop(menuSel, btnSel) {
    const menu = $(menuSel);
    if (!menu) return;
    const willOpen = menu.hidden;
    closePopovers();
    if (willOpen) setPop(menuSel, btnSel, true);
  }
  function syncScrollLock() {
    const locked = $('#wbModal').classList.contains('open') || $('#wbSheetBackdrop').classList.contains('open');
    document.body.classList.toggle('no-scroll', locked);
  }
  function openWbModal(opts) {
    const bd = $('#wbModal');
    const modal = $('.hc-modal', bd);
    modal.className = 'hc-modal' + (opts.size ? ' ' + opts.size : '');
    $('#wbModalTitle').textContent = opts.title || '';
    const sub = $('#wbModalSub');
    sub.textContent = opts.sub || ''; sub.hidden = !opts.sub;
    $('#wbModalBody').innerHTML = opts.body || '';
    const foot = $('#wbModalFoot');
    foot.innerHTML = opts.foot || ''; foot.hidden = !opts.foot;
    bd.classList.add('open'); bd.setAttribute('aria-hidden', 'false');
    hydrate(bd);
    syncScrollLock();
    const bodyEl = $('#wbModalBody'); if (bodyEl) bodyEl.scrollTop = 0;
  }
  function closeWbModal() {
    const bd = $('#wbModal');
    if (!bd || !bd.classList.contains('open')) return;
    bd.classList.remove('open'); bd.setAttribute('aria-hidden', 'true');
    syncScrollLock();
  }
  function openSheet(opts) {
    const bd = $('#wbSheetBackdrop');
    $('#wbSheetTitle').textContent = opts.title || '';
    const sub = $('#wbSheetSub'); sub.textContent = opts.sub || ''; sub.hidden = !opts.sub;
    const body = $('#wbSheetBody'); body.innerHTML = opts.body || ''; body.scrollTop = 0;
    const foot = $('#wbSheetFoot'); foot.innerHTML = opts.foot || ''; foot.hidden = !opts.foot;
    bd.classList.add('open'); bd.setAttribute('aria-hidden', 'false');
    hydrate(bd);
    syncScrollLock();
  }
  function closeSheet() {
    const bd = $('#wbSheetBackdrop');
    if (!bd || !bd.classList.contains('open')) return;
    bd.classList.remove('open'); bd.setAttribute('aria-hidden', 'true');
    syncScrollLock();
  }
  function openSidebar() {
    $('#wbSidebar').classList.add('open');
    $('#wbSidebarBackdrop').classList.add('open');
  }
  function closeSidebar() {
    $('#wbSidebar').classList.remove('open');
    $('#wbSidebarBackdrop').classList.remove('open');
  }

  /* ============================================================
     Topbar
     ============================================================ */
  function renderTopbar() {
    const meta = officeMeta(), d = office();
    const crumb = VIEW_META[state.view] || VIEW_META.overview;
    $('#cityName').textContent = meta.city;
    $('#topbarCrumb').textContent = crumb.crumb;
    document.title = `${meta.city}事务所 · ${crumb.title}｜汉宸律师事务所`;

    $('#cityMenu').innerHTML = `
      <div class="wb-city-menu-head"><span>切换事务所</span><span>全国六所 · 数据实时联动</span></div>
      ${HC.offices.map((o) => {
        const active = o.id === state.officeId;
        const od = store[o.id];
        return `<button type="button" class="wb-city-item${active ? ' is-active' : ''}" data-city="${o.id}" role="option" aria-selected="${active}">
          <span class="wb-city-seal">${esc(o.city.slice(0, 1))}</span>
          <span class="wb-city-info"><b>${esc(o.city)}<em>事务所</em></b><small>${esc(o.district)} · 主任 ${esc(o.director)} · ${od.lawyers} 位律师</small></span>
          <span class="wb-city-check">${active ? icon('check', 17) : icon('arrow-up-right', 15)}</span>
        </button>`;
      }).join('')}
      <div class="wb-city-menu-foot">${icon('refresh-cw', 14)}<span>切换后，案件、日程、文书、客户与回款数据将同步更新</span></div>`;

    const notes = d.notifications || [];
    const unread = notes.filter((n) => n.unread).length;
    const dot = $('#bellDot');
    dot.hidden = unread === 0;
    dot.textContent = unread > 9 ? '9+' : String(unread);
    $('#wbNotifPanel').innerHTML = `
      <div class="wb-notif-head"><b>消息通知 · ${esc(meta.city)}</b>${unread ? '<button type="button" data-notif-read-all>全部已读</button>' : '<span class="wb-notif-quiet">已全部阅读</span>'}</div>
      ${notes.length ? notes.map((n) => `<button type="button" class="wb-notif-item${n.unread ? ' unread' : ''}" data-notif-id="${esc(n.id)}">
        <span class="wb-notif-dot"></span>
        <span class="wb-notif-main"><b>${esc(n.title)}</b><p>${esc(n.text)}</p><small>${esc(n.time)}</small></span>
      </button>`).join('') : '<div class="wb-notif-empty">暂无通知</div>'}`;

    hydrate($('#wbTopbar'));
  }

  /* ============================================================
     Sidebar & mobile nav
     ============================================================ */
  function sideCounts() {
    const d = office();
    return {
      cases: d.cases.filter((c) => c.status !== '已结案').length,
      todos: d.todos.filter((t) => !t.done).length,
      docs: d.documents.filter((x) => x.status === '待审阅').length,
      clients: d.clients.length,
      overdue: d.invoices.filter((i) => i.paid < i.amount && i.dueInDays < 0).length
    };
  }
  function renderSidebar() {
    const d = office(), meta = officeMeta(), c = sideCounts();
    const nav = [
      { id: 'overview', label: '工作概览', icon: 'layout' },
      { id: 'cases', label: '案件管理', icon: 'briefcase', count: c.cases },
      { id: 'schedule', label: '日程任务', icon: 'calendar', count: c.todos },
      { id: 'docs', label: '文书中心', icon: 'file-text', count: c.docs || null },
      { id: 'clients', label: '客户管理', icon: 'users', count: c.clients },
      { id: 'billing', label: '费用回款', icon: 'wallet', count: c.overdue || null, alert: c.overdue > 0 },
      { id: 'collab', label: '六所协同', icon: 'network' }
    ];
    const tools = [
      { id: 'fee', label: '诉讼费估算', icon: 'calculator' },
      { id: 'deadline', label: '期限计算', icon: 'clock' },
      { id: 'conflict', label: '利益冲突检索', icon: 'shield-alert' },
      { id: 'contract', label: '合同审查清单', icon: 'clipboard' }
    ];
    $('#wbSidebar').innerHTML = `
      <div class="wb-side-office">
        <span class="wb-side-kicker"><i></i>当前事务所</span>
        <div class="wb-side-city">汉宸 · ${esc(meta.city)}<small>事务所</small></div>
        <p class="wb-side-addr">${esc(meta.district)}<br>${esc(meta.address)}</p>
        <div class="wb-side-stats">
          <div><b>${esc(meta.director)}</b><small>${esc(meta.directorTitle)}</small></div>
          <div><b>${meta.lawyers}<em>位</em></b><small>执业律师</small></div>
        </div>
      </div>
      <div class="wb-side-scroll">
        <div class="wb-side-label">工作空间</div>
        ${nav.map((n) => `<button type="button" class="wb-nav-item${state.view === n.id ? ' active' : ''}" data-view="${n.id}">
          <span class="wb-nav-ic" data-icon="${n.icon}" data-size="18"></span><span>${n.label}</span>
          ${n.count ? `<em class="wb-nav-count${n.alert ? ' alert' : ''}">${n.count}</em>` : ''}
        </button>`).join('')}
        <div class="wb-side-label">协同工具</div>
        ${tools.map((t) => `<button type="button" class="wb-tool-link" data-tool="${t.id}">
          <span data-icon="${t.icon}" data-size="16"></span><span>${t.label}</span><span data-icon="chevron-right" data-size="13"></span>
        </button>`).join('')}
      </div>
      <div class="wb-side-foot">
        <span>汉宸 · 一站式法律服务协同平台</span>
        <a href="#home">${icon('arrow-right', 13)}<span style="transform:rotate(180deg);display:inline-flex">${icon('arrow-right', 13)}</span>返回律所主页</a>
      </div>`;
    hydrate($('#wbSidebar'));
  }
  function renderMobileNav() {
    const nav = $('#wbMobileNav');
    const item = (view, label, ic) => `<button type="button" class="wb-mnav-btn${state.view === view ? ' active' : ''}" data-view="${view}">
      <span data-icon="${ic}" data-size="20"></span><span>${label}</span></button>`;
    nav.innerHTML = `
      ${item('overview', '概览', 'layout')}
      ${item('cases', '案件', 'briefcase')}
      <button type="button" class="wb-mnav-btn wb-mnav-fab" data-new="case" aria-label="新建事项">
        <span class="wb-mnav-fab-ic" data-icon="plus" data-size="21"></span><span>新建</span>
      </button>
      ${item('schedule', '日程', 'calendar')}
      <button type="button" class="wb-mnav-btn" data-mnav-more aria-label="更多功能">
        <span data-icon="menu" data-size="20"></span><span>更多</span>
      </button>`;
    hydrate(nav);
  }

  /* ============================================================
     Shared row renderers
     ============================================================ */
  function agendaRow(s) {
    const tone = schedTone(s.type);
    return `<div class="wb-agenda-item">
      <div class="wa-time">${esc(s.time)}<small>${esc(s.duration || '')}</small></div>
      <span class="wa-bar ${tone}"></span>
      <div class="wa-main"><b>${esc(s.title)}</b><p>${icon('map-pin', 13)}<span>${esc(s.place)}</span></p></div>
      <div class="wa-side">
        <span class="pill pill-${tone}">${esc(s.type)}</span>
        ${s.caseId ? `<button type="button" class="wb-mini-btn" data-case="${esc(s.caseId)}">关联案件 ${icon('chevron-right', 12)}</button>` : ''}
      </div>
    </div>`;
  }
  function todoRow(t) {
    return `<label class="wb-todo${t.done ? ' done' : ''}">
      <input type="checkbox" data-todo-toggle="${esc(t.id)}" ${t.done ? 'checked' : ''}>
      <span class="wt-main"><b>${esc(t.title)}</b>
        <span class="wt-meta">${priorityPill(t.priority)}<em class="${dueClass(t.dueInDays)}">${esc(dueLabel(t.dueInDays))}</em><span class="wt-tag">${esc(t.tag || '日常')}</span></span>
      </span>
    </label>`;
  }
  function overviewCaseRow(c) {
    return `<button type="button" class="wb-case-row" data-case="${esc(c.id)}">
      <div class="wc-main">
        <div class="wc-title"><b>${esc(c.title)}</b>${statusPill(c.status)}</div>
        <div class="wc-meta"><span>${esc(c.no)}</span><span>${esc(c.type)}</span><span>委托方：${esc(c.client)}</span><span>主办：${esc(c.lead)}</span></div>
        <div class="wc-prog-row"><span class="wb-progress${c.status === '已结案' ? ' gold' : ''}"><i style="width:${c.progress}%"></i></span><small>${c.progress}%</small></div>
      </div>
      <div class="wc-side">
        <span class="wc-due">${icon('clock', 13)}<span class="${dueClass(c.dueInDays)}">${esc(c.nextNode)} · ${esc(HC.dueLabel(c.dueInDays))}</span></span>
        <span class="wc-stage">${esc(c.stage)} · ${esc(c.amountText)}</span>
      </div>
    </button>`;
  }

  /* ============================================================
     Views
     ============================================================ */
  const TOOL_TILES = [
    { id: 'fee', icon: 'calculator', name: '诉讼费估算', desc: '按标的额分段速算' },
    { id: 'deadline', icon: 'clock', name: '期限计算', desc: '自然日 / 工作日推算' },
    { id: 'conflict', icon: 'shield-alert', name: '利益冲突检索', desc: '比对六所客户与案件' },
    { id: 'contract', icon: 'clipboard', name: '合同审查清单', desc: '分类型核对风险要点' }
  ];

  function viewOverview() {
    const d = office(), meta = officeMeta(), k = d.kpi;
    const pct = Math.min(100, Math.round((k.collection / k.target) * 100));
    const openCases = d.cases.filter((c) => c.status !== '已结案');
    const hearings = d.cases.filter((c) => c.status === '待开庭').length;
    const todaySched = d.schedules.filter((s) => s.dayOffset === 0).sort((a, b) => a.time.localeCompare(b.time));
    const pendingTodos = d.todos.filter((t) => !t.done);
    const urgent = pendingTodos.filter((t) => t.priority === '紧急').length;
    const doneTodos = d.todos.filter((t) => t.done).length;

    const kpiCards = [
      {
        label: '在办案件', value: String(k.openCases), unit: '件', delta: `${k.deltaCases} 本月`, tone: 'up', icon: 'briefcase', foot: `${hearings} 件待开庭 · 覆盖 ${new Set(d.cases.map((c) => c.type)).size} 个业务领域`
      },
      {
        label: '本月回款', value: '¥' + Number(k.collection).toLocaleString('zh-CN'), unit: '万', delta: `${pct}% 目标`, tone: pct >= 75 ? 'up' : 'gold', icon: 'wallet', foot: `月度目标 ¥${k.target} 万 · 差额 ¥${(Math.max(0, k.target - k.collection)).toFixed(1)} 万`
      },
      {
        label: '待办任务', value: String(pendingTodos.length), unit: '项', delta: urgent ? `${urgent} 项紧急` : '无紧急任务', tone: urgent ? 'down' : 'up', icon: 'check-square', foot: `已完成 ${doneTodos} 项 · 今日日程 ${todaySched.length} 项`
      },
      {
        label: '客户满意度', value: Number(k.satisfaction).toFixed(1), unit: '%', delta: '持续优良', tone: 'gold', icon: 'heart',
        foot: `${d.clients.length} 家重点客户 · 回访及时率 96%`
      }
    ];

    return `
      <header class="wb-masthead">
        <div class="wb-mast-main">
          <span class="wb-mast-kicker"><i></i>${esc(HC.todayText())} · 汉宸${esc(meta.city)}事务所</span>
          <h1>${esc(HC.greeting())}，李家宇律师</h1>
          <p class="wb-mast-brief">今日 <b>${todaySched.length}</b> 项日程安排，<b>${pendingTodos.length}</b> 项待办任务${urgent ? `（含 <em>${urgent}</em> 项紧急）` : ''}，本月回款进度 <b>${pct}%</b>。</p>
        </div>
        <div class="wb-mast-actions">
          <button type="button" class="btn btn-primary" data-go="schedule">${icon('calendar', 16)}查看今日日程</button>
          <button type="button" class="btn btn-outline" data-new="case">${icon('plus', 16)}新建案件</button>
          <button type="button" class="btn btn-ghost" data-go="docs">${icon('pen', 16)}生成文书</button>
        </div>
      </header>

      <section class="wb-kpis">
        ${kpiCards.map((c) => `<div class="wb-kpi">
          <div class="wb-kpi-top"><span class="wb-kpi-ic">${icon(c.icon, 19)}</span><span class="wb-kpi-delta ${c.tone}">${esc(c.delta)}</span></div>
          <div class="wb-kpi-label">${c.label}</div>
          <div class="wb-kpi-value">${c.value}<small>${c.unit}</small></div>
          <div class="wb-kpi-foot">${esc(c.foot)}</div>
        </div>`).join('')}
      </section>

      <section class="wb-grid-main">
        <div class="wb-card wb-ov-cases">
          <div class="wb-card-head">
            <div class="wb-card-title"><span class="ic">${icon('briefcase', 17)}</span><div><h3>重点案件</h3><small>${openCases.length} 件在办 · ${hearings} 件待开庭</small></div></div>
            <button type="button" class="wb-link" data-view="cases">全部案件 ${icon('arrow-right', 14)}</button>
          </div>
          <div>${d.cases.length ? d.cases.map(overviewCaseRow).join('') : emptyHTML('briefcase', '暂无案件', '点击右上角新建案件，开始办理')}</div>
        </div>

        <div class="wb-card wb-ov-todos">
          <div class="wb-card-head">
            <div class="wb-card-title"><span class="ic">${icon('check-square', 17)}</span><div><h3>待办清单</h3><small>${pendingTodos.length} 项待完成${urgent ? ` · ${urgent} 项紧急` : ''}</small></div></div>
            <button type="button" class="wb-link" data-view="schedule">全部任务 ${icon('arrow-right', 14)}</button>
          </div>
          <div>${d.todos.slice(0, 5).map(todoRow).join('')}</div>
          <form class="wb-quick-add" id="wbQuickTodoForm" autocomplete="off">
            <input type="text" id="wbQuickTodoInput" placeholder="快速添加待办，回车保存…" aria-label="快速添加待办" maxlength="60">
            <button type="submit" class="wb-quick-btn" aria-label="添加待办">${icon('plus', 17)}</button>
          </form>
        </div>

        <div class="wb-card wb-ov-agenda">
          <div class="wb-card-head">
            <div class="wb-card-title"><span class="ic">${icon('calendar', 17)}</span><div><h3>今日日程</h3><small>${esc(HC.fmtMD(0, true))} · ${todaySched.length} 项安排</small></div></div>
            <button type="button" class="wb-link" data-view="schedule">日程与任务 ${icon('arrow-right', 14)}</button>
          </div>
          <div>${todaySched.length ? todaySched.map(agendaRow).join('') : emptyHTML('calendar', '今日暂无日程安排', '可前往日程任务查看未来 7 天安排')}</div>
        </div>

        <div class="wb-card wb-ov-tools">
          <div class="wb-card-head">
            <div class="wb-card-title"><span class="ic">${icon('calculator', 17)}</span><div><h3>协同工具</h3><small>高频办案辅助 · 即开即用</small></div></div>
          </div>
          <div class="wb-tool-grid">
            ${TOOL_TILES.map((t) => `<button type="button" class="wb-tool-tile" data-tool="${t.id}">
              <span class="tt-ic">${icon(t.icon, 17)}</span><span><b>${t.name}</b><small>${t.desc}</small></span>
            </button>`).join('')}
          </div>
        </div>

        <div class="wb-card wb-ov-acts">
          <div class="wb-card-head">
            <div class="wb-card-title"><span class="ic">${icon('layers', 17)}</span><div><h3>协同动态</h3><small>${esc(meta.city)}事务所 · 实时更新</small></div></div>
          </div>
          <div class="wb-acts">${d.activities.map((a) => `<div class="wb-act"><span class="wb-act-dot ${esc(a.tone)}"></span><div><p><b>${esc(a.who)}</b> ${esc(a.text)}</p><small>${esc(a.time)}</small></div></div>`).join('')}</div>
        </div>
      </section>`;
  }

  /* ----- Cases ----- */
  function filteredCases() {
    const d = office();
    const q = state.caseQuery.trim().toLowerCase();
    return d.cases.filter((c) => {
      if (state.caseFilter !== '全部' && c.status !== state.caseFilter) return false;
      if (!q) return true;
      return [c.title, c.no, c.client, c.lead, c.type, c.stage, c.nextNode].join(' ').toLowerCase().includes(q);
    });
  }
  function casesListHTML(list) {
    if (!list.length) return emptyHTML('folder', '未找到匹配的案件', '调整筛选条件或搜索关键词，也可以新建一件案件');
    return list.map((c) => `<button type="button" class="wb-case-line" data-case="${esc(c.id)}">
      <span class="cl-title"><b>${esc(c.title)}</b><small>${esc(c.no)} · ${esc(c.type)}</small></span>
      <span class="cl-client">${esc(c.client)}</span>
      <span class="cl-lead"><span class="mini-av">${esc((c.lead || '律').slice(0, 1))}</span>${esc(c.lead)}</span>
      <span class="cl-prog"><span class="wb-progress${c.status === '已结案' ? ' gold' : ''}"><i style="width:${c.progress}%"></i></span><small><span>${esc(c.stage)}</span><span>${c.progress}%</span></small></span>
      <span class="cl-next"><b>${esc(c.nextNode)}</b><small class="${dueClass(c.dueInDays)}">${esc(HC.dueLabel(c.dueInDays))}</small></span>
      <span>${statusPill(c.status)}</span>
    </button>`).join('');
  }
  function viewCases() {
    const d = office(), meta = officeMeta();
    const list = filteredCases();
    const counts = {
      '全部': d.cases.length,
      '进行中': d.cases.filter((c) => c.status === '进行中').length,
      '待开庭': d.cases.filter((c) => c.status === '待开庭').length,
      '已结案': d.cases.filter((c) => c.status === '已结案').length
    };
    const tabs = ['全部', '进行中', '待开庭', '已结案'];
    const openCount = counts['全部'] - counts['已结案'];
    return `
      <div class="wb-page-head">
        <div><h2>案件管理</h2><p>汉宸${esc(meta.city)}事务所 · 共 ${d.cases.length} 件案件，其中 ${openCount} 件在办、${counts['待开庭']} 件待开庭</p></div>
        <button type="button" class="btn btn-primary btn-sm" data-new="case">${icon('plus', 16)}新建案件</button>
      </div>
      <div class="wb-toolbar">
        <div class="wb-tabs">${tabs.map((t) => `<button type="button" class="wb-tab${state.caseFilter === t ? ' active' : ''}" data-case-filter="${t}">${t}<em>${counts[t]}</em></button>`).join('')}</div>
        <label class="wb-search-box">${icon('search', 16)}<input type="search" id="caseSearchInput" placeholder="搜索案件名称、编号、客户…" value="${esc(state.caseQuery)}" autocomplete="off"></label>
      </div>
      <div class="wb-card">
        <div class="wb-table-head"><span>案件名称 / 案号</span><span>委托方</span><span>主办律师</span><span>办理进度</span><span>下次节点</span><span>状态</span></div>
        <div id="casesList">${casesListHTML(list)}</div>
      </div>`;
  }

  /* ----- Schedule ----- */
  function filteredTodos() {
    const d = office();
    let list = d.todos.slice();
    if (state.taskFilter === 'pending') list = list.filter((t) => !t.done);
    else if (state.taskFilter === 'urgent') list = list.filter((t) => !t.done && t.priority === '紧急');
    else if (state.taskFilter === 'done') list = list.filter((t) => t.done);
    const rank = { '紧急': 0, '高': 1, '普通': 2 };
    list.sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1;
      if ((rank[a.priority] || 2) !== (rank[b.priority] || 2)) return (rank[a.priority] || 2) - (rank[b.priority] || 2);
      return a.dueInDays - b.dueInDays;
    });
    return list;
  }
  function viewSchedule() {
    const d = office(), meta = officeMeta();
    const cur = Math.max(0, Math.min(6, state.scheduleDay));
    const dayEvents = d.schedules.filter((s) => s.dayOffset === cur).sort((a, b) => a.time.localeCompare(b.time));
    const tasks = filteredTodos();
    const pending = d.todos.filter((t) => !t.done).length;
    const taskTabs = [['all', '全部'], ['pending', '待完成'], ['urgent', '紧急'], ['done', '已完成']];
    return `
      <div class="wb-page-head">
        <div><h2>日程任务</h2><p>汉宸${esc(meta.city)}事务所 · 未来 7 天共 ${d.schedules.length} 项日程，${pending} 项待办待完成</p></div>
        <div class="wb-head-actions">
          <button type="button" class="btn btn-outline btn-sm" data-new="todo">${icon('plus', 15)}添加待办</button>
          <button type="button" class="btn btn-primary btn-sm" data-new="case">${icon('briefcase', 15)}新建案件</button>
        </div>
      </div>
      <div class="wb-grid-sched">
        <div class="wb-card">
          <div class="wb-card-head">
            <div class="wb-card-title"><span class="ic">${icon('calendar', 17)}</span><div><h3>未来 7 天日程</h3><small>${esc(HC.fmtMD(cur, true))} · ${dayEvents.length} 项安排</small></div></div>
          </div>
          <div class="wb-days">
            ${[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const dt = HC.dateAfter(i);
              const evs = d.schedules.filter((s) => s.dayOffset === i);
              return `<button type="button" class="wb-day${i === cur ? ' active' : ''}${i === 0 ? ' is-today' : ''}" data-sched-day="${i}">
                <small>${i === 0 ? '今天' : HC.weekNames[dt.getDay()]}</small><b>${dt.getDate()}</b><em>${evs.length ? evs.length + ' 项' : '—'}</em>
              </button>`;
            }).join('')}
          </div>
          <div class="wb-day-list">
            ${dayEvents.length ? dayEvents.map(agendaRow).join('') : emptyHTML('calendar', '当日暂无日程安排', '可切换其他日期查看，或新建案件后补充关键节点')}
          </div>
        </div>
        <div class="wb-card">
          <div class="wb-card-head">
            <div class="wb-card-title"><span class="ic">${icon('check-square', 17)}</span><div><h3>任务清单</h3><small>共 ${d.todos.length} 项 · 已完成 ${d.todos.filter((t) => t.done).length} 项</small></div></div>
          </div>
          <div class="wb-task-tabs">
            ${taskTabs.map(([k, l]) => `<button type="button" class="wb-chip${state.taskFilter === k ? ' active' : ''}" data-task-filter="${k}">${l}</button>`).join('')}
          </div>
          <div class="wb-task-list">
            ${tasks.length ? tasks.map(todoRow).join('') : emptyHTML('check-circle', '没有符合条件的任务', '试试切换上方的筛选条件')}
          </div>
          <div class="wb-task-foot">
            <button type="button" class="btn btn-ghost btn-sm btn-block" data-new="todo">${icon('plus', 15)}新建任务</button>
          </div>
        </div>
      </div>`;
  }

  /* ----- Docs ----- */
  const DOC_ICONS = { '代理词': 'pen', '法律意见书': 'book-open', '合同审查': 'clipboard', '起诉状': 'file-text', '申请书': 'file', '律师函': 'send', '结案报告': 'check-circle' };
  function docStatusPill(st) {
    if (st === '已定稿') return '<span class="pill pill-green">已定稿</span>';
    if (st === '待审阅') return '<span class="pill pill-gold">待审阅</span>';
    return `<span class="pill pill-gray">${esc(st || '草稿')}</span>`;
  }
  function docRow(doc) {
    return `<div class="wb-doc-row" data-doc-row="${esc(doc.id)}">
      <span class="wb-doc-ic">${icon(DOC_ICONS[doc.type] || 'file-text', 18)}</span>
      <div class="wd-main"><b>${esc(doc.title)}</b><small><span>${esc(doc.type)}</span><span>${esc(doc.caseNo || '未关联案件')}</span><span>${esc(doc.updated)}</span></small></div>
      ${docStatusPill(doc.status)}
      <div class="wd-actions">
        <button type="button" class="wb-mini-btn" data-doc-preview="${esc(doc.id)}">${icon('eye', 13)}预览</button>
        <button type="button" class="wb-mini-btn" data-doc-download="${esc(doc.id)}">${icon('download', 13)}下载</button>
      </div>
    </div>`;
  }
  function viewDocs() {
    const d = office(), meta = officeMeta();
    const pending = d.documents.filter((x) => x.status === '待审阅').length;
    return `
      <div class="wb-page-head">
        <div><h2>文书中心</h2><p>汉宸${esc(meta.city)}事务所 · 共 ${d.documents.length} 份文书，${pending} 份待审阅</p></div>
        <button type="button" class="btn btn-primary btn-sm" data-new="doc">${icon('pen', 16)}生成文书</button>
      </div>
      <div class="wb-template-grid">
        ${HC.templates.map((t) => `<button type="button" class="wb-template" data-template="${t.id}">
          <span class="wb-tpl-ic">${icon(t.icon, 20)}</span>
          <span><b>${esc(t.name)}</b><small>${esc(t.desc)}</small></span>
          <span class="wb-tpl-go">使用模板生成 ${icon('arrow-right', 13)}</span>
        </button>`).join('')}
      </div>
      <div class="wb-card">
        <div class="wb-card-head">
          <div class="wb-card-title"><span class="ic">${icon('file-text', 17)}</span><div><h3>文书列表</h3><small>点击任意文书可预览全文、复制或下载</small></div></div>
          <span class="wb-count-chip">${d.documents.length} 份</span>
        </div>
        <div class="wb-doc-list">${d.documents.length ? d.documents.map(docRow).join('') : emptyHTML('file-text', '还没有文书', '从上方选择模板，一键生成文书初稿')}</div>
      </div>`;
  }

  /* ----- Clients ----- */
  function clientLevelPill(level) {
    if (level === 'A') return '<span class="pill pill-gold">A 级客户</span>';
    if (level === 'B') return '<span class="pill pill-purple">B 级客户</span>';
    return '<span class="pill pill-gray">C 级客户</span>';
  }
  function viewClients() {
    const d = office(), meta = officeMeta();
    return `
      <div class="wb-page-head">
        <div><h2>客户管理</h2><p>汉宸${esc(meta.city)}事务所 · 共 ${d.clients.length} 家重点客户，累计创收 ${fmtWan(d.clients.reduce((a, c) => a + Number(c.fee || 0), 0))}</p></div>
        <button type="button" class="btn btn-primary btn-sm" data-new="client">${icon('plus', 16)}新增客户</button>
      </div>
      <div class="wb-client-grid">
        ${d.clients.length ? d.clients.map((c) => `<button type="button" class="wb-client-card" data-client="${esc(c.id)}">
          <span class="wb-client-top">
            <span class="wb-client-logo">${esc(c.name.slice(0, 2))}</span>
            <span class="wb-client-badge">${clientLevelPill(c.level)}<small>${esc(c.industry)}</small></span>
          </span>
          <b class="wb-client-name">${esc(c.name)}</b>
          <span class="wb-client-rows">
            <span>${icon('file-text', 14)}<em>合作事项</em><b>${c.matters} 项</b></span>
            <span>${icon('wallet', 14)}<em>累计创收</em><b>¥${c.fee} 万</b></span>
            <span>${icon('user', 14)}<em>${esc(c.contact)}</em><b>${esc(c.phone)}</b></span>
          </span>
          <span class="wb-client-foot"><span>${icon('clock', 13)}${esc(c.since)} 年起合作</span><span class="wb-tpl-go">查看档案 ${icon('arrow-right', 13)}</span></span>
        </button>`).join('') : emptyHTML('users', '暂无客户档案', '点击右上角新增客户，建立客户档案与联系人')}
      </div>`;
  }

  /* ----- Billing ----- */
  function invoiceRow(inv) {
    const remain = Math.max(0, Math.round((inv.amount - inv.paid) * 100) / 100);
    const pct = Math.min(100, Math.round((inv.paid / inv.amount) * 100));
    const st = HC.invoiceStatus(inv);
    const overdue = st !== '已回款' && inv.dueInDays < 0;
    let dueTxt = '';
    if (st === '已回款') dueTxt = '已结清';
    else if (overdue) dueTxt = `已逾期 ${Math.abs(inv.dueInDays)} 天`;
    else if (inv.dueInDays === 0) dueTxt = '今天到期';
    else dueTxt = `${HC.fmtMD(inv.dueInDays, false)}到期`;
    const pill = overdue ? '<span class="pill pill-red">逾期未清</span>' : st === '已回款' ? '<span class="pill pill-green">已回款</span>' : st === '部分回款' ? '<span class="pill pill-purple">部分回款</span>' : '<span class="pill pill-gold">待回款</span>';
    return `<div class="wb-invoice">
      <div class="wi-main"><b>${esc(inv.client)}</b><small>${esc(inv.matter)} · ${esc(inv.no)}</small></div>
      <div class="wi-num"><b>${fmtWan(inv.amount)}</b><small>已回 ${fmtWan(inv.paid)}</small></div>
      <div class="wi-bar"><span class="wb-progress${pct >= 100 ? ' gold' : ''}"><i style="width:${pct}%"></i></span><div class="wi-meta"><span>回款 ${pct}%</span><span class="${overdue ? 'is-over' : ''}">${esc(dueTxt)}</span></div></div>
      <div class="wi-right">${pill}${st === '已回款' ? `<span class="wi-paid-ok">${icon('check', 13)}已结清</span>` : `<button type="button" class="wb-mini-btn solid" data-invoice-pay="${esc(inv.id)}">${icon('wallet', 13)}登记回款</button>`}</div>
    </div>`;
  }
  function viewBilling() {
    const d = office(), meta = officeMeta();
    const sum = d.invoices.reduce((acc, i) => { acc.total += i.amount; acc.paid += i.paid; return acc; }, { total: 0, paid: 0 });
    sum.total = Math.round(sum.total * 100) / 100;
    sum.paid = Math.round(sum.paid * 100) / 100;
    const remainTotal = Math.max(0, Math.round((sum.total - sum.paid) * 100) / 100);
    const rate = sum.total ? Math.round((sum.paid / sum.total) * 100) : 0;
    const unpaid = d.invoices.filter((i) => i.paid < i.amount);
    const overdueList = unpaid.filter((i) => i.dueInDays < 0);
    const overdueAmt = Math.round(overdueList.reduce((a, i) => a + (i.amount - i.paid), 0) * 100) / 100;
    return `
      <div class="wb-page-head">
        <div><h2>费用回款</h2><p>汉宸${esc(meta.city)}事务所 · 共 ${d.invoices.length} 笔账单，${unpaid.length} 笔待结清${overdueList.length ? `，${overdueList.length} 笔已逾期` : ''}</p></div>
        <button type="button" class="btn btn-primary btn-sm" data-payment-open>${icon('receipt', 16)}登记回款</button>
      </div>
      <div class="wb-stat-grid">
        <div class="wb-stat"><small>${icon('receipt', 15)}应收合计</small><b>${fmtWan(sum.total)}</b><span>${d.invoices.length} 笔账单 · 含税</span></div>
        <div class="wb-stat gold"><small>${icon('wallet', 15)}已回款</small><b>${fmtWan(sum.paid)}</b><span>整体回款率 ${rate}%</span></div>
        <div class="wb-stat${remainTotal > 0 ? ' red' : ''}"><small>${icon('clock', 15)}待回款</small><b>${fmtWan(remainTotal)}</b><span>${unpaid.length} 笔未结清</span></div>
        <div class="wb-stat${overdueAmt > 0 ? ' red' : ' gold'}"><small>${icon('alert', 15)}逾期金额</small><b>${fmtWan(overdueAmt)}</b><span>${overdueList.length ? overdueList.length + ' 笔逾期账单 · 建议优先催收' : '暂无逾期账单'}</span></div>
      </div>
      <div class="wb-card">
        <div class="wb-card-head">
          <div class="wb-card-title"><span class="ic">${icon('wallet', 17)}</span><div><h3>账单与回款</h3><small>点击“登记回款”录入到账金额，实时更新回款进度</small></div></div>
        </div>
        <div class="wb-table-head billing"><span>客户与事项</span><span>账单金额</span><span>回款进度</span><span>状态 / 操作</span></div>
        <div>${d.invoices.length ? d.invoices.map(invoiceRow).join('') : emptyHTML('receipt', '暂无账单', '案件收费后将自动生成账单记录')}</div>
      </div>`;
  }

  /* ----- Collab ----- */
  const OFFICE_TINTS = {
    beijing: 'linear-gradient(135deg,#2c0d3f 0%,#5b1a7d 58%,#7c2ba3 100%)',
    hefei: 'linear-gradient(135deg,#291340 0%,#522283 58%,#6f33a0 100%)',
    chengdu: 'linear-gradient(135deg,#33103f 0%,#6b2178 58%,#8a3a8a 100%)',
    wuhan: 'linear-gradient(135deg,#221238 0%,#44257a 58%,#5f3d9c 100%)',
    changsha: 'linear-gradient(135deg,#31103c 0%,#70216e 58%,#8f3a80 100%)',
    suzhou: 'linear-gradient(135deg,#1f1638 0%,#3a2a74 58%,#55489a 100%)'
  };
  const CROSS_COLLABS = [
    { from: '北京', to: '苏州', title: '跨境仲裁证据协作', desc: '新加坡国际仲裁中心（SIAC）仲裁案 · 域外证据公证认证与证人安排', status: '待接收', pill: 'pill-gold' },
    { from: '成都', to: '武汉', title: '数据合规联合评审', desc: '川鄂两地客户数据出境安全评估 · 联合出具法律意见书', status: '进行中', pill: 'pill-purple' },
    { from: '合肥', to: '长沙', title: '专利无效口审协办', desc: '合创智能发明专利无效宣告案 · 口审策略与检索支持', status: '已完成', pill: 'pill-green' }
  ];
  function viewCollab() {
    const meta = officeMeta();
    const geo = (window.HC_GEO || {})[state.officeId] || { prov: '', provFull: '', city: meta.city, area: '' };
    return `
      <div class="wb-page-head">
        <div><h2>六所协同</h2><p>汉宸律师事务所全国六所 · 当前位于 ${esc(meta.city)}事务所，点击城市卡片可切换工作台所属事务所，地图同步切换为该所所在省份</p></div>
      </div>
      <div class="wb-map-card">
        <div class="wb-map-canvas">
          <div class="wb-map-fighead">
            <div class="wb-map-figtitle"><b>${esc(geo.title || meta.city)}</b><small>浅紫色为${esc(geo.provFull)}，深紫色为${esc(geo.area)} · 汉宸${esc(meta.city)}事务所所在地</small></div>
            <div class="wb-map-legend"><span class="pm-legend"><i class="pm-sw-prov"></i>${esc(geo.provFull)}</span><span class="pm-legend"><i class="pm-sw-city"></i>${esc(geo.area)}</span></div>
          </div>
          <div class="wb-map-stage">${HC.provinceMap(state.officeId, { uid: 'wb' })}</div>
        </div>
        <div class="wb-map-side">
          <div class="wb-map-sidehead">
            <h3>六所布局</h3>
            <p>以北京总部为中枢，合肥、成都、武汉、长沙、苏州五地事务所协同联动。点击下方城市卡片，即可切换工作台所属事务所，左侧地图将展示该所所在省份（浅紫）与所在城市（深紫）。</p>
          </div>
          <div class="wb-map-cities">
            ${HC.offices.map((o) => {
              const og = (window.HC_GEO || {})[o.id] || {};
              return `<button type="button" class="wb-map-city${o.id === state.officeId ? ' is-active' : ''}" data-switch-office="${o.id}"><b>${esc(o.city)}</b><small>${esc(og.prov ? og.prov + ' · ' : '')}${esc(o.district.split(' · ')[1] || o.district)}${o.id === state.officeId ? ' · 当前' : ''}</small></button>`;
            }).join('')}
          </div>
          <div class="wb-map-stats">
            <div><b>6</b><small>直营事务所</small></div>
            <div><b>${HC.offices.reduce((a, o) => a + store[o.id].lawyers, 0)}</b><small>执业律师</small></div>
            <div><b>${HC.offices.reduce((a, o) => a + store[o.id].kpi.openCases, 0)}</b><small>在办案件</small></div>
          </div>
        </div>
      </div>
      <div class="wb-office-grid">
        ${HC.offices.map((o) => {
          const od = store[o.id];
          const isCur = o.id === state.officeId;
          return `<article class="wb-office-card${isCur ? ' is-current' : ''}">
            <div class="wb-office-cover" style="background:${OFFICE_TINTS[o.id] || OFFICE_TINTS.beijing}">
              <span class="wb-office-wm">${esc(o.city.slice(0, 1))}</span>
              <span class="wb-office-tag">${esc(o.tag)} · ${o.founded} 年设立</span>
              <div class="wb-office-name">${esc(o.city)}<small>事务所</small></div>
            </div>
            <div class="wb-office-body">
              <div class="wb-office-line">${icon('map-pin', 14)}<span>${esc(o.address)}</span></div>
              <div class="wb-office-line">${icon('user', 14)}<span>${esc(o.director)} · ${esc(o.directorTitle)}</span></div>
              <div class="wb-office-line">${icon('phone', 14)}<span>${esc(o.phone)}</span></div>
              <div class="wb-office-tags">${o.focus.map((f) => `<span class="pill pill-purple">${esc(f)}</span>`).join('')}</div>
              <div class="wb-office-stats">
                <div><b>${od.kpi.openCases}</b><small>在办案件</small></div>
                <div><b>${od.lawyers}</b><small>执业律师</small></div>
                <div><b>${od.clients.length}</b><small>重点客户</small></div>
              </div>
              ${isCur ? `<span class="wb-office-current">${icon('check-circle', 15)}当前事务所</span>` : `<button type="button" class="btn btn-outline btn-sm btn-block" data-switch-office="${o.id}">${icon('refresh-cw', 14)}切换至此事务所</button>`}
            </div>
          </article>`;
        }).join('')}
      </div>
      <div class="wb-card">
        <div class="wb-card-head">
          <div class="wb-card-title"><span class="ic">${icon('handshake', 17)}</span><div><h3>跨所协同事项</h3><small>全国资源联动 · 正在推进的跨事务所协作</small></div></div>
        </div>
        <div>
          ${CROSS_COLLABS.map((c) => {
            const involve = c.from === meta.city || c.to === meta.city;
            return `<div class="wb-collab-item">
              <div class="wb-collab-route">${esc(c.from)}${icon('arrow-right', 14)}${esc(c.to)}</div>
              <div class="wb-collab-main"><b>${esc(c.title)}${involve ? '<span class="wb-collab-involve">涉及本所</span>' : ''}</b><small>${esc(c.desc)}</small></div>
              <span class="pill ${c.pill}">${esc(c.status)}</span>
            </div>`;
          }).join('')}
        </div>
      </div>`;
  }

  const VIEWS = {
    overview: viewOverview, cases: viewCases, schedule: viewSchedule, docs: viewDocs,
    clients: viewClients, billing: viewBilling, collab: viewCollab
  };
  function refreshView() {
    const main = $('#wbMain');
    const fn = VIEWS[state.view] || viewOverview;
    main.innerHTML = `<div class="wb-page">${fn()}</div>`;
    hydrate(main);
  }
  function renderAll() {
    renderTopbar();
    renderSidebar();
    refreshView();
    renderMobileNav();
  }
  function goView(view) {
    if (!VIEW_META[view]) return;
    closePopovers();
    closeSidebar();
    const changed = state.view !== view;
    state.view = view;
    renderAll();
    if (changed) window.scrollTo(0, 0);
  }
  function switchOffice(id, opts = {}) {
    if (!OFFICE_IDS.includes(id)) return;
    closePopovers();
    if (id === state.officeId) return;
    state.officeId = id;
    try { localStorage.setItem('hc_office', id); } catch (e) { /* ignore */ }
    try { history.replaceState(null, '', '#/workbench?office=' + id); } catch (e) { /* ignore */ }
    state.caseFilter = '全部'; state.caseQuery = ''; state.taskFilter = 'all'; state.scheduleDay = 0; state.activeClientId = null;
    if (!opts.keepView && state.view !== 'collab') state.view = 'overview';
    renderAll();
    window.scrollTo(0, 0);
    toast(`已切换至汉宸 · ${officeMeta().city}事务所`, 'building');
  }

  /* ============================================================
     Case drawer / advance
     ============================================================ */
  function openCaseDrawer(id) {
    const d = office(), meta = officeMeta();
    const c = d.cases.find((x) => x.id === id);
    if (!c) return;
    const closed = c.status === '已结案';
    const steps = [
      { label: '案件立项与利益冲突核查', done: true, meta: `立案日期 ${c.opened || '—'} · 主办 ${c.lead} 律师` },
      { label: '证据材料收集与法律策略确定', done: closed || c.progress >= 30, meta: `案由类型：${c.type} · 委托方 ${c.client}` },
      { label: '提交起诉 / 答辩及代理意见材料', done: closed || c.progress >= 55, meta: `当前阶段：${c.stage}` },
      { label: c.nextNode, done: closed, now: !closed, meta: `${HC.dueLabel(c.dueInDays)} · 标的 ${c.amountText}` },
      { label: '结案归档与回款结算', done: closed, meta: closed ? '已完成归档与结算' : '案件办结后自动生成归档清单' }
    ];
    const relDocs = d.documents.filter((x) => x.caseNo === c.no).length;
    const body = `
      <div class="wb-case-top">${statusPill(c.status)}<span class="pill pill-gray">${esc(c.type)}</span><span class="wb-case-no">${esc(c.no)}</span></div>
      <h4 class="wb-case-title">${esc(c.title)}</h4>
      <p class="wb-case-summary">${esc(c.summary || '暂无案件摘要。')}</p>
      <div class="wb-section-label">案件信息</div>
      <div class="wb-info-grid">
        <div class="wb-info-item"><small>委托方</small><b>${esc(c.client)}</b></div>
        <div class="wb-info-item"><small>主办律师</small><b>${esc(c.lead)}</b></div>
        <div class="wb-info-item"><small>标的 / 涉案金额</small><b>${esc(c.amountText)}</b></div>
        <div class="wb-info-item"><small>立案日期</small><b>${esc(c.opened || '—')}</b></div>
        <div class="wb-info-item"><small>当前阶段</small><b>${esc(c.stage)}</b></div>
        <div class="wb-info-item"><small>下次节点</small><b><span class="${dueClass(c.dueInDays)}">${esc(c.nextNode)} · ${esc(HC.dueLabel(c.dueInDays))}</span></b></div>
      </div>
      <div class="wb-section-label">办理进度 <span>${c.progress}%</span></div>
      <span class="wb-progress big${closed ? ' gold' : ''}"><i style="width:${c.progress}%"></i></span>
      <div class="wb-section-label">办理时间线</div>
      <div class="wb-timeline">
        ${steps.map((s) => `<div class="wb-tl-item${s.done ? ' done' : ''}${s.now ? ' now' : ''}"><b>${esc(s.label)}</b><small>${esc(s.meta)}</small></div>`).join('')}
      </div>
      <div class="wb-section-label">关联文书 <span>${relDocs} 份</span></div>
      <div class="wb-note">${relDocs ? `本案已关联 ${relDocs} 份文书，可在“文书中心”查看全文与下载。` : '本案暂未关联文书，可点击下方按钮使用模板一键生成。'}</div>`;
    const foot = `
      <button type="button" class="btn btn-outline btn-sm" data-case-advance="${esc(c.id)}" ${closed ? 'disabled' : ''}>${icon('trending-up', 15)}${closed ? '已结案归档' : '更新进展 +10%'}</button>
      <button type="button" class="btn btn-primary btn-sm" data-doc-new-for="${esc(c.id)}">${icon('pen', 15)}为该案件生成文书</button>`;
    openSheet({ title: '案件详情', sub: `${meta.city}事务所 · ${c.type}`, body, foot });
  }

  function advanceCase(id) {
    const d = office();
    const c = d.cases.find((x) => x.id === id);
    if (!c || c.status === '已结案') return;
    c.progress = Math.min(100, (Number(c.progress) || 0) + 10);
    let becameClosed = false;
    if (c.progress >= 100) {
      c.progress = 100; c.status = '已结案'; c.stage = '已结案'; c.nextNode = '结案归档'; c.dueInDays = 14;
      d.kpi.openCases = Math.max(0, (Number(d.kpi.openCases) || 1) - 1);
      becameClosed = true;
      d.activities.unshift({ who: '李家宇律师', text: `将「${c.title}」更新为已结案归档`, time: '刚刚', tone: 'gold' });
    } else if (c.progress >= 80 && c.status === '进行中') {
      c.status = '待开庭';
    }
    d.activities.unshift({ who: '李家宇律师', text: `更新了「${c.title}」办理进展至 ${c.progress}%`, time: '刚刚', tone: 'purple' });
    renderAll();
    openCaseDrawer(id);
    toast(becameClosed ? `案件已结案归档：${c.title}` : `办理进度已更新至 ${c.progress}%`, becameClosed ? 'check-circle' : 'trending-up');
  }

  /* ============================================================
     Client drawer / follow-up
     ============================================================ */
  function openClientDrawer(id) {
    const d = office(), meta = officeMeta();
    const c = d.clients.find((x) => x.id === id);
    if (!c) return;
    state.activeClientId = id;
    const relCases = d.cases.filter((x) => x.client === c.name);
    const relDocs = d.documents.filter((x) => relCases.some((rc) => rc.no === x.caseNo)).length;
    const body = `
      <div class="wb-client-head">
        <span class="wb-client-logo lg">${esc(c.name.slice(0, 2))}</span>
        <div><b class="wb-client-title">${esc(c.name)}</b><div class="wb-client-subtags">${clientLevelPill(c.level)}<span class="pill pill-gray">${esc(c.industry)}</span><span class="pill pill-purple">${esc(c.since)} 年起合作</span></div></div>
      </div>
      <div class="wb-info-grid">
        <div class="wb-info-item"><small>联系人</small><b>${esc(c.contact)}</b></div>
        <div class="wb-info-item"><small>联系电话</small><b>${esc(c.phone)}</b></div>
        <div class="wb-info-item"><small>合作事项</small><b>${c.matters} 项</b></div>
        <div class="wb-info-item"><small>累计创收</small><b>¥${c.fee} 万</b></div>
      </div>
      <div class="wb-section-label">客户备注</div>
      <div class="wb-note">${esc(c.note || '暂无备注')}</div>
      <div class="wb-section-label">关联案件 <span>${relCases.length} 件 · 关联文书 ${relDocs} 份</span></div>
      ${relCases.length ? relCases.map((rc) => `<button type="button" class="wb-rel-case" data-case="${esc(rc.id)}">
        <span class="wb-doc-ic">${icon('briefcase', 17)}</span>
        <span class="wb-rel-main"><b>${esc(rc.title)}</b><small>${esc(rc.no)} · ${esc(rc.stage)} · ${esc(HC.dueLabel(rc.dueInDays))}</small></span>
        ${statusPill(rc.status)}
      </button>`).join('') : '<div class="wb-note">暂无关联案件，可为该客户发起新的案件委托。</div>'}`;
    const foot = `
      <button type="button" class="btn btn-outline btn-sm" data-consult-note>${icon('phone', 15)}记录跟进</button>
      <button type="button" class="btn btn-primary btn-sm" data-case-new-for="${esc(c.id)}">${icon('plus', 15)}为该客户新建案件</button>`;
    openSheet({ title: '客户档案', sub: `${meta.city}事务所 · 重点客户`, body, foot });
  }

  function openFollowModal(clientId) {
    const d = office();
    const c = d.clients.find((x) => x.id === clientId);
    if (!c) return;
    const body = `<form id="followForm" autocomplete="off">
      <div class="wb-note" style="margin-bottom:14px"><b>${esc(c.name)}</b> · 联系人 ${esc(c.contact)} · ${esc(c.phone)}<br>${esc(c.note || '暂无备注')}</div>
      <div class="field"><label style="display:block;font-size:13px;font-weight:600;color:var(--ink-soft);margin-bottom:6px">本次跟进记录<span style="color:var(--danger);margin-left:2px">*</span></label>
        <textarea class="input" id="followNote" placeholder="记录沟通内容、客户需求或下一步安排…" maxlength="200" required></textarea></div>
    </form>`;
    const foot = `<button type="button" class="btn btn-outline btn-sm" data-close-wbmodal>取消</button><button type="submit" form="followForm" class="btn btn-primary btn-sm">${icon('check', 15)}保存跟进记录</button>`;
    openWbModal({ title: '记录客户跟进', sub: `汉宸${officeMeta().city}事务所 · 客户档案`, body, foot, size: 'narrow' });
    $('#followForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = $('#followNote').value.trim();
      if (val.length < 2) { toast('请填写跟进内容', 'alert'); $('#followNote').focus(); return; }
      const dt = HC.dateAfter(0);
      const stamp = `${dt.getMonth() + 1}月${dt.getDate()}日`;
      c.note = `【${stamp} 跟进】${val}${c.note ? ' ｜ ' + c.note : ''}`;
      d.activities.unshift({ who: '李家宇律师', text: `跟进了客户「${c.name}」并更新档案备注`, time: '刚刚', tone: 'blue' });
      closeWbModal();
      renderAll();
      openClientDrawer(c.id);
      toast('已保存跟进记录', 'check-circle');
    });
  }

  /* ============================================================
     Create modals: case / todo / client / doc
     ============================================================ */
  function openNewCaseModal(prefill = {}) {
    const d = office(), meta = officeMeta();
    const leads = Array.from(new Set([meta.director, ...d.cases.map((c) => c.lead)].filter(Boolean)));
    const types = ['商事争议', '民商事争议', '刑事辩护', '公司与并购', '知识产权', '建设工程', '合规与风控', '劳动人事', '金融与资本市场', '其他'];
    const body = `<form id="newCaseForm" autocomplete="off">
      <div class="field"><label>案件名称<span class="req">*</span></label><input class="input" id="ncTitle" placeholder="如：某某公司与某某公司买卖合同纠纷" maxlength="50" required></div>
      <div class="field-row">
        <div class="field"><label>案由类型</label><select class="input" id="ncType">${types.map((t) => `<option>${t}</option>`).join('')}</select></div>
        <div class="field"><label>委托方<span class="req">*</span></label><input class="input" id="ncClient" list="ncClientList" value="${esc(prefill.client || '')}" placeholder="输入或选择客户名称" maxlength="30" required><datalist id="ncClientList">${d.clients.map((c) => `<option value="${esc(c.name)}"></option>`).join('')}</datalist></div>
      </div>
      <div class="field-row">
        <div class="field"><label>主办律师</label><select class="input" id="ncLead">${leads.map((l) => `<option>${esc(l)}</option>`).join('')}</select></div>
        <div class="field"><label>标的 / 涉案金额（万元）</label><input class="input" type="number" min="0" step="0.01" id="ncAmount" placeholder="如：500" inputmode="decimal"></div>
      </div>
      <div class="field-row">
        <div class="field"><label>下次节点</label><input class="input" id="ncNext" value="庭前准备会议" maxlength="30"></div>
        <div class="field"><label>距下次节点</label><select class="input" id="ncDue"><option value="1">1 天后（明天）</option><option value="2">2 天后</option><option value="3" selected>3 天后</option><option value="5">5 天后</option><option value="7">7 天后</option><option value="10">10 天后</option></select></div>
      </div>
      <div class="field"><label>案情摘要</label><textarea class="input" id="ncSummary" placeholder="简要描述案件事实、争议焦点与委托事项（选填）" maxlength="200"></textarea></div>
    </form>`;
    const foot = `<button type="button" class="btn btn-outline btn-sm" data-close-wbmodal>取消</button><button type="submit" form="newCaseForm" class="btn btn-primary btn-sm">${icon('check', 15)}创建案件</button>`;
    openWbModal({ title: '新建案件', sub: `汉宸${meta.city}事务所 · 创建后将自动同步至案件管理与工作概览`, body, foot });
    setTimeout(() => { const t = $('#ncTitle'); if (t) t.focus(); }, 80);
    $('#newCaseForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = $('#ncTitle').value.trim();
      const client = $('#ncClient').value.trim();
      if (title.length < 4) { toast('请填写完整的案件名称（至少 4 个字）', 'alert'); $('#ncTitle').focus(); return; }
      if (!client) { toast('请填写委托方名称', 'alert'); $('#ncClient').focus(); return; }
      const type = $('#ncType').value, lead = $('#ncLead').value;
      const amount = Math.max(0, Number($('#ncAmount').value) || 0);
      const nextNode = $('#ncNext').value.trim() || '庭前准备会议';
      const dueInDays = Number($('#ncDue').value) || 3;
      const summary = $('#ncSummary').value.trim();
      const id = `${state.officeId}-c${Date.now().toString(36)}`;
      const no = `HCH-${String(meta.en || 'CN').slice(0, 3)}-2026-${Math.floor(100 + Math.random() * 900)}`;
      const newCase = {
        id, no, title, type, client, lead, amount,
        amountText: amount ? `${Number(amount).toLocaleString('zh-CN')} 万元` : '暂未评估',
        stage: '新案启动', progress: 10, dueInDays, status: '进行中', nextNode,
        opened: todayISO(),
        summary: summary || '新建案件，待补充案件事实、争议焦点与代理思路。'
      };
      d.cases.unshift(newCase);
      d.kpi.openCases = (Number(d.kpi.openCases) || 0) + 1;
      const dn = parseInt(String(d.kpi.deltaCases).replace(/[^0-9-]/g, ''), 10);
      d.kpi.deltaCases = '+' + ((isNaN(dn) ? 0 : dn) + 1);
      d.activities.unshift({ who: '李家宇律师', text: `新建案件「${title}」`, time: '刚刚', tone: 'purple' });
      closeWbModal();
      state.view = 'cases'; state.caseFilter = '全部'; state.caseQuery = '';
      renderAll();
      openCaseDrawer(id);
      toast(`案件已创建：${title}`, 'check-circle');
    });
  }

  function addTodo(t) {
    office().todos.unshift(Object.assign({
      id: `${state.officeId}-t${Date.now().toString(36)}${Math.floor(Math.random() * 90 + 10)}`,
      done: false, dueInDays: 1, priority: '普通', tag: '案件'
    }, t));
  }
  function openNewTodoModal() {
    const meta = officeMeta();
    const body = `<form id="newTodoForm" autocomplete="off">
      <div class="field"><label>待办事项<span class="req">*</span></label><input class="input" id="ntTitle" placeholder="如：整理下周开庭证据目录" maxlength="60" required></div>
      <div class="field-row">
        <div class="field"><label>优先级</label><select class="input" id="ntPriority"><option>普通</option><option>高</option><option>紧急</option></select></div>
        <div class="field"><label>截止时间</label><select class="input" id="ntDue"><option value="0">今天</option><option value="1" selected>明天</option><option value="3">3 天后</option><option value="5">5 天后</option><option value="7">7 天后</option></select></div>
      </div>
      <div class="field"><label>分类标签</label><input class="input" id="ntTag" value="案件" placeholder="如：案件、函件、行政、合规" maxlength="10"></div>
    </form>`;
    const foot = `<button type="button" class="btn btn-outline btn-sm" data-close-wbmodal>取消</button><button type="submit" form="newTodoForm" class="btn btn-primary btn-sm">${icon('check', 15)}添加待办</button>`;
    openWbModal({ title: '添加待办', sub: `汉宸${meta.city}事务所 · 日程任务`, body, foot, size: 'narrow' });
    setTimeout(() => { const t = $('#ntTitle'); if (t) t.focus(); }, 80);
    $('#newTodoForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = $('#ntTitle').value.trim();
      if (!title) { toast('请填写待办事项内容', 'alert'); $('#ntTitle').focus(); return; }
      addTodo({ title, priority: $('#ntPriority').value, dueInDays: Number($('#ntDue').value) || 0, tag: $('#ntTag').value.trim() || '日常' });
      office().activities.unshift({ who: '李家宇律师', text: `添加了待办「${title}」`, time: '刚刚', tone: 'blue' });
      closeWbModal();
      state.taskFilter = 'all';
      if (state.view !== 'overview' && state.view !== 'schedule') state.view = 'schedule';
      renderAll();
      toast(`已添加待办：${title}`, 'check-circle');
    });
  }

  function openNewClientModal() {
    const meta = officeMeta();
    const industries = ['综合投资', '生物医药', '智能制造', '建筑工程', '新材料', '基础设施', '金融保险', '互联网科技', '文化传媒', '能源环保', '其他'];
    const body = `<form id="newClientForm" autocomplete="off">
      <div class="field"><label>客户 / 企业名称<span class="req">*</span></label><input class="input" id="nclName" placeholder="如：某某科技有限公司" maxlength="30" required></div>
      <div class="field-row">
        <div class="field"><label>所属行业</label><select class="input" id="nclIndustry">${industries.map((t) => `<option>${t}</option>`).join('')}</select></div>
        <div class="field"><label>信用等级</label><select class="input" id="nclLevel"><option value="A">A 级（重点战略客户）</option><option value="B" selected>B 级（优质成长客户）</option><option value="C">C 级（一般合作客户）</option></select></div>
      </div>
      <div class="field-row">
        <div class="field"><label>联系人</label><input class="input" id="nclContact" placeholder="如：王总" maxlength="20"></div>
        <div class="field"><label>联系电话</label><input class="input" id="nclPhone" placeholder="如：138 0000 0000" maxlength="20"></div>
      </div>
      <div class="field"><label>客户备注</label><textarea class="input" id="nclNote" placeholder="主营业务、合作背景、重点关注事项（选填）" maxlength="160"></textarea></div>
    </form>`;
    const foot = `<button type="button" class="btn btn-outline btn-sm" data-close-wbmodal>取消</button><button type="submit" form="newClientForm" class="btn btn-primary btn-sm">${icon('check', 15)}保存客户档案</button>`;
    openWbModal({ title: '新增客户', sub: `汉宸${meta.city}事务所 · 建立客户档案与联系人`, body, foot });
    setTimeout(() => { const t = $('#nclName'); if (t) t.focus(); }, 80);
    $('#newClientForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#nclName').value.trim();
      if (name.length < 2) { toast('请填写完整的客户名称（至少 2 个字）', 'alert'); $('#nclName').focus(); return; }
      const d = office();
      const client = {
        id: `${state.officeId}-cl${Date.now().toString(36)}`,
        name,
        industry: $('#nclIndustry').value,
        contact: $('#nclContact').value.trim() || '待补充',
        phone: $('#nclPhone').value.trim() || '待补充',
        level: $('#nclLevel').value,
        matters: 0, fee: 0, since: String(new Date().getFullYear()),
        note: $('#nclNote').value.trim() || '新建立合作关系的客户，待进一步补充背景信息与合作事项。'
      };
      d.clients.unshift(client);
      d.activities.unshift({ who: '李家宇律师', text: `新增客户档案「${name}」`, time: '刚刚', tone: 'gold' });
      closeWbModal();
      state.view = 'clients';
      renderAll();
      openClientDrawer(client.id);
      toast(`客户已建档：${name}`, 'check-circle');
    });
  }

  /* ============================================================
     Documents: generate / preview / copy / download
     ============================================================ */
  function ensureDocContent(doc) {
    if (doc.content) return doc.content;
    const d = office();
    const caseMatch = d.cases.find((c) => c.no === doc.caseNo);
    doc.client = doc.client || (caseMatch && caseMatch.client) || (d.clients[0] && d.clients[0].name) || '';
    doc.caseTitle = doc.caseTitle || (caseMatch && caseMatch.title) || '';
    doc.lawyer = doc.lawyer || (caseMatch && caseMatch.lead) || d.director;
    doc.cause = doc.cause || (caseMatch && caseMatch.type) || '';
    doc.amount = doc.amount || (caseMatch && caseMatch.amountText) || '';
    doc.content = HC.buildDocContent(doc, d);
    return doc.content;
  }
  function buildDocTitle(tplId, caseTitle) {
    if (tplId === 'complaint') return `${caseTitle}民事起诉状`;
    if (tplId === 'letter') return `关于${caseTitle}的律师函`;
    if (tplId === 'opinion') return `关于${caseTitle}的法律意见书`;
    return `${caseTitle}合同审查意见`;
  }
  function openGenerateDocModal(opts = {}) {
    const d = office(), meta = officeMeta();
    const tpls = HC.templates;
    const curTpl = tpls.find((t) => t.id === opts.templateId) || tpls[0];
    const curCase = d.cases.find((c) => c.id === opts.caseId) || d.cases.find((c) => c.status !== '已结案') || d.cases[0];
    const lawyers = Array.from(new Set([meta.director, ...d.cases.map((c) => c.lead)].filter(Boolean)));
    const body = `<form id="genDocForm" autocomplete="off">
      <div class="field-row">
        <div class="field"><label>文书模板</label><select class="input" id="genTpl">${tpls.map((t) => `<option value="${t.id}" ${t.id === curTpl.id ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}</select></div>
        <div class="field"><label>关联案件</label><select class="input" id="genCase">${d.cases.length ? d.cases.map((c) => `<option value="${esc(c.id)}" ${curCase && c.id === curCase.id ? 'selected' : ''}>${esc(c.title)}</option>`).join('') : '<option value="">暂无案件</option>'}</select></div>
      </div>
      <div class="field"><label>文书标题（选填）</label><input class="input" id="genTitle" placeholder="留空将根据模板与案件名称自动生成" maxlength="60"></div>
      <div class="field-row">
        <div class="field"><label>相对方 / 收函方（选填）</label><input class="input" id="genCounterparty" placeholder="如：合同相对方名称" maxlength="30"></div>
        <div class="field"><label>经办律师</label><select class="input" id="genLawyer">${lawyers.map((l) => `<option ${curCase && l === curCase.lead ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></div>
      </div>
      <div class="field"><label>补充说明（选填）</label><textarea class="input" id="genNote" placeholder="补充案件事实、特别要求等，将附在文书末尾供复核参考" maxlength="200"></textarea></div>
      <div class="wb-gen-tip">${icon('info', 15)}<span>生成后可在预览中查看全文，并支持一键复制与下载 .txt 文件。</span></div>
    </form>`;
    const foot = `<button type="button" class="btn btn-outline btn-sm" data-close-wbmodal>取消</button><button type="submit" form="genDocForm" class="btn btn-primary btn-sm">${icon('pen', 15)}生成并预览</button>`;
    openWbModal({ title: '智能生成文书', sub: `汉宸${meta.city}事务所 · 选择模板与关联案件，一键生成初稿`, body, foot });
    $('#genDocForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const tpl = tpls.find((t) => t.id === $('#genTpl').value) || tpls[0];
      const c = d.cases.find((x) => x.id === $('#genCase').value);
      if (!c) { toast('暂无案件可关联，请先新建案件', 'alert'); return; }
      const lawyer = $('#genLawyer').value;
      const counterparty = $('#genCounterparty').value.trim();
      const note = $('#genNote').value.trim();
      const title = $('#genTitle').value.trim() || buildDocTitle(tpl.id, c.title);
      const doc = {
        id: `${state.officeId}-d${Date.now().toString(36)}`,
        title, type: tpl.type, caseNo: c.no, updated: '刚刚', status: '草稿',
        client: c.client, caseTitle: c.title, lawyer, counterparty,
        cause: c.type, amount: c.amountText, content: ''
      };
      doc.content = HC.buildDocContent(doc, d) + (note ? `\n\n【补充说明】${note}` : '');
      d.documents.unshift(doc);
      d.activities.unshift({ who: '李家宇律师', text: `使用「${tpl.name}」模板生成 ${title}`, time: '刚刚', tone: 'gold' });
      closeWbModal();
      state.view = 'docs';
      renderAll();
      openDocSheet(doc.id);
      toast(`已生成：${title}`, 'file-text');
    });
  }

  function openDocSheet(docId) {
    const d = office(), meta = officeMeta();
    const doc = d.documents.find((x) => x.id === docId);
    if (!doc) return;
    ensureDocContent(doc);
    const body = `
      <div class="wb-doc-meta"><span class="pill pill-purple">${esc(doc.type)}</span>${docStatusPill(doc.status)}<span class="wb-doc-metanum">${esc(doc.caseNo || '未关联案件')} · ${esc(doc.updated)}</span></div>
      <div class="wb-paper" id="wbPaper">${esc(doc.content)}</div>
      <div class="wb-tool-note">${icon('info', 15)}<span>本文书由汉宸一站式工作台基于模板与案件信息辅助生成，正式出具前请由主办律师逐项复核。</span></div>`;
    const foot = `
      <button type="button" class="btn btn-outline btn-sm" data-doc-copy="${esc(doc.id)}">${icon('copy', 15)}复制全文</button>
      <button type="button" class="btn btn-primary btn-sm" data-doc-download="${esc(doc.id)}">${icon('download', 15)}下载 .txt</button>`;
    openSheet({ title: doc.title, sub: `${meta.city}事务所 · 文书预览 · ${doc.type}`, body, foot });
  }

  function fallbackCopy(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.left = '-9999px'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) { return false; }
  }
  function copyDoc(docId) {
    const d = office();
    const doc = d.documents.find((x) => x.id === docId);
    if (!doc) return;
    const text = ensureDocContent(doc);
    const done = (ok) => toast(ok ? '全文已复制到剪贴板' : '复制失败，请手动选择文本复制', ok ? 'copy' : 'alert');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => done(true)).catch(() => done(fallbackCopy(text)));
    } else {
      done(fallbackCopy(text));
    }
  }
  function downloadDoc(docId) {
    const d = office();
    const doc = d.documents.find((x) => x.id === docId);
    if (!doc) return;
    const text = ensureDocContent(doc);
    try {
      const blob = new Blob(['\ufeff' + text], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${String(doc.title).replace(/[\\/:*?"<>|]/g, '')}.txt`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      toast(`已开始下载：${doc.title}.txt`, 'download');
    } catch (e) {
      toast('当前环境不支持直接下载，请使用“复制全文”', 'alert');
    }
  }

  /* ============================================================
     Billing: register payment
     ============================================================ */
  function openPaymentModal(invoiceId) {
    const d = office();
    const unpaid = d.invoices.filter((i) => i.paid < i.amount);
    if (!unpaid.length) { toast('当前事务所账单已全部结清', 'check-circle'); return; }
    const remain = (inv) => Math.max(0, Math.round((inv.amount - inv.paid) * 100) / 100);
    const cur = unpaid.find((i) => i.id === invoiceId) || unpaid[0];
    const body = `<form id="paymentForm" autocomplete="off">
      <div class="field"><label>选择账单<span class="req">*</span></label>
        <select class="input" id="payInvoiceSelect">${unpaid.map((i) => `<option value="${esc(i.id)}" ${i.id === cur.id ? 'selected' : ''}>${esc(i.client)} · ${esc(i.matter)}（剩余 ${fmtWan(remain(i))}）</option>`).join('')}</select></div>
      <div class="wb-pay-brief" id="payBrief"></div>
      <div class="field-row">
        <div class="field"><label>本次回款金额（万元）<span class="req">*</span></label><input class="input" type="number" step="0.01" min="0.01" id="payAmount" value="${remain(cur)}" inputmode="decimal" required><span class="field-hint" id="payHint"></span></div>
        <div class="field"><label>回款日期</label><input class="input" type="date" id="payDate" value="${todayISO()}"></div>
      </div>
      <div class="field"><label>回款备注</label><input class="input" id="payNote" placeholder="如：银行转账 · 第二期回款（选填）" maxlength="60"></div>
    </form>`;
    const foot = `<button type="button" class="btn btn-outline btn-sm" data-close-wbmodal>取消</button><button type="submit" form="paymentForm" class="btn btn-primary btn-sm">${icon('check', 15)}确认登记回款</button>`;
    openWbModal({ title: '登记回款', sub: `汉宸${officeMeta().city}事务所 · 费用回款`, body, foot });
    const refreshBrief = () => {
      const inv = d.invoices.find((i) => i.id === $('#payInvoiceSelect').value);
      if (!inv) return;
      const max = remain(inv);
      $('#payBrief').innerHTML = `
        <div><small>客户 / 事项</small><b>${esc(inv.client)} · ${esc(inv.matter)}</b></div>
        <div><small>账单总额</small><b>${fmtWan(inv.amount)}</b></div>
        <div><small>已回款</small><b>${fmtWan(inv.paid)}</b></div>
        <div><small>待回款</small><b class="gold">${fmtWan(max)}</b></div>`;
      const amt = $('#payAmount');
      amt.value = max; amt.max = max;
      $('#payHint').textContent = `账单号 ${inv.no} · 本次最多可登记 ${fmtWan(max)}`;
    };
    refreshBrief();
    $('#payInvoiceSelect').addEventListener('change', refreshBrief);
    $('#paymentForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const inv = d.invoices.find((i) => i.id === $('#payInvoiceSelect').value);
      if (!inv) return;
      const amt = Math.round((Number($('#payAmount').value) || 0) * 100) / 100;
      const max = remain(inv);
      if (!(amt > 0)) { toast('请输入大于 0 的回款金额', 'alert'); $('#payAmount').focus(); return; }
      if (amt > max + 1e-6) { toast(`回款金额不能超过待回款 ${fmtWan(max)}`, 'alert'); $('#payAmount').focus(); return; }
      inv.paid = Math.min(inv.amount, Math.round((inv.paid + amt) * 100) / 100);
      if (inv.paid >= inv.amount) inv.dueInDays = Math.max(inv.dueInDays, 1);
      d.kpi.collection = Math.round(((Number(d.kpi.collection) || 0) + amt) * 100) / 100;
      d.kpi.collectionTrend = d.kpi.collectionTrend.map((v, i, arr) => (i === arr.length - 1 ? Math.min(100, v + Math.round(amt)) : v));
      d.activities.unshift({ who: '李家宇律师', text: `登记 ${inv.client} 回款 ${fmtWan(amt)}`, time: '刚刚', tone: 'gold' });
      const fully = HC.invoiceStatus(inv) === '已回款';
      closeWbModal();
      state.view = 'billing';
      renderAll();
      toast(fully ? `已登记回款 ${fmtWan(amt)} · 该账单已结清` : `已登记回款 ${fmtWan(amt)} · ${inv.client}`, 'check-circle');
    });
  }

  /* ============================================================
     Tools: fee / deadline / conflict / contract
     ============================================================ */
  function openTool(tool) {
    closePopovers();
    closeSidebar();
    if (tool === 'fee') openFeeTool();
    else if (tool === 'deadline') openDeadlineTool();
    else if (tool === 'conflict') openConflictTool();
    else if (tool === 'contract') openContractTool();
  }

  /* --- litigation fee --- */
  function calcCourtFee(amountWan) {
    const a = amountWan * 10000;
    const brackets = [
      [10000, 0, 50], [100000, 0.025, -200], [200000, 0.02, 300], [500000, 0.015, 1300],
      [1000000, 0.01, 3800], [2000000, 0.009, 4800], [5000000, 0.008, 6800],
      [10000000, 0.007, 11800], [20000000, 0.006, 21800], [Infinity, 0.005, 41800]
    ];
    for (const [cap, rate, add] of brackets) {
      if (a <= cap) return Math.round(rate === 0 ? add : a * rate + add);
    }
    return 0;
  }
  function openFeeTool() {
    const body = `<form id="feeForm" class="wb-tool-form" autocomplete="off" onsubmit="return false">
      <div class="field-row">
        <div class="field"><label>诉讼标的额（万元）<span class="req">*</span></label><input class="input" type="number" id="feeAmount" min="0" step="0.1" value="100" inputmode="decimal"></div>
        <div class="field"><label>适用程序</label><select class="input" id="feeMode"><option value="1">普通程序（全额交纳）</option><option value="0.5">简易程序 / 调解结案（减半）</option></select></div>
      </div>
      <div id="feeResult"></div>
      <div class="wb-tool-note">${icon('info', 15)}<span>本工具仅按《诉讼费用交纳办法》估算财产案件一审案件受理费，不含保全费、公告费、鉴定费及律师代理费等；知识产权、劳动争议等按件收费案件不适用本估算，最终以法院核定为准。</span></div>
    </form>`;
    openWbModal({ title: '诉讼费估算', sub: '财产案件受理费 · 按标的额分段累计速算', body });
    const update = () => {
      const wan = Number($('#feeAmount').value);
      const mode = Number($('#feeMode').value) || 1;
      const box = $('#feeResult');
      if (!(wan > 0)) {
        box.innerHTML = `<div class="wb-result"><small>预估案件受理费</small><b>—</b><span>请输入大于 0 的诉讼标的额</span></div>`;
        return;
      }
      const full = calcCourtFee(wan);
      const fee = Math.round(full * mode);
      box.innerHTML = `<div class="wb-result">
        <small>${mode === 1 ? '预估案件受理费（普通程序 · 全额）' : '预估案件受理费（简易程序 / 调解结案 · 减半）'}</small>
        <b>¥${fee.toLocaleString('zh-CN')}</b>
        <span>按诉讼标的额 ¥${wan.toLocaleString('zh-CN')} 万元分段累计计算${mode === 1 ? '' : '，并适用减半交纳规则'}。</span>
        <div class="wb-fee-lines">
          <span>· 不超过 1 万元的，每件交纳 50 元；超过 1 万元至 10 万元部分按 2.5% 交纳</span>
          <span>· 全额受理费 ¥${full.toLocaleString('zh-CN')}${mode === 1 ? '' : ` · 减半后 ¥${fee.toLocaleString('zh-CN')}`}</span>
        </div>
      </div>`;
    };
    update();
    $('#feeAmount').addEventListener('input', update);
    $('#feeMode').addEventListener('change', update);
  }

  /* --- deadline --- */
  function addDaysByMode(startISO, days, mode) {
    const dt = parseISO(startISO);
    let remain = days;
    while (remain > 0) {
      dt.setDate(dt.getDate() + 1);
      if (mode === 'natural' || (dt.getDay() !== 0 && dt.getDay() !== 6)) remain--;
    }
    return dt;
  }
  function openDeadlineTool() {
    const body = `<form id="deadlineForm" class="wb-tool-form" autocomplete="off" onsubmit="return false">
      <div class="field-row">
        <div class="field"><label>起始日期</label><input class="input" type="date" id="dlStart" value="${todayISO()}"></div>
        <div class="field"><label>期限天数（1–365）</label><input class="input" type="number" id="dlDays" min="1" max="365" value="15" inputmode="numeric"></div>
      </div>
      <div class="field"><label>计算方式</label><select class="input" id="dlMode">
        <option value="natural">自然日（依次顺延，含周末）</option>
        <option value="work">工作日（跳过周六、周日）</option>
      </select></div>
      <div id="dlResult"></div>
      <div class="wb-tool-note">${icon('info', 15)}<span>期间开始的时和日不计算在期间内；期间届满的最后一日是法定休假日的，以休假日后的第一日为期间届满的日期。本工具未剔除法定节假日，正式适用请以法院、仲裁机构通知或法律规定为准。</span></div>
    </form>`;
    openWbModal({ title: '期限计算', sub: '诉讼期限 · 自然日 / 工作日推算', body });
    const update = () => {
      const start = $('#dlStart').value;
      const days = Math.max(0, Math.min(365, Math.round(Number($('#dlDays').value) || 0)));
      const mode = $('#dlMode').value;
      const box = $('#dlResult');
      if (!start || !days) {
        box.innerHTML = `<div class="wb-result"><small>期限届满日</small><b>—</b><span>请输入起始日期与 1–365 天的期限天数</span></div>`;
        return;
      }
      const dt = addDaysByMode(start, days, mode);
      const spanDays = Math.round((dt - parseISO(start)) / 86400000);
      const y = dt.getFullYear(), m = dt.getMonth() + 1, dd = dt.getDate();
      box.innerHTML = `<div class="wb-result">
        <small>期限届满日 · ${mode === 'natural' ? '自然日' : '工作日（跳过周末）'}</small>
        <b>${y}年${m}月${dd}日 · ${HC.weekNames[dt.getDay()]}</b>
        <span>自 ${start.replace(/-/g, '.')} 次日起算，期限 ${days} ${mode === 'natural' ? '个自然日' : '个工作日'}，实际日历天数为 ${spanDays} 天。</span>
      </div>`;
    };
    update();
    $('#dlStart').addEventListener('input', update);
    $('#dlDays').addEventListener('input', update);
    $('#dlMode').addEventListener('change', update);
  }

  /* --- conflict check --- */
  function runConflict(q) {
    const box = $('#cfResult');
    if (!box) return;
    const kw = String(q || '').trim();
    if (kw.length < 2) {
      box.innerHTML = `<div class="wb-cf-idle">${icon('info', 22)}<span>请至少输入 2 个字符的关键词后再检索</span></div>`;
      return;
    }
    const lower = kw.toLowerCase();
    const hits = [];
    HC.offices.forEach((meta) => {
      const od = store[meta.id];
      od.clients.forEach((c) => {
        if ([c.name, c.industry, c.contact, c.note].join(' ').toLowerCase().includes(lower)) {
          hits.push({ office: meta.city, kind: '客户档案', pill: 'pill-purple', title: c.name, desc: `${c.industry} · 联系人 ${c.contact} · ${c.level} 级客户 · ${c.since} 年起合作` });
        }
      });
      od.cases.forEach((c) => {
        if ([c.title, c.no, c.client, c.lead, c.type, c.summary, c.amountText, c.nextNode].join(' ').toLowerCase().includes(lower)) {
          hits.push({ office: meta.city, kind: '案件记录', pill: 'pill-gold', title: c.title, desc: `${c.no} · 委托方 ${c.client} · ${c.status} · 主办 ${c.lead}` });
        }
      });
    });
    if (!hits.length) {
      box.innerHTML = `<div class="wb-cf-clear">${icon('check-circle', 19)}<div><b>未发现直接冲突记录</b><small>六所客户与案件数据库中暂无与「${esc(kw)}」匹配的记录；仍建议人工复核关联主体、实际控制人及潜在间接冲突。</small></div></div>`;
      return;
    }
    const officeCount = new Set(hits.map((h) => h.office)).size;
    box.innerHTML = `<div class="wb-cf-summary">${icon('shield-alert', 15)}<span>共命中 <b>${hits.length}</b> 条记录，涉及 ${officeCount} 个事务所，请主办律师逐一核验并履行冲突审查程序</span></div>
      ${hits.map((h) => `<div class="wb-hit"><span class="pill ${h.pill}">${esc(h.office)} · ${esc(h.kind)}</span><div><b>${esc(h.title)}</b><small>${esc(h.desc)}</small></div></div>`).join('')}`;
  }
  function openConflictTool() {
    const d = office();
    const quick = Array.from(new Set([d.clients[0] && d.clients[0].name, '建设工程', '股权转让', '专利'].filter(Boolean))).slice(0, 4);
    const body = `<form id="conflictForm" autocomplete="off">
      <div class="field"><label>检索关键词（当事人 / 客户 / 相对方 / 案由）<span class="req">*</span></label>
        <div class="wb-conflict-row">
          <input class="input" id="cfKeyword" placeholder="如：华辰、星澜医药、建设工程…" maxlength="30" autocomplete="off">
          <button type="submit" class="btn btn-primary btn-sm">${icon('search', 15)}检索</button>
        </div>
      </div>
      <div class="wb-chips-quick"><span>快速检索：</span>${quick.map((k) => `<button type="button" class="wb-chip" data-conflict-q="${esc(k)}">${esc(k)}</button>`).join('')}</div>
      <div id="cfResult"><div class="wb-cf-idle">${icon('shield', 22)}<span>输入关键词后点击检索，将同步比对全国六所客户与案件数据</span></div></div>
      <div class="wb-tool-note">${icon('info', 15)}<span>检索结果基于工作台内的客户与案件档案，仅作利益冲突初筛参考，不构成正式冲突审查结论；立案前仍应完成书面冲突检索与审批流程。</span></div>
    </form>`;
    openWbModal({ title: '利益冲突检索', sub: '全国六所 · 客户与案件数据库同步比对', body });
    setTimeout(() => { const inp = $('#cfKeyword'); if (inp) inp.focus(); }, 80);
  }

  /* --- contract checklist --- */
  const CONTRACT_CHECKS = {
    sale: { name: '买卖合同', items: [
      '标的物名称、规格、数量及质量标准是否明确', '交付时间、地点、验收标准与风险转移节点', '价款、支付节点及逾期付款违约金约定',
      '质量异议期与瑕疵担保责任是否合理', '违约责任是否对等、可量化且可执行', '争议解决方式（诉讼管辖 / 仲裁）是否明确唯一'
    ] },
    service: { name: '服务 / 委托合同', items: [
      '服务范围、交付成果与验收标准是否清晰', '服务期限、里程碑节点与双方配合义务', '服务费用及分期支付条件是否与交付挂钩',
      '交付成果的知识产权归属与授权范围', '保密、个人信息保护与数据合规条款', '提前解除条件、违约责任与争议解决条款'
    ] },
    equity: { name: '股权转让合同', items: [
      '标的股权权属是否清晰，有无质押、冻结或代持', '其他股东放弃优先购买权的书面文件是否齐备', '交割先决条件、工商变更与资料交接安排',
      '估值调整机制、价款支付节点与资金监管', '陈述保证、竞业限制及违约责任条款', '历史债务、税务及或有负债的承担与追偿安排'
    ] },
    labor: { name: '劳动合同', items: [
      '岗位职责、工作地点与工时制度约定', '试用期期限、录用条件与考核标准', '薪酬结构、绩效发放与加班费计算基数',
      '社会保险、住房公积金及福利待遇', '保密义务、竞业限制范围及经济补偿', '解除与终止条件、通知送达与争议解决'
    ] },
    lease: { name: '租赁合同', items: [
      '租赁物位置、面积、权属证明与使用用途', '租期、免租期、续租条件与优先承租权', '租金、押金、递增机制与支付方式',
      '维修责任、装修添附及转租限制', '提前解约条件、违约金与不可抗力安排', '到期腾退交接、费用结算与争议解决'
    ] }
  };
  function openContractTool() {
    let cur = 'sale';
    let checked = new Set();
    const body = `<div class="field"><label>选择合同类型</label>
        <select class="input" id="ctType">${Object.entries(CONTRACT_CHECKS).map(([k, v]) => `<option value="${k}">${esc(v.name)}</option>`).join('')}</select>
      </div>
      <div class="wb-ct-head"><b>审查要点清单</b><span id="ctCount"></span></div>
      <div id="ctList"></div>
      <div class="wb-tool-note">${icon('info', 15)}<span>点击条目即可标记“已核对”。本清单用于内部审查核对，具体审查结论应结合合同文本与交易背景判断。</span></div>`;
    openWbModal({ title: '合同审查清单', sub: '按合同类型逐项核对关键风险点', body });
    const render = () => {
      const def = CONTRACT_CHECKS[cur];
      $('#ctList').innerHTML = def.items.map((it, i) => `<label class="wb-check"><input type="checkbox" data-ct-idx="${i}" ${checked.has(i) ? 'checked' : ''}><span>${esc(it)}</span></label>`).join('');
      $('#ctCount').textContent = `已核对 ${checked.size} / ${def.items.length}`;
    };
    render();
    $('#ctType').addEventListener('change', (e) => { cur = e.target.value; checked = new Set(); render(); });
    $('#ctList').addEventListener('change', (e) => {
      const idx = Number(e.target.dataset.ctIdx);
      if (Number.isNaN(idx)) return;
      if (e.target.checked) checked.add(idx); else checked.delete(idx);
      $('#ctCount').textContent = `已核对 ${checked.size} / ${CONTRACT_CHECKS[cur].items.length}`;
    });
  }

  /* ============================================================
     Search palette
     ============================================================ */
  function renderPalette(q) {
    const d = office(), meta = officeMeta();
    const kw = String(q || '').trim().toLowerCase();
    const box = $('#wbPaletteResults');
    if (!box) return;
    const match = (fields) => !kw || fields.join(' ').toLowerCase().includes(kw);
    const cases = d.cases.filter((c) => match([c.title, c.no, c.client, c.lead, c.type]));
    const clients = d.clients.filter((c) => match([c.name, c.industry, c.contact, c.level]));
    const docs = d.documents.filter((x) => match([x.title, x.type, x.caseNo || '', x.status]));
    let html = '';
    const addGroup = (label, list, kind, ic, renderItem) => {
      if (!list.length) return;
      html += `<div class="wb-palette-group">${label} · ${list.length}</div>`;
      html += list.slice(0, 4).map((it) => {
        const r = renderItem(it);
        return `<button type="button" class="wb-palette-item" data-palette-kind="${kind}" data-palette-id="${esc(it.id)}">
          <span class="ic">${icon(ic, 16)}</span>
          <span class="wb-pi-main"><b>${esc(r.t)}</b><small>${esc(r.s)}</small></span>
          ${icon('arrow-up-right', 14)}
        </button>`;
      }).join('');
    };
    addGroup('案件', cases, 'case', 'briefcase', (c) => ({ t: c.title, s: `${c.no} · ${c.client} · ${c.status}` }));
    addGroup('客户', clients, 'client', 'users', (c) => ({ t: c.name, s: `${c.industry} · ${c.level} 级客户 · 联系人 ${c.contact}` }));
    addGroup('文书', docs, 'doc', 'file-text', (x) => ({ t: x.title, s: `${x.type} · ${x.caseNo || '未关联案件'} · ${x.status}` }));
    if (!html) {
      html = `<div class="wb-palette-empty">${icon('search', 24)}<span>未找到与「${esc(String(q).trim())}」匹配的结果<br>试试搜索案件名称、案号、客户名称或文书类型</span></div>`;
    }
    box.innerHTML = html;
  }
  function openSearchPalette() {
    closePopovers();
    closeSidebar();
    const body = `<div class="wb-palette-input">${icon('search', 18)}<input type="text" id="wbPaletteInput" placeholder="搜索案件、客户、文书…" autocomplete="off" maxlength="40"><kbd>ESC</kbd></div><div id="wbPaletteResults"></div>`;
    openWbModal({ title: '全局搜索', sub: `汉宸${officeMeta().city}事务所 · 案件 / 客户 / 文书`, body });
    renderPalette('');
    setTimeout(() => { const inp = $('#wbPaletteInput'); if (inp) inp.focus(); }, 80);
  }

  /* ============================================================
     New menu / handlers
     ============================================================ */
  function handleNew(kind) {
    closePopovers();
    closeSidebar();
    if (kind === 'case') openNewCaseModal();
    else if (kind === 'todo') openNewTodoModal();
    else if (kind === 'doc') openGenerateDocModal();
    else if (kind === 'client') openNewClientModal();
  }

  /* ============================================================
     Event delegation
     ============================================================ */
  document.addEventListener('click', (e) => {
    const t = e.target instanceof Element ? e.target : null;
    if (!t) return;
    const hit = (sel) => t.closest(sel);
    const inCity = hit('.wb-city-wrap');
    const inNew = hit('.wb-new-wrap');
    const inBell = hit('#wbBellBtn') || hit('#wbNotifPanel');
    if (!inCity && $('#cityMenu') && !$('#cityMenu').hidden) setPop('#cityMenu', '#cityBtn', false);
    if (!inNew && $('#wbNewMenu') && !$('#wbNewMenu').hidden) setPop('#wbNewMenu', '#wbNewBtn', false);
    if (!inBell && $('#wbNotifPanel') && !$('#wbNotifPanel').hidden) setPop('#wbNotifPanel', '#wbBellBtn', false);

    let el;
    if (hit('#cityBtn')) { togglePop('#cityMenu', '#cityBtn'); return; }
    if (hit('#wbNewBtn')) { togglePop('#wbNewMenu', '#wbNewBtn'); return; }
    if (hit('#wbBellBtn')) { togglePop('#wbNotifPanel', '#wbBellBtn'); return; }
    if (hit('#wbSearchTrigger')) { openSearchPalette(); return; }
    if (hit('#wbBurger')) { openSidebar(); return; }

    if ((el = hit('[data-city]'))) { switchOffice(el.dataset.city); return; }
    if ((el = hit('[data-switch-office]'))) { switchOffice(el.dataset.switchOffice, { keepView: true }); return; }
    if ((el = hit('[data-view]'))) { goView(el.dataset.view); return; }
    if ((el = hit('[data-go]'))) { goView(el.dataset.go); return; }
    if ((el = hit('[data-new]'))) { handleNew(el.dataset.new); return; }
    if ((el = hit('[data-template]'))) { openGenerateDocModal({ templateId: el.dataset.template }); return; }
    if ((el = hit('[data-tool]'))) { openTool(el.dataset.tool); return; }
    if ((el = hit('[data-case-advance]'))) { advanceCase(el.dataset.caseAdvance); return; }
    if ((el = hit('[data-doc-new-for]'))) { const cid = el.dataset.docNewFor; closeSheet(); openGenerateDocModal({ caseId: cid }); return; }
    if ((el = hit('[data-case-new-for]'))) {
      const cid = el.dataset.caseNewFor;
      const c = office().clients.find((x) => x.id === cid);
      closeSheet();
      openNewCaseModal({ client: c ? c.name : '' });
      return;
    }
    if ((el = hit('[data-consult-note]'))) { if (state.activeClientId) openFollowModal(state.activeClientId); return; }
    if ((el = hit('[data-case]'))) { openCaseDrawer(el.dataset.case); return; }
    if ((el = hit('[data-client]'))) { openClientDrawer(el.dataset.client); return; }
    if ((el = hit('[data-doc-copy]'))) { copyDoc(el.dataset.docCopy); return; }
    if ((el = hit('[data-doc-download]'))) { downloadDoc(el.dataset.docDownload); return; }
    if ((el = hit('[data-doc-preview]'))) { openDocSheet(el.dataset.docPreview); return; }
    if ((el = hit('[data-doc-row]'))) { openDocSheet(el.dataset.docRow); return; }
    if ((el = hit('[data-case-filter]'))) { state.caseFilter = el.dataset.caseFilter; refreshView(); return; }
    if ((el = hit('[data-sched-day]'))) { state.scheduleDay = Number(el.dataset.schedDay) || 0; refreshView(); return; }
    if ((el = hit('[data-task-filter]'))) { state.taskFilter = el.dataset.taskFilter; refreshView(); return; }
    if ((el = hit('[data-invoice-pay]'))) { openPaymentModal(el.dataset.invoicePay); return; }
    if ((el = hit('[data-payment-open]'))) { openPaymentModal(); return; }
    if ((el = hit('[data-close-wbmodal]'))) { closeWbModal(); return; }
    if ((el = hit('[data-sheet-close]'))) { closeSheet(); return; }
    if ((el = hit('[data-notif-read-all]'))) {
      office().notifications.forEach((n) => { n.unread = false; });
      renderTopbar();
      toast('全部通知已标为已读', 'check-circle');
      return;
    }
    if ((el = hit('[data-notif-id]'))) {
      const n = office().notifications.find((x) => x.id === el.dataset.notifId);
      if (n && n.unread) { n.unread = false; renderTopbar(); toast(`已读：${n.title}`, 'bell'); }
      return;
    }
    if ((el = hit('[data-mnav-more]'))) { openSidebar(); return; }
    if ((el = hit('[data-conflict-q]'))) {
      const inp = $('#cfKeyword');
      if (inp) { inp.value = el.dataset.conflictQ; runConflict(inp.value); }
      return;
    }
    if ((el = hit('[data-palette-kind]'))) {
      const kind = el.dataset.paletteKind, id = el.dataset.paletteId;
      closeWbModal();
      if (kind === 'case') openCaseDrawer(id);
      else if (kind === 'client') openClientDrawer(id);
      else if (kind === 'doc') openDocSheet(id);
      return;
    }
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    const cb = t.closest('[data-todo-toggle]');
    if (cb) {
      const d = office();
      const todo = d.todos.find((x) => x.id === cb.dataset.todoToggle);
      if (!todo) return;
      todo.done = cb.checked;
      renderAll();
      toast(todo.done ? `已完成：${todo.title}` : `已恢复待办：${todo.title}`, todo.done ? 'check-circle' : 'rotate-ccw');
    }
  });

  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!(form instanceof HTMLFormElement)) return;
    if (form.id === 'wbQuickTodoForm') {
      e.preventDefault();
      const input = $('#wbQuickTodoInput');
      if (!input) return;
      const val = input.value.trim();
      if (!val) { input.focus(); return; }
      addTodo({ title: val, priority: '普通', dueInDays: 1, tag: '速记' });
      renderAll();
      toast(`已添加待办：${val}`, 'check-circle');
      const next = $('#wbQuickTodoInput');
      if (next) next.focus();
      return;
    }
    if (form.id === 'conflictForm') {
      e.preventDefault();
      if (window.__runConflict) window.__runConflict($('#cfKeyword') ? $('#cfKeyword').value : '');
    }
    if (form.id === 'feeForm' || form.id === 'deadlineForm') e.preventDefault();
  });

  document.addEventListener('input', (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    if (t.id === 'caseSearchInput') {
      state.caseQuery = t.value;
      const list = $('#casesList');
      if (list) list.innerHTML = casesListHTML(filteredCases());
      return;
    }
    if (t.id === 'wbPaletteInput') { renderPalette(t.value); }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if ($('#wbModal').classList.contains('open')) { closeWbModal(); return; }
      if ($('#wbSheetBackdrop').classList.contains('open')) { closeSheet(); return; }
      if ($('#wbSidebar').classList.contains('open')) { closeSidebar(); return; }
      if (!$('#cityMenu').hidden || !$('#wbNewMenu').hidden || !$('#wbNotifPanel').hidden) { closePopovers(); return; }
    }
    const wbViewEl = document.getElementById('wbView');
    if ((!wbViewEl || !wbViewEl.hidden) && (e.ctrlKey || e.metaKey) && String(e.key || '').toLowerCase() === 'k') {
      e.preventDefault();
      openSearchPalette();
    }
  });

  /* ============================================================
     Static bindings & init
     ============================================================ */
  window.__runConflict = runConflict;
  window.__wbEnter = function (officeId) {
    if (officeId && OFFICE_IDS.includes(officeId)) switchOffice(officeId, { keepView: true });
    if (state.view !== 'overview') goView('overview');
    else { renderTopbar(); window.scrollTo(0, 0); }
  };

  function init() {
    $('#wbSheetClose').addEventListener('click', closeSheet);
    $('#wbSheetBackdrop').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeSheet(); });
    $('#wbModal').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeWbModal(); });
    $('#wbSidebarBackdrop').addEventListener('click', closeSidebar);
    renderAll();
  }
  init();
})();
