/* =========================================================================
   components.js — shared header, footer, alert bar, sticky promo
   hardwaresys design system · vanilla JS
   Drop <script src="/js/components.js" defer></script> into every page.
   Each page needs four placeholder elements:
     <div id="hw-alert"></div>
     <header id="hw-header"></header>
     <footer id="hw-footer"></footer>
     <div id="hw-promo"></div>
   Set data-page on <body> to highlight the active nav item:
     home | servers | networking | storage | how-we-work | why-us
   ========================================================================= */

(function () {
  'use strict';

  /* ----- constants ------------------------------------------------------ */
  var SCROLL_THRESHOLD = 40;

  var NAV_ITEMS = [
    { label: 'Servers',     href: '/servers/',      page: 'servers' },
    { label: 'Networking',  href: '/servers/',      page: 'networking' },
    { label: 'Storage',     href: '/servers/',      page: 'storage' },
    { label: 'How we work', href: '/#how-we-work',  page: 'how-we-work' },
    { label: 'Why us',      href: '/about/',        page: 'why-us' }
  ];

  /* ----- diagonal-line texture (shared SVG data URI) -------------------- */
  var TEXTURE_OVERLAY =
    '<div style="position:absolute;inset:0;pointer-events:none;opacity:0.04;' +
    'background-image:url(\'data:image/svg+xml,' +
    encodeURIComponent(
      '<svg width="6" height="6" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M0 6L6 0" stroke="#fff" stroke-width=".5"/></svg>'
    ) + '\');background-repeat:repeat"></div>';

  /* ----- alert bar ------------------------------------------------------ */
  function renderAlertBar() {
    return (
      '<div style="position:relative;background:#0E1117;color:#fff;padding:11px 24px;' +
      'font-size:13px;display:flex;align-items:center;justify-content:center;gap:8px;' +
      'flex-wrap:wrap;text-align:center;overflow:hidden">' +
        TEXTURE_OVERLAY +
        '<div style="position:relative;display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap">' +
          '<i class="ti ti-alert-triangle-filled" style="font-size:14px;color:#D97757;flex-shrink:0"></i>' +
          '<span>Memory &amp; storage shortage in 2026 — lock supply now.</span>' +
          '<a href="/quote/" style="color:#D97757;text-decoration:underline;font-weight:500;white-space:nowrap">' +
            'Talk to a specialist →' +
          '</a>' +
        '</div>' +
      '</div>'
    );
  }

  /* ----- header --------------------------------------------------------- */
  function renderHeader(activePage) {
    var navHtml = NAV_ITEMS.map(function (item) {
      var isActive = item.page === activePage;
      var style = isActive
        ? 'color:#0E1117;font-weight:500;border-bottom:1.5px solid #D97757;padding-bottom:3px;text-decoration:none'
        : 'color:#4B5563;text-decoration:none';
      return '<a href="' + item.href + '" style="' + style + '">' + item.label + '</a>';
    }).join('');

    return (
      /* outer wrapper — sticky + blur */
      '<div id="hw-header-inner" style="' +
        'padding:18px 36px;display:flex;align-items:center;justify-content:space-between;' +
        'border-bottom:0.5px solid transparent;background:rgba(247,247,245,0.85);' +
        'position:sticky;top:0;z-index:50;backdrop-filter:blur(12px);' +
        '-webkit-backdrop-filter:blur(12px);transition:border-color 0.2s ease' +
      '">' +
        /* left: wordmark + desktop nav */
        '<div style="display:flex;align-items:center;gap:40px">' +
          '<a href="/" style="text-decoration:none;color:inherit">' +
            '<span style="font-family:Geist,sans-serif;font-weight:800;font-size:24px;' +
            'letter-spacing:-0.045em;display:inline-flex;align-items:baseline">' +
              'hardwaresys' +
              '<span style="width:7px;height:7px;border-radius:50%;background:#D97757;' +
              'display:inline-block;margin-left:3px;margin-bottom:4px"></span>' +
            '</span>' +
          '</a>' +
          '<nav id="hw-nav-desktop" style="display:flex;gap:26px;font-size:14px;color:#4B5563">' +
            navHtml +
          '</nav>' +
        '</div>' +
        /* right: lang + CTA + hamburger */
        '<div style="display:flex;gap:16px;align-items:center">' +
          '<span id="hw-lang" style="font-family:Geist Mono,monospace;font-size:11px;color:#6B7280">EN · AR · FR</span>' +
          '<a href="/quote/" style="text-decoration:none">' +
            '<button class="hw-btn-cta" style="' +
              'background:#D97757;color:#fff;border:none;font-family:inherit;font-size:13px;' +
              'font-weight:500;padding:10px 18px;border-radius:7px;cursor:pointer;' +
              'transition:transform 0.15s ease,box-shadow 0.15s ease;white-space:nowrap' +
            '">Request a quote</button>' +
          '</a>' +
          /* hamburger — hidden on desktop */
          '<button id="hw-hamburger" aria-label="Toggle navigation" style="' +
            'display:none;background:none;border:none;cursor:pointer;padding:4px;' +
            'color:#0E1117;font-size:0;line-height:0' +
          '">' +
            '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
            'stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/>' +
            '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +
      /* mobile nav drawer — hidden by default */
      '<div id="hw-nav-mobile" style="' +
        'display:none;background:#F7F7F5;border-bottom:0.5px solid #E5E7EB;' +
        'padding:12px 36px 20px;flex-direction:column;gap:2px' +
      '">' +
        NAV_ITEMS.map(function (item) {
          var isActive = item.page === activePage;
          var mStyle = isActive
            ? 'display:block;padding:10px 0;font-size:15px;color:#0E1117;font-weight:500;text-decoration:none;border-left:2px solid #D97757;padding-left:12px'
            : 'display:block;padding:10px 0;font-size:15px;color:#4B5563;text-decoration:none;padding-left:14px';
          return '<a href="' + item.href + '" style="' + mStyle + '">' + item.label + '</a>';
        }).join('') +
        '<div style="padding:14px 0 4px 14px">' +
          '<a href="/quote/" style="text-decoration:none">' +
            '<button style="' +
              'background:#D97757;color:#fff;border:none;font-family:inherit;font-size:14px;' +
              'font-weight:500;padding:12px 22px;border-radius:7px;cursor:pointer;width:100%' +
            '">Request a quote →</button>' +
          '</a>' +
        '</div>' +
      '</div>'
    );
  }

  /* ----- footer --------------------------------------------------------- */
  function renderFooter() {
    return (
      '<div style="' +
        'padding:36px;display:flex;justify-content:space-between;align-items:center;' +
        'background:#0E1117;color:#9CA3AF;flex-wrap:wrap;gap:14px' +
      '">' +
        '<a href="/" style="text-decoration:none;color:#fff">' +
          '<span style="font-family:Geist,sans-serif;font-weight:800;font-size:18px;' +
          'letter-spacing:-0.045em;display:inline-flex;align-items:baseline">' +
            'hardwaresys' +
            '<span style="width:6px;height:6px;border-radius:50%;background:#D97757;' +
            'display:inline-block;margin-left:3px;margin-bottom:3px"></span>' +
          '</span>' +
        '</a>' +
        '<span style="font-family:Geist Mono,monospace;font-size:11px;color:#9CA3AF">' +
          'Shenzhen office · Dubai presence · Privacy · Terms · Contact' +
        '</span>' +
      '</div>'
    );
  }

  /* ----- sticky promo bar ----------------------------------------------- */
  function renderStickyPromo() {
    return (
      '<div id="promo-bar" style="' +
        'position:fixed;bottom:0;left:0;right:0;background:#0F4C4C;color:#fff;' +
        'padding:14px 24px;display:flex;align-items:center;justify-content:space-between;' +
        'gap:16px;border-top:2px solid #D97757;z-index:100;' +
        'box-shadow:0 -4px 24px rgba(0,0,0,0.12);overflow:hidden' +
      '">' +
        TEXTURE_OVERLAY +
        '<div style="position:relative;display:flex;align-items:center;gap:14px">' +
          '<div style="' +
            'background:#D97757;width:46px;height:46px;border-radius:50%;' +
            'display:flex;align-items:center;justify-content:center;flex-shrink:0' +
          '">' +
            '<i class="ti ti-percentage" style="font-size:24px;color:#fff"></i>' +
          '</div>' +
          '<div>' +
            '<p style="font-size:14px;font-weight:700;margin:0 0 2px">Every model · also in refurbished</p>' +
            '<p style="font-size:12px;color:#A5C5C2;margin:0">Save ~40%, same 1-yr warranty, same QC</p>' +
          '</div>' +
        '</div>' +
        '<a href="/#how-we-work" style="text-decoration:none;position:relative">' +
          '<button style="' +
            'background:#D97757;color:#fff;border:none;font-family:inherit;font-size:14px;' +
            'font-weight:500;padding:11px 18px;border-radius:7px;cursor:pointer;white-space:nowrap;' +
            'transition:transform 0.15s ease,box-shadow 0.15s ease' +
          '">See how it works →</button>' +
        '</a>' +
      '</div>'
    );
  }

  /* ----- responsive styles (injected once) ------------------------------ */
  function injectResponsiveStyles() {
    var style = document.createElement('style');
    style.textContent =
      /* CTA button hover */
      '.hw-btn-cta:hover{transform:translateY(-1px);box-shadow:0 6px 18px rgba(217,119,87,0.28)}' +
      /* mobile breakpoint */
      '@media(max-width:768px){' +
        '#hw-nav-desktop{display:none !important}' +
        '#hw-hamburger{display:inline-block !important}' +
        '#hw-lang{display:none !important}' +
        '#hw-header-inner{padding:14px 22px !important}' +
        '#promo-bar{padding:12px 16px !important;flex-wrap:wrap !important;gap:10px !important}' +
      '}' +
      /* large screens: keep desktop nav visible even if mobile menu toggled */
      '@media(min-width:769px){' +
        '#hw-nav-mobile{display:none !important}' +
      '}';
    document.head.appendChild(style);
  }

  /* ----- init ----------------------------------------------------------- */
  function init() {
    var alertEl  = document.getElementById('hw-alert');
    var headerEl = document.getElementById('hw-header');
    var footerEl = document.getElementById('hw-footer');
    var promoEl  = document.getElementById('hw-promo');

    var activePage = (document.body.dataset && document.body.dataset.page) || 'home';

    if (alertEl)  alertEl.innerHTML  = renderAlertBar();
    if (headerEl) headerEl.innerHTML = renderHeader(activePage);
    if (footerEl) footerEl.innerHTML = renderFooter();
    if (promoEl)  promoEl.innerHTML  = renderStickyPromo();

    injectResponsiveStyles();

    /* --- mobile hamburger toggle --- */
    var hamburger  = document.getElementById('hw-hamburger');
    var mobileNav  = document.getElementById('hw-nav-mobile');
    var menuOpen   = false;

    if (hamburger && mobileNav) {
      hamburger.addEventListener('click', function () {
        menuOpen = !menuOpen;
        mobileNav.style.display = menuOpen ? 'flex' : 'none';
        /* swap icon to X when open */
        hamburger.innerHTML = menuOpen
          ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
            'stroke-width="2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/>' +
            '<line x1="6" y1="18" x2="18" y2="6"/></svg>'
          : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
            'stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/>' +
            '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
      });
    }

    /* --- scroll: show header border after threshold --- */
    var headerInner = document.getElementById('hw-header-inner');
    if (headerInner) {
      var ticking = false;
      window.addEventListener('scroll', function () {
        if (!ticking) {
          window.requestAnimationFrame(function () {
            if (window.scrollY > SCROLL_THRESHOLD) {
              headerInner.style.borderBottomColor = '#E5E7EB';
              headerInner.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)';
            } else {
              headerInner.style.borderBottomColor = 'transparent';
              headerInner.style.boxShadow = 'none';
            }
            ticking = false;
          });
          ticking = true;
        }
      }, { passive: true });
    }
  }

  /* ----- boot ----------------------------------------------------------- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
