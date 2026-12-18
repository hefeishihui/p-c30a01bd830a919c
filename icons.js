(function () {
  const P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
    'chevron-down': '<path d="M6 9l6 6 6-6"/>',
    'chevron-right': '<path d="M9 6l6 6-6 6"/>',
    'chevron-left': '<path d="M15 6l-6 6 6 6"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
    'arrow-up-right': '<path d="M7 17L17 7"/><path d="M8 7h9v9"/>',
    menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
    x: '<path d="M6 6l12 12"/><path d="M18 6L6 18"/>',
    'map-pin': '<path d="M12 21s7-5.4 7-11a7 7 0 10-14 0c0 5.6 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
    phone: '<path d="M5 3h3.5l1.5 5-2.2 1.4a14 14 0 006.3 6.3L15.5 14l5 1.5V19a2 2 0 01-2.2 2A16 16 0 013 5.2 2 2 0 015 3z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18"/><path d="M8 3v4"/><path d="M16 3v4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    shield: '<path d="M12 3l7.5 3v5.6c0 4.6-3.1 7.8-7.5 9.4-4.4-1.6-7.5-4.8-7.5-9.4V6L12 3z"/><path d="M9 12l2.2 2.2L15.2 10"/>',
    scale: '<path d="M12 3v18"/><path d="M5 6h14"/><path d="M5 6l-3 6.5a3.4 3.4 0 006.8 0L6 6"/><path d="M19 6l-3 6.5a3.4 3.4 0 006.8 0L20 6"/><path d="M8 21h8"/><path d="M8.8 6h6.4"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h1.5"/><path d="M13.5 7H15"/><path d="M9 11h1.5"/><path d="M13.5 11H15"/><path d="M9 15h1.5"/><path d="M13.5 15H15"/><path d="M10 21v-3h4v3"/>',
    'trending-up': '<path d="M3 17l6-6 4 4 8-8.5"/><path d="M15 6.5h6v6"/>',
    badge: '<path d="M12 3l2.2 1.7 2.8-.2.9 2.6 2.3 1.6-.9 2.6.9 2.6-2.3 1.6-.9 2.6-2.8-.2L12 20l-2.2-1.5-2.8.2-.9-2.6-2.3-1.6.9-2.6-.9-2.6 2.3-1.6.9-2.6 2.8.2L12 3z"/><path d="M8.6 11.8l2.2 2.2 4.6-4.8"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 12h6"/><path d="M9 16h4"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.4-3.4 2.8-5.2 6-5.2s5.6 1.8 6 5.2"/><circle cx="17" cy="9" r="2.4"/><path d="M16.2 14.8c2.5.2 4.2 1.8 4.6 4.4"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/><path d="M3 12h18"/><path d="M10 12v2h4v-2"/>',
    landmark: '<path d="M3 21h18"/><path d="M5 18v-7"/><path d="M9.5 18v-7"/><path d="M14.5 18v-7"/><path d="M19 18v-7"/><path d="M12 3l9 5H3l9-5z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    heart: '<path d="M12 20s-7.5-4.4-7.5-10.2A4.3 4.3 0 0112 7.2a4.3 4.3 0 017.5 2.6C19.5 15.6 12 20 12 20z"/>',
    home: '<path d="M3 10.8L12 3l9 7.8"/><path d="M5.5 9.5V21h13V9.5"/><path d="M9.5 21v-6h5v6"/>',
    newspaper: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 8h6"/><path d="M7 12h10"/><path d="M7 16h10"/><path d="M16 8h1"/>',
    'book-open': '<path d="M12 6.5C10.5 5 8.2 4.5 3 4.8v14c5.2-.3 7.5.2 9 1.7 1.5-1.5 3.8-2 9-1.7v-14c-5.2-.3-7.5.2-9 1.7z"/><path d="M12 6.5v14"/>',
    'file-text': '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6"/><path d="M9 16h6"/>',
    bell: '<path d="M6 9a6 6 0 1112 0c0 5 2 6 2 6H4s2-1 2-6z"/><path d="M10 19a2.2 2.2 0 004 0"/>',
    calculator: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><rect x="8" y="6.5" width="8" height="3" rx=".8"/><path d="M8.5 13h.01"/><path d="M12 13h.01"/><path d="M15.5 13h.01"/><path d="M8.5 16.5h.01"/><path d="M12 16.5h.01"/><path d="M15.5 16.5h.01"/>',
    folder: '<path d="M3 7a2 2 0 012-2h4l2 2.5h8a2 2 0 012 2V18a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4 3.3-6 8-6s7.4 2 8 6"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>',
    download: '<path d="M12 4v11"/><path d="M7.5 11l4.5 4.5L16.5 11"/><path d="M4 20h16"/>',
    eye: '<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    sparkles: '<path d="M12 3l1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>',
    'check-circle': '<circle cx="12" cy="12" r="9"/><path d="M8.2 12.2l2.5 2.5 5.1-5.4"/>',
    alert: '<path d="M12 3.5L21.5 20h-19L12 3.5z"/><path d="M12 9.5v4.5"/><path d="M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.8h.01"/>',
    filter: '<path d="M4 6h16"/><path d="M7 12h10"/><path d="M10 18h4"/>',
    'more-horizontal': '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    'refresh-cw': '<path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M6.2 8.2A7 7 0 0119.5 12"/><path d="M17.8 15.8A7 7 0 014.5 12"/>',
    network: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M12 7.5v5"/><path d="M10.2 14.2L6.8 16"/><path d="M13.8 14.2l3.4 1.8"/>',
    receipt: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2V3z"/><path d="M9 8h6"/><path d="M9 12h6"/><path d="M9 16h3"/>',
    wallet: '<path d="M4 7a2.5 2.5 0 012.5-2.5H18V8"/><rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M16 13.5h2"/><path d="M3 10h18"/>',
    pen: '<path d="M4 20l4.2-1 10.6-10.6a2.2 2.2 0 00-3.2-3.2L5 15.8 4 20z"/><path d="M14.5 6.5l3 3"/>',
    layout: '<rect x="3" y="3" width="8" height="10" rx="2"/><rect x="13" y="3" width="8" height="6" rx="2"/><rect x="13" y="11" width="8" height="10" rx="2"/><rect x="3" y="15" width="8" height="6" rx="2"/>',
    'rotate-ccw': '<path d="M4 9V4h5"/><path d="M4.6 9A8 8 0 1112 20a8 8 0 01-6.7-3.7"/>',
    'shield-alert': '<path d="M12 3l7.5 3v5.6c0 4.6-3.1 7.8-7.5 9.4-4.4-1.6-7.5-4.8-7.5-9.4V6L12 3z"/><path d="M12 8.5V13"/><path d="M12 16.2h.01"/>',
    quote: '<path d="M9.5 6.5C6.5 8 5 10.5 5 14v4h5v-5H7.2c.1-1.8.9-3 2.8-4l-.5-2.5z"/><path d="M18.5 6.5C15.5 8 14 10.5 14 14v4h5v-5h-2.8c.1-1.8.9-3 2.8-4l-.5-2.5z"/>',
    handshake: '<path d="M3 11l4-4 5 1 4-1 5 4"/><path d="M7 7v7l4 4a1.5 1.5 0 002.2 0L16 15"/><path d="M16 12l-2-2"/><path d="M3 11v4l3 1"/><path d="M21 11v4l-3 1"/>',
    send: '<path d="M21 3L10.5 13.5"/><path d="M21 3l-6.5 18-4-7.5L3 9.5 21 3z"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 018 0v3"/>',
    star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5z"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
    'check-square': '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l2.6 2.6L16 9"/>',
    'bar-chart': '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    'external-link': '<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v4a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2h4"/>',
    'trash-2': '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v5"/><path d="M14 11v5"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 17l9 5 9-5"/>'
  };

  window.HC = window.HC || {};
  window.HC.icon = function (name, size = 20, stroke = 1.8) {
    const body = P[name] || P.info;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  };
  window.HC.hydrateIcons = function (root = document) {
    root.querySelectorAll('[data-icon]').forEach(el => {
      el.innerHTML = window.HC.icon(el.dataset.icon, Number(el.dataset.size || 20), Number(el.dataset.stroke || 1.8));
    });
  };
})();
