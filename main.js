/* ==========================================================================
   GOOGLE ANALYTICS 4 (GA4) — GLOBAL TAG INJECTION (G-DJZJJGL1RC)
   ========================================================================== */
const GA4_MEASUREMENT_ID = 'G-DJZJJGL1RC';

(function initHarrisonAnalytics() {
  if (!GA4_MEASUREMENT_ID || window.__harrisonGa4Initialized) return;
  window.__harrisonGa4Initialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA4_MEASUREMENT_ID);

  const gaScript = document.createElement('script');
  gaScript.async = true;
  gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_MEASUREMENT_ID)}`;
  document.head.appendChild(gaScript);

  if (!document.querySelector('link[rel="canonical"]') && window.location.protocol.startsWith('http')) {
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = `${window.location.origin}${window.location.pathname}`;
    document.head.appendChild(canonical);
  }
})();

/* ==========================================================================
   Harrison Exchange (harrisonexchange.com) — Core Theme & Component Engine
   ========================================================================== */

(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'harrison-theme';
  const ROBLOX_URL = 'https://www.roblox.com/communities/1095716944/Harrison-Exchange#!/about';
  const YOUTUBE_URL = 'https://www.youtube.com/@HarrisonExchange';
  const INSTAGRAM_URL = 'https://www.instagram.com/Harrison_Exchange/';
  const CONTACT_EMAIL = 'exchange@harrisonarbitrage.com';

  const SOCIAL_SVGS = {
    roblox:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.16 2L2 18.84 18.84 22 22 5.16 5.16 2zm8.88 12.16l-4.2-.79.79-4.2 4.2.79-.79 4.2z"/></svg>',
    youtube:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.12C19.54 3.58 12 3.58 12 3.58s-7.54 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.12c1.86.5 9.4.5 9.4.5s7.54 0 9.4-.5a3 3 0 0 0 2.1-2.12A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.25 3.6-6.25 3.6z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.22.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.22a3.7 3.7 0 0 1-.9 1.38 3.7 3.7 0 0 1-1.38.9c-.42.16-1.05.36-2.22.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.05-.41-2.22-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.22-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.86 5.86 0 0 0-2.12 1.38A5.86 5.86 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.12a5.86 5.86 0 0 0 2.12 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 0 0 2.12-1.38 5.86 5.86 0 0 0 1.38-2.12c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 0 0-1.38-2.12A5.86 5.86 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/></svg>'
  };

  function getSavedTheme() {
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      return stored === 'light' ? 'light' : 'dark';
    } catch (err) {
      return 'dark';
    }
  }

  function applyTheme(theme) {
    const resolved = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', resolved);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, resolved);
    } catch (err) {
      // Ignore storage restrictions in private browsing modes.
    }
    syncThemeMediaAssets(resolved);
  }

  function restoreSavedTheme() {
    const initial = getSavedTheme();
    document.documentElement.setAttribute('data-theme', initial);
    return initial;
  }

  function syncThemeMediaAssets(forcedTheme) {
    const theme = forcedTheme || document.documentElement.getAttribute('data-theme') || 'dark';
    const mode = theme === 'light' ? 'Light' : 'Dark';

    document.querySelectorAll('.theme-brand-logo').forEach(function (img) {
      const targetSrc = 'Harrison_Exchange_' + mode + '.jpg';
      if (img.getAttribute('src') !== targetSrc) {
        img.setAttribute('src', targetSrc);
      }
    });

    document.querySelectorAll('.theme-brand-9x16').forEach(function (img) {
      const targetSrc = 'Harrison_Exchange_' + mode + '_9x16.jpg';
      if (img.getAttribute('src') !== targetSrc) {
        img.setAttribute('src', targetSrc);
      }
    });

    document.querySelectorAll('[data-caption-dark][data-caption-light]').forEach(function (el) {
      const text = theme === 'light' ? el.getAttribute('data-caption-light') : el.getAttribute('data-caption-dark');
      if (text !== null) {
        el.textContent = text;
      }
    });

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      const nextLabel = theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode';
      toggleBtn.textContent = nextLabel;
      toggleBtn.setAttribute('aria-label', nextLabel);
      toggleBtn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
    }
  }

  function buildSocialRowHTML(extraClass) {
    return (
      '<div class="social-icon-row ' + extraClass + '">' +
        '<a class="social-icon-link" href="' + ROBLOX_URL + '" target="_blank" rel="noopener noreferrer" aria-label="Harrison Exchange Roblox Community" title="Roblox Community (Group ID 1095716944)">' +
          SOCIAL_SVGS.roblox +
        '</a>' +
        '<a class="social-icon-link" href="' + YOUTUBE_URL + '" target="_blank" rel="noopener noreferrer" aria-label="Harrison Exchange on YouTube" title="YouTube @HarrisonExchange">' +
          SOCIAL_SVGS.youtube +
        '</a>' +
        '<a class="social-icon-link" href="' + INSTAGRAM_URL + '" target="_blank" rel="noopener noreferrer" aria-label="Harrison Exchange on Instagram" title="Instagram @Harrison_Exchange">' +
          SOCIAL_SVGS.instagram +
        '</a>' +
      '</div>'
    );
  }

  function getCurrentPageFile() {
    const pathname = window.location.pathname || '';
    const lastSegment = pathname.split('/').pop();
    return lastSegment && lastSegment.length > 0 ? lastSegment.toLowerCase() : 'index.html';
  }

  class HarrisonSidebar extends HTMLElement {
    connectedCallback() {
      const currentFile = getCurrentPageFile();
      const onGamesPage = currentFile === 'games.html';

      this.innerHTML =
        '<header class="mobile-topbar">' +
          '<a class="mobile-brand-link" href="index.html">' +
            '<img class="brand-logo-img theme-brand-logo" src="Harrison_Exchange_Dark.jpg" alt="Harrison Exchange Emblem" />' +
            '<span>Harrison <span class="emerald-accent">Exchange</span></span>' +
          '</a>' +
          '<button type="button" class="mobile-menu-btn" id="mobile-nav-toggle" aria-expanded="false" aria-controls="app-sidebar">&#9776; MENU</button>' +
        '</header>' +
        '<div class="sidebar-backdrop" id="sidebar-backdrop"></div>' +
        '<aside class="sidebar" id="app-sidebar" aria-label="Studio Navigation">' +
          '<a class="brand-header" href="index.html">' +
            '<img class="brand-logo-img theme-brand-logo" src="Harrison_Exchange_Dark.jpg" alt="Harrison Exchange Studio Emblem" />' +
            '<div class="brand-title-group">' +
              '<span class="brand-name">Harrison <span class="emerald-accent">Exchange</span></span>' +
              '<span class="brand-sub">Roblox Studio &bull; Home</span>' +
            '</div>' +
          '</a>' +
          '<nav class="sidebar-nav">' +
            '<div>' +
              '<div class="nav-section-label">Studio Hub</div>' +
              '<ul class="nav-list">' +
                '<li><a class="nav-link" data-page="games.html" href="games.html"><span>Games Catalog</span><span class="nav-badge emerald">4 Games</span></a></li>' +
                '<li><a class="nav-link" data-page="community.html" href="community.html"><span>Community &amp; Perks</span><span class="nav-badge gold">+15% Coins</span></a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="nav-accordion-group' + (onGamesPage ? ' has-active-child' : '') + '" id="games-accordion-group">' +
              '<button type="button" class="nav-accordion-trigger" id="games-accordion-btn" aria-expanded="' + (onGamesPage ? 'true' : 'false') + '" aria-controls="games-accordion-drawer">' +
                '<span>All 4 Experiences</span>' +
                '<span class="nav-accordion-right">' +
                  '<span class="nav-badge">Catalog</span>' +
                  '<span class="nav-accordion-chevron" aria-hidden="true">&#9662;</span>' +
                '</span>' +
              '</button>' +
              '<div class="nav-accordion-drawer" id="games-accordion-drawer">' +
                '<ul class="nav-list">' +
                  '<li><a class="nav-link" href="games.html#evergreen"><span>Evergreen Tree Farm Sim</span><span class="nav-badge emerald">Live</span></a></li>' +
                  '<li><a class="nav-link" href="games.html#frostbite"><span>Frostbite Sniper Range</span><span class="nav-badge emerald">Live</span></a></li>' +
                  '<li><a class="nav-link" href="games.html#santas-workshop"><span>Santa\'s Workshop Tycoon</span><span class="nav-badge emerald">Live</span></a></li>' +
                  '<li><a class="nav-link" href="games.html#island-towers"><span>Island Towers</span><span class="nav-badge emerald">Live</span></a></li>' +
                '</ul>' +
              '</div>' +
            '</div>' +
          '</nav>' +
          '<div class="sidebar-footer">' +
            '<button type="button" id="theme-toggle" class="theme-toggle-btn">Switch to Light Mode</button>' +
            buildSocialRowHTML('sidebar-social-row') +
            '<div class="sidebar-gov-inline">' +
              '<a data-page="about.html" href="about.html">About</a>' +
              '<span class="sidebar-gov-sep" aria-hidden="true">&bull;</span>' +
              '<a data-page="contact.html" href="contact.html">Contact</a>' +
              '<span class="sidebar-gov-sep" aria-hidden="true">&bull;</span>' +
              '<a data-page="privacy.html" href="privacy.html">Privacy</a>' +
            '</div>' +
            '<div class="sidebar-legal">&copy; 2026 Harrison Exchange &bull; Group 1095716944</div>' +
          '</div>' +
        '</aside>';

      this.highlightActiveLinks(currentFile);
      this.bindInteractions();
      syncThemeMediaAssets();
    }

    highlightActiveLinks(currentFile) {
      this.querySelectorAll('[data-page]').forEach(function (link) {
        if (link.getAttribute('data-page') === currentFile) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        }
      });
    }

    bindInteractions() {
      const sidebar = this.querySelector('#app-sidebar');
      const backdrop = this.querySelector('#sidebar-backdrop');
      const mobileToggle = this.querySelector('#mobile-nav-toggle');
      const accordionGroup = this.querySelector('#games-accordion-group');
      const accordionBtn = this.querySelector('#games-accordion-btn');
      const themeBtn = this.querySelector('#theme-toggle');

      function closeDrawer() {
        if (sidebar) sidebar.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
        if (mobileToggle) {
          mobileToggle.setAttribute('aria-expanded', 'false');
          mobileToggle.innerHTML = '&#9776; MENU';
        }
      }

      if (mobileToggle && sidebar) {
        mobileToggle.addEventListener('click', function () {
          const isOpen = sidebar.classList.toggle('open');
          if (backdrop) backdrop.classList.toggle('open', isOpen);
          mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          mobileToggle.innerHTML = isOpen ? '&#10005; CLOSE' : '&#9776; MENU';
        });
      }

      if (backdrop) {
        backdrop.addEventListener('click', closeDrawer);
      }

      this.querySelectorAll('.sidebar a').forEach(function (link) {
        link.addEventListener('click', function () {
          if (window.innerWidth <= 960) {
            closeDrawer();
          }
        });
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
          closeDrawer();
        }
      });

      if (accordionBtn && accordionGroup) {
        accordionBtn.addEventListener('click', function () {
          const openNow = accordionGroup.classList.toggle('is-open');
          accordionBtn.setAttribute('aria-expanded', openNow ? 'true' : 'false');
        });
      }

      if (themeBtn) {
        themeBtn.addEventListener('click', function () {
          const current = document.documentElement.getAttribute('data-theme') || 'dark';
          applyTheme(current === 'light' ? 'dark' : 'light');
        });
      }
    }
  }

  class HarrisonFooterCta extends HTMLElement {
    connectedCallback() {
      const heading =
        this.getAttribute('heading') || 'Join the Harrison Exchange Roblox Community';
      const subtext =
        this.getAttribute('subtext') ||
        'Unlock permanent +15% Coins across our holiday lineup, +5% Rarity Luck in Frostbite Sniper Range, and a [Community] overhead badge in Santa\'s Workshop Tycoon.';

      this.innerHTML =
        '<section class="cta-banner" aria-label="Studio Call to Action">' +
          '<div class="eyebrow">Harrison Exchange &bull; Roblox Group ID 1095716944</div>' +
          '<h2 class="section-title">' + heading + '</h2>' +
          '<p class="section-subtitle">' + subtext + '</p>' +
          '<div class="btn-group">' +
            '<a href="' + ROBLOX_URL + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Join Roblox Community &#8599;</a>' +
            '<a href="games.html" class="btn btn-gold">Explore All 4 Games &rarr;</a>' +
            '<a href="' + YOUTUBE_URL + '" target="_blank" rel="noopener noreferrer" class="btn btn-silver-outline">Watch Trailers on YouTube &#8599;</a>' +
          '</div>' +
          '<div class="footer-social-wrap">' +
            '<span class="footer-social-label">Official Studio Channels</span>' +
            buildSocialRowHTML('footer-social-row') +
          '</div>' +
        '</section>';

      syncThemeMediaAssets();
    }
  }

  function initContactForm() {
    const form = document.getElementById('exchange-contact-form');
    const statusBox = document.getElementById('contact-form-status');
    if (!form || !statusBox) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const playerName = (document.getElementById('player-name')?.value || '').trim();
      const topic = (document.getElementById('inquiry-topic')?.value || 'General Support').trim();
      const gameTitle = (document.getElementById('game-title')?.value || 'Studio General').trim();
      const message = (document.getElementById('inquiry-message')?.value || '').trim();

      const subject = '[Harrison Exchange] ' + topic + ' — ' + gameTitle;
      const bodyLines = [
        'Player / Sender: ' + (playerName || 'Not provided'),
        'Topic: ' + topic,
        'Experience: ' + gameTitle,
        '',
        message
      ];
      const mailtoHref =
        'mailto:' + CONTACT_EMAIL +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(bodyLines.join('\n'));

      statusBox.innerHTML =
        '<strong>Message prepared for Harrison Exchange Player Support.</strong> ' +
        'Your email client can send this directly to <a href="' + mailtoHref + '">' + CONTACT_EMAIL + '</a>. ' +
        'If your mail app did not open automatically, click the email link above or copy your message and send it to ' + CONTACT_EMAIL + '.';
      statusBox.classList.add('active');

      window.location.href = mailtoHref;
    });
  }

  restoreSavedTheme();

  if (!customElements.get('harrison-sidebar')) {
    customElements.define('harrison-sidebar', HarrisonSidebar);
  }
  if (!customElements.get('harrison-footer-cta')) {
    customElements.define('harrison-footer-cta', HarrisonFooterCta);
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncThemeMediaAssets();
    initContactForm();
  });

  window.syncThemeMediaAssets = syncThemeMediaAssets;
})();
