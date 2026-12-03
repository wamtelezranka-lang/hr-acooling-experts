import {
  COMPANY_INFO,
  SERVICES_DATA,
  PROJECTS_GALLERY,
  CLIENT_TESTIMONIALS,
  PRODUCTS_CATALOG,
  BLOG_POSTS,
  CERTIFICATIONS,
  TEAM_MEMBERS,
} from './data.js';

/* ==========================================================================
   Inline SVG Icon Library (Crisp Lucide-style vector icons, zero dependencies)
   ========================================================================== */
const ICONS = {
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-moon"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  snowflake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="2" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>',
  wind: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/></svg>',
  store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
  wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  checkCircle2: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
  chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
  mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>',
  zoomIn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="11" x2="11" y1="8" y2="14"/><line x1="8" x2="14" y1="11" y2="11"/></svg>',
  building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>',
  building2: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>',
  cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>',
  headphones: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  shieldCheck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>',
  messageCircle: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
};

const FALLBACK_IMAGE =
  'https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_9000,w_1200,f_auto,q_auto/24017686/462126_213397.jpeg';

/* ==========================================================================
   Utility Helpers
   ========================================================================== */
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getServiceIconHtml(serviceId) {
  switch (serviceId) {
    case 'cooling-systems':
      return `<span style="color:#0891b2">${ICONS.wind}</span>`;
    case 'refrigeration-equipment':
      return `<span style="color:#2563eb">${ICONS.snowflake}</span>`;
    case 'refrigerated-displays':
      return `<span style="color:#d97706">${ICONS.store}</span>`;
    case 'cold-rooms':
      return `<span style="color:#4f46e5">${ICONS.box}</span>`;
    case 'emergency-repairs':
      return `<span style="color:#e11d48">${ICONS.wrench}</span>`;
    default:
      return `<span style="color:#0891b2">${ICONS.snowflake}</span>`;
  }
}

/* ==========================================================================
   Application State
   ========================================================================== */
const state = {
  activeTab: 'home',
  servicesFilter: 'all',
  projectsFilter: 'all',
  blogFilter: 'all',
  activeLightboxIndex: -1,
  contactUrgency: 'normal',
  whatsappPopupOpen: false,
  whatsappTeaserVisible: true,
  whatsappInteracted: false,
};

/* ==========================================================================
   Theme Management (Light / Dark)
   ========================================================================== */
function getCurrentTheme() {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function applyTheme(theme, persist = true) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
    root.style.colorScheme = 'dark';
  } else {
    root.classList.remove('dark');
    root.style.colorScheme = 'light';
  }
  if (persist) {
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage restrictions
    }
  }
  syncThemeUI();
}

function syncThemeUI() {
  const isDark = getCurrentTheme() === 'dark';
  const iconHtml = isDark ? ICONS.sun : ICONS.moon;
  const ariaLabel = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  const headerToggle = document.getElementById('header-theme-toggle-btn');
  if (headerToggle) {
    headerToggle.innerHTML = iconHtml;
    headerToggle.setAttribute('aria-label', ariaLabel);
    headerToggle.setAttribute('title', ariaLabel);
  }

  const mobileToggle = document.getElementById('mobile-header-theme-toggle');
  if (mobileToggle) {
    mobileToggle.innerHTML = iconHtml;
    mobileToggle.setAttribute('aria-label', ariaLabel);
    mobileToggle.setAttribute('title', ariaLabel);
  }

  const drawerIcon = document.getElementById('drawer-theme-icon');
  const drawerText = document.getElementById('drawer-theme-text');
  const drawerBtn = document.getElementById('drawer-theme-toggle-btn');
  if (drawerIcon) drawerIcon.innerHTML = iconHtml;
  if (drawerText) drawerText.textContent = isDark ? 'Dark Theme' : 'Light Theme';
  if (drawerBtn) drawerBtn.textContent = isDark ? 'Switch to Light' : 'Switch to Dark';
}

function toggleTheme() {
  applyTheme(getCurrentTheme() === 'dark' ? 'light' : 'dark', true);
}

/* ==========================================================================
   Navigation & Scroll Spy
   ========================================================================== */
function setActiveNavTab(tabId) {
  state.activeTab = tabId;
  document.querySelectorAll('[data-nav-tab]').forEach((btn) => {
    const isTarget = btn.getAttribute('data-nav-tab') === tabId;
    btn.classList.toggle('active', isTarget);
  });
}

function navigateTo(tabId) {
  setActiveNavTab(tabId);
  closeMobileDrawer();

  if (tabId === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const targetEl = document.getElementById(tabId);
  if (targetEl) {
    targetEl.scrollIntoView({ behavior: 'smooth' });
  }
}

function openMobileDrawer() {
  const backdrop = document.getElementById('drawer-backdrop');
  const drawer = document.getElementById('mobile-drawer');
  const menuIcon = document.getElementById('mobile-menu-icon');
  if (backdrop) backdrop.classList.add('open');
  if (drawer) drawer.classList.add('open');
  if (menuIcon) menuIcon.innerHTML = ICONS.x;
  document.body.classList.add('modal-open');
}

function closeMobileDrawer() {
  const backdrop = document.getElementById('drawer-backdrop');
  const drawer = document.getElementById('mobile-drawer');
  const menuIcon = document.getElementById('mobile-menu-icon');
  if (backdrop) backdrop.classList.remove('open');
  if (drawer) drawer.classList.remove('open');
  if (menuIcon) menuIcon.innerHTML = ICONS.menu;
  if (!hasAnyModalOpen()) {
    document.body.classList.remove('modal-open');
  }
}

function initScrollHandlers() {
  const mainNav = document.getElementById('main-nav');
  const sections = ['contact', 'blog', 'products', 'about', 'projects', 'services'];

  const onScroll = () => {
    if (mainNav) {
      mainNav.classList.toggle('scrolled', window.scrollY > 20);
    }

    const scrollPosition = window.scrollY + 200;
    if (window.scrollY < 300) {
      if (state.activeTab !== 'home') setActiveNavTab('home');
      return;
    }

    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollPosition) {
        if (state.activeTab !== id) setActiveNavTab(id);
        break;
      }
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   Render Services Section
   ========================================================================== */
function renderServices() {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  const list =
    state.servicesFilter === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.category === state.servicesFilter);

  grid.innerHTML = list
    .map(
      (service) => `
      <div class="service-card">
        <div>
          <div class="service-img-wrap">
            <img
              src="${escapeHtml(service.image)}"
              alt="${escapeHtml(service.title)}"
              loading="lazy"
              onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
            />
            <div class="service-icon-badge">
              ${getServiceIconHtml(service.id)}
            </div>
            <div class="service-cat-tag">${escapeHtml(service.category.toUpperCase())}</div>
          </div>

          <div class="service-body">
            <h3 class="card-title">${escapeHtml(service.title)}</h3>
            <p class="card-subtitle">${escapeHtml(service.subtitle)}</p>
            <p class="card-desc">${escapeHtml(service.description)}</p>
            <ul class="bullet-list">
              ${service.bulletPoints
                .slice(0, 3)
                .map(
                  (bp) => `
                  <li>
                    ${ICONS.checkCircle2}
                    <span>${escapeHtml(bp)}</span>
                  </li>
                `
                )
                .join('')}
            </ul>
          </div>
        </div>

        <div class="service-footer">
          <button
            type="button"
            class="btn-learn-details"
            data-open-service="${escapeHtml(service.id)}"
            id="view-service-${escapeHtml(service.id)}"
          >
            <span>Learn Details</span>
            ${ICONS.arrowRight}
          </button>

          <button
            type="button"
            class="btn-get-quote-sm"
            data-quote-service="${escapeHtml(service.title)}"
            id="quote-service-${escapeHtml(service.id)}"
          >
            Get Quote
          </button>
        </div>
      </div>
    `
    )
    .join('');
}

/* ==========================================================================
   Render Projects Gallery
   ========================================================================== */
function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const list =
    state.projectsFilter === 'all'
      ? PROJECTS_GALLERY
      : PROJECTS_GALLERY.filter((p) => p.category === state.projectsFilter);

  grid.innerHTML = list
    .map(
      (project) => `
      <div class="project-card" data-open-project="${escapeHtml(project.id)}" role="button" tabindex="0">
        <div>
          <div class="project-img-box">
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" loading="lazy" />
            <div class="project-img-overlay"></div>
            <span class="project-cat-badge">${escapeHtml(project.categoryLabel)}</span>
            <div class="project-zoom-badge">${ICONS.zoomIn}</div>
            <div class="project-loc-row">
              ${ICONS.mapPin}
              <span>${escapeHtml(project.location)}</span>
            </div>
          </div>

          <div class="project-body">
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-desc">${escapeHtml(project.description)}</p>
          </div>
        </div>

        <div class="project-footer">
          <span class="project-client">
            ${ICONS.building}
            <span>${escapeHtml(project.client || '')}</span>
          </span>
          <span class="project-year">${escapeHtml(project.completionYear)}</span>
        </div>
      </div>
    `
    )
    .join('');
}

/* ==========================================================================
   Render About Section (Team & Certifications)
   ========================================================================== */
function renderAboutSection() {
  const teamGrid = document.getElementById('team-grid');
  if (teamGrid) {
    teamGrid.innerHTML = TEAM_MEMBERS.map((member) => {
      let icon = ICONS.headphones;
      if (member.role === 'Experienced Technicians') icon = ICONS.wrench;
      else if (member.role === 'Knowledgeable Engineers') icon = ICONS.cpu;

      return `
        <div class="team-card">
          <div>
            <div class="team-icon-box">${icon}</div>
            <h4 class="card-title" style="font-size:1.125rem;">${escapeHtml(member.role)}</h4>
            <p class="card-subtitle" style="text-transform:none;">${escapeHtml(member.title)}</p>
            <p style="margin-top:0.75rem;font-size:0.875rem;color:var(--text-secondary);line-height:1.6;">
              ${escapeHtml(member.description)}
            </p>
          </div>
          <div class="team-exp">
            ${ICONS.clock}
            <span>${escapeHtml(member.experience)}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  const certsGrid = document.getElementById('certs-grid');
  if (certsGrid) {
    certsGrid.innerHTML = CERTIFICATIONS.map(
      (cert) => `
      <div class="cert-card">
        <div>
          <div class="cert-org">
            ${ICONS.shieldCheck}
            <span>${escapeHtml(cert.organization)}</span>
          </div>
          <h4 style="font-weight:700;font-size:1rem;margin-bottom:0.5rem;">${escapeHtml(cert.title)}</h4>
          <p style="font-size:0.875rem;color:var(--text-secondary);line-height:1.6;">
            ${escapeHtml(cert.description)}
          </p>
        </div>
        <div class="cert-status">
          ${ICONS.checkCircle2}
          <span>Verified &amp; Active Compliance</span>
        </div>
      </div>
    `
    ).join('');
  }
}

/* ==========================================================================
   Render Products Section (No Prices)
   ========================================================================== */
function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  grid.innerHTML = PRODUCTS_CATALOG.map(
    (product) => `
      <div class="product-card">
        <div>
          <div class="product-img-wrap">
            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" />
            <div class="stock-badge">${escapeHtml(product.stockStatus)}</div>
            <div class="rating-badge">
              ${ICONS.star}
              <span>${escapeHtml(product.rating)}</span>
              <span style="color:#94a3b8">(${escapeHtml(product.reviewsCount)})</span>
            </div>
          </div>

          <div class="product-body">
            <span class="card-subtitle">${escapeHtml(product.category)}</span>
            <h3 class="card-title" style="margin-top:0.25rem;">${escapeHtml(product.name)}</h3>
            <p style="margin-top:0.75rem;font-size:0.875rem;color:var(--text-secondary);line-height:1.6;">
              ${escapeHtml(product.description)}
            </p>
            <div class="bullet-list" style="margin-top:1rem;padding-top:1rem;">
              ${product.features
                .map(
                  (feat) => `
                  <li style="font-weight:500;">
                    <span style="color:var(--cyan-600);flex-shrink:0;">${ICONS.check}</span>
                    <span>${escapeHtml(feat)}</span>
                  </li>
                `
                )
                .join('')}
            </div>
          </div>
        </div>

        <div style="padding:0 1.5rem 1.5rem;">
          <button
            type="button"
            class="btn-order-product"
            id="order-btn-${escapeHtml(product.id)}"
            data-order-product="${escapeHtml(product.name)}"
          >
            <span>Order / Inquire Product</span>
            ${ICONS.arrowRight}
          </button>
        </div>
      </div>
    `
  ).join('');
}

/* ==========================================================================
   Render Testimonials Section
   ========================================================================== */
function renderTestimonials() {
  const grid = document.getElementById('testimonials-grid');
  const trustList = document.getElementById('trust-logos-list');

  if (grid) {
    grid.innerHTML = CLIENT_TESTIMONIALS.map(
      (t) => `
      <div class="testimonial-card">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
            <div class="stars-row">${ICONS.star.repeat(5)}</div>
            <span class="verified-partner">
              ${ICONS.checkCircle2}
              Verified Partner
            </span>
          </div>
          <p style="color:#67e8f9;font-weight:700;font-size:0.875rem;text-transform:uppercase;letter-spacing:0.04em;">
            "${escapeHtml(t.tagline)}"
          </p>
          <p style="margin-top:0.75rem;font-size:0.875rem;color:#cbd5e1;line-height:1.65;font-style:italic;">
            "${escapeHtml(t.feedback)}"
          </p>
        </div>

        <div class="testimonial-footer">
          <div>
            <h4 style="font-weight:800;color:#ffffff;font-size:0.875rem;">${escapeHtml(t.companyName)}</h4>
            <p style="font-size:0.75rem;color:#94a3b8;">${escapeHtml(t.industry)}</p>
          </div>
          <div class="testimonial-logo-box">
            <img
              src="${escapeHtml(t.logo)}"
              alt="${escapeHtml(t.companyName)}"
              onerror="this.style.display='none';"
            />
          </div>
        </div>
      </div>
    `
    ).join('');
  }

  if (trustList) {
    trustList.innerHTML = CLIENT_TESTIMONIALS.map(
      (t) => `
      <div class="trust-logo-item">
        ${ICONS.building2}
        <span>${escapeHtml(t.companyName)}</span>
      </div>
    `
    ).join('');
  }
}

/* ==========================================================================
   Render Blog Section
   ========================================================================== */
function renderBlogPosts() {
  const grid = document.getElementById('blog-grid');
  if (!grid) return;

  const list =
    state.blogFilter === 'all'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === state.blogFilter);

  grid.innerHTML = list
    .map(
      (post) => `
      <article class="blog-card">
        <div>
          <div class="blog-img-wrap">
            <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.title)}" loading="lazy" />
            <div class="blog-cat-pill">${escapeHtml(post.category)}</div>
          </div>

          <div style="padding:1.5rem;">
            <div class="blog-meta">
              <span><span style="color:var(--cyan-600);">${ICONS.calendar}</span>${escapeHtml(post.date)}</span>
              <span>•</span>
              <span>${ICONS.clock}${escapeHtml(post.readTime)}</span>
            </div>

            <h3 class="card-title" style="font-size:1.1875rem;line-height:1.35;">${escapeHtml(post.title)}</h3>
            <p class="card-desc">${escapeHtml(post.summary)}</p>

            <div class="blog-tags">
              ${post.tags.map((tag) => `<span class="blog-tag">#${escapeHtml(tag)}</span>`).join('')}
            </div>
          </div>
        </div>

        <div style="padding:0 1.5rem 1.5rem;">
          <button
            type="button"
            class="btn-read-article"
            id="read-article-${escapeHtml(post.id)}"
            data-open-article="${escapeHtml(post.id)}"
          >
            <span>Read Full Article</span>
            ${ICONS.chevronRight}
          </button>
        </div>
      </article>
    `
    )
    .join('');
}

/* ==========================================================================
   Modals (Service Detail, Project Lightbox, Article Reader, Quick Quote)
   ========================================================================== */
function hasAnyModalOpen() {
  return ['service-modal', 'project-lightbox-modal', 'article-modal', 'quick-quote-modal'].some(
    (id) => {
      const el = document.getElementById(id);
      return el && !el.classList.contains('hidden');
    }
  );
}

function closeAllModals() {
  ['service-modal', 'project-lightbox-modal', 'article-modal', 'quick-quote-modal'].forEach(
    (id) => {
      const el = document.getElementById(id);
      if (el) el.classList.add('hidden');
    }
  );
  state.activeLightboxIndex = -1;
  document.body.classList.remove('modal-open');
}

function openServiceModal(serviceId) {
  const service = SERVICES_DATA.find((s) => s.id === serviceId);
  const modal = document.getElementById('service-modal');
  if (!service || !modal) return;

  document.getElementById('service-modal-img').src = service.image;
  document.getElementById('service-modal-img').alt = service.title;
  document.getElementById('service-modal-subtitle').textContent = service.subtitle;
  document.getElementById('service-modal-title').textContent = service.title;
  document.getElementById('service-modal-desc').textContent = service.description;

  const listEl = document.getElementById('service-modal-bullets');
  listEl.innerHTML = service.bulletPoints
    .map(
      (bp) => `
      <li style="display:flex;align-items:flex-start;gap:0.625rem;font-size:0.875rem;color:var(--text-secondary);">
        <span style="color:var(--cyan-600);margin-top:2px;flex-shrink:0;">${ICONS.checkCircle2}</span>
        <span>${escapeHtml(bp)}</span>
      </li>
    `
    )
    .join('');

  const quoteBtn = document.getElementById('service-modal-quote-btn');
  quoteBtn.setAttribute('data-quote-service', service.title);

  modal.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

function openProjectLightbox(projectId) {
  const index = PROJECTS_GALLERY.findIndex((p) => p.id === projectId);
  if (index === -1) return;
  state.activeLightboxIndex = index;
  updateLightboxView();
  document.getElementById('project-lightbox-modal')?.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

function updateLightboxView() {
  const project = PROJECTS_GALLERY[state.activeLightboxIndex];
  if (!project) return;

  document.getElementById('lightbox-img').src = project.image;
  document.getElementById('lightbox-img').alt = project.title;
  document.getElementById('lightbox-category').textContent = project.categoryLabel;
  document.getElementById('lightbox-title').textContent = project.title;
  document.getElementById('lightbox-location').textContent = project.location;
  document.getElementById('lightbox-client').textContent = `Client: ${project.client || 'Confidential'}`;
  document.getElementById('lightbox-year').textContent = `Completed: ${project.completionYear}`;
  document.getElementById('lightbox-desc').textContent = project.description;
  document.getElementById('lightbox-counter').textContent =
    `Project ${state.activeLightboxIndex + 1} of ${PROJECTS_GALLERY.length}`;
}

function stepLightbox(delta) {
  if (state.activeLightboxIndex === -1) return;
  const len = PROJECTS_GALLERY.length;
  state.activeLightboxIndex = (state.activeLightboxIndex + delta + len) % len;
  updateLightboxView();
}

function openArticleModal(articleId) {
  const post = BLOG_POSTS.find((p) => p.id === articleId);
  const modal = document.getElementById('article-modal');
  if (!post || !modal) return;

  document.getElementById('article-modal-img').src = post.image;
  document.getElementById('article-modal-img').alt = post.title;
  document.getElementById('article-modal-category').textContent = post.category;
  document.getElementById('article-modal-date').textContent = post.date;
  document.getElementById('article-modal-readtime').textContent = post.readTime;
  document.getElementById('article-modal-title').textContent = post.title;

  document.getElementById('article-modal-body').innerHTML = post.fullContent
    .map((p) => `<p style="line-height:1.7;">${escapeHtml(p)}</p>`)
    .join('');

  document.getElementById('article-modal-tags').innerHTML = post.tags
    .map((t) => `<span class="blog-tag">#${escapeHtml(t)}</span>`)
    .join('');

  modal.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

function openQuickQuoteModal({ presetService, presetProduct } = {}) {
  closeAllModals();
  const modal = document.getElementById('quick-quote-modal');
  const form = document.getElementById('quick-quote-form');
  const success = document.getElementById('quick-quote-success');
  const select = document.getElementById('qq-service-select');
  if (!modal || !form || !success || !select) return;

  form.classList.remove('hidden');
  success.classList.add('hidden');

  if (presetProduct) {
    const prodMap = {
      'High-Efficiency Portable Air Conditioner': 'Product: Portable AC',
      'Smart Energy-Saving Thermostat': 'Product: Smart Thermostat',
      'Air Purifier with Cooling Function': 'Product: Air Purifier',
    };
    select.value = prodMap[presetProduct] || 'Product: Air Purifier';
  } else if (presetService) {
    const matched = Array.from(select.options).find(
      (opt) => opt.value.toLowerCase() === presetService.toLowerCase()
    );
    if (matched) {
      select.value = matched.value;
    } else if (presetService.toLowerCase().includes('emergency')) {
      select.value = 'Emergency Breakdown Repair';
    } else if (presetService.toLowerCase().includes('cooling')) {
      select.value = 'Cooling Systems & AC';
    } else {
      select.value = 'Cold Rooms & Packhouses';
    }
  } else {
    select.value = 'Cold Rooms & Packhouses';
  }

  modal.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

/* ==========================================================================
   Forms (Contact Section & Quick Quote Modal)
   ========================================================================== */
function initForms() {
  const contactForm = document.getElementById('contact-form');
  const contactSuccess = document.getElementById('contact-success');
  const contactSubmitBtn = document.getElementById('contact-submit-btn');

  document.querySelectorAll('[data-urgency]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.contactUrgency = btn.getAttribute('data-urgency') || 'normal';
      document.querySelectorAll('[data-urgency]').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
    });
  });

  if (contactForm && contactSuccess && contactSubmitBtn) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactSubmitBtn.disabled = true;
      const originalHtml = contactSubmitBtn.innerHTML;
      contactSubmitBtn.innerHTML = '<span>Submitting Request...</span>';

      setTimeout(() => {
        const firstName = document.getElementById('cf-first-name').value.trim();
        const phone = document.getElementById('cf-phone').value.trim();
        const email = document.getElementById('cf-email').value.trim();
        const refNum = Math.floor(10000 + Math.random() * 90000);

        document.getElementById('cf-success-text').innerHTML =
          `Thank you, <strong>${escapeHtml(firstName)}</strong>. Our engineering and dispatch team has been notified. A technician will contact you shortly at <strong>${escapeHtml(phone || email)}</strong>.`;
        document.getElementById('cf-success-ref').textContent =
          `Reference: HRA-${refNum} • Urgent? Call +254 701 224 631`;

        contactForm.classList.add('hidden');
        contactSuccess.classList.remove('hidden');
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.innerHTML = originalHtml;
      }, 600);
    });

    document.getElementById('cf-reset-btn')?.addEventListener('click', () => {
      contactForm.reset();
      contactSuccess.classList.add('hidden');
      contactForm.classList.remove('hidden');
    });
  }

  const qqForm = document.getElementById('quick-quote-form');
  const qqSuccess = document.getElementById('quick-quote-success');
  const qqSubmitBtn = document.getElementById('quick-quote-submit-btn');

  if (qqForm && qqSuccess && qqSubmitBtn) {
    qqForm.addEventListener('submit', (e) => {
      e.preventDefault();
      qqSubmitBtn.disabled = true;
      const originalHtml = qqSubmitBtn.innerHTML;
      qqSubmitBtn.innerHTML = '<span>Submitting Estimate...</span>';

      setTimeout(() => {
        const name = document.getElementById('qq-name').value.trim();
        const serviceOrProduct = document.getElementById('qq-service-select').value;

        document.getElementById('qq-success-text').innerHTML =
          `Thank you, <strong>${escapeHtml(name)}</strong>. An engineering estimator will review your specifications for <strong>${escapeHtml(serviceOrProduct)}</strong> and reach out shortly via phone or WhatsApp.`;

        qqForm.classList.add('hidden');
        qqSuccess.classList.remove('hidden');
        qqSubmitBtn.disabled = false;
        qqSubmitBtn.innerHTML = originalHtml;
      }, 500);
    });
  }
}

/* ==========================================================================
   Floating WhatsApp Widget
   ========================================================================== */
function syncWhatsAppUI() {
  const popup = document.getElementById('whatsapp-chat-popup');
  const teaser = document.getElementById('whatsapp-teaser-bubble');
  const tooltip = document.getElementById('whatsapp-tooltip');
  const fabIcon = document.getElementById('whatsapp-fab-icon');

  if (popup) popup.classList.toggle('hidden', !state.whatsappPopupOpen);
  if (teaser) teaser.classList.toggle('hidden', state.whatsappPopupOpen || !state.whatsappTeaserVisible);
  if (tooltip) tooltip.classList.toggle('hidden', state.whatsappPopupOpen);
  if (fabIcon) {
    fabIcon.innerHTML = state.whatsappPopupOpen
      ? ICONS.x
      : `${ICONS.messageCircle}<span class="status-dot-wrap" style="position:absolute;top:4px;right:4px;width:14px;height:14px;"><span class="status-dot-ping" style="background:#6ee7b7;"></span><span class="status-dot-core" style="background:#34d399;border:2px solid #ffffff;"></span></span>`;
  }
}

function initWhatsAppWidget() {
  syncWhatsAppUI();

  setTimeout(() => {
    if (!state.whatsappInteracted) {
      state.whatsappTeaserVisible = true;
      syncWhatsAppUI();
    }
  }, 2500);

  document.getElementById('floating-whatsapp-btn')?.addEventListener('click', () => {
    state.whatsappPopupOpen = !state.whatsappPopupOpen;
    state.whatsappTeaserVisible = false;
    state.whatsappInteracted = true;
    syncWhatsAppUI();
  });

  document.getElementById('close-whatsapp-popup')?.addEventListener('click', () => {
    state.whatsappPopupOpen = false;
    syncWhatsAppUI();
  });

  document.getElementById('whatsapp-teaser-open')?.addEventListener('click', () => {
    state.whatsappPopupOpen = true;
    state.whatsappInteracted = true;
    syncWhatsAppUI();
  });

  document.getElementById('dismiss-whatsapp-teaser')?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.whatsappTeaserVisible = false;
    state.whatsappInteracted = true;
    syncWhatsAppUI();
  });
}

/* ==========================================================================
   Event Wiring & Initialization
   ========================================================================== */
function initApp() {
  // Set footer year
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Sync theme UI and watch system preference
  syncThemeUI();
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      try {
        if (!localStorage.getItem('theme')) {
          applyTheme(e.matches ? 'dark' : 'light', false);
        }
      } catch {
        // Ignore storage error
      }
    });
  }

  // Populate dynamic sections
  renderServices();
  renderProjects();
  renderAboutSection();
  renderProducts();
  renderTestimonials();
  renderBlogPosts();

  // Theme toggle triggers
  ['header-theme-toggle-btn', 'mobile-header-theme-toggle', 'drawer-theme-toggle-btn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', toggleTheme);
  });

  // Mobile drawer triggers
  document.getElementById('mobile-menu-toggle-btn')?.addEventListener('click', () => {
    const drawer = document.getElementById('mobile-drawer');
    if (drawer?.classList.contains('open')) closeMobileDrawer();
    else openMobileDrawer();
  });
  document.getElementById('drawer-backdrop')?.addEventListener('click', closeMobileDrawer);
  document.getElementById('drawer-close-btn')?.addEventListener('click', closeMobileDrawer);

  // Navigation buttons
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const navBtn = target.closest('[data-nav-tab]');
    if (navBtn) {
      navigateTo(navBtn.getAttribute('data-nav-tab'));
      return;
    }

    const serviceFilterBtn = target.closest('[data-services-filter]');
    if (serviceFilterBtn) {
      state.servicesFilter = serviceFilterBtn.getAttribute('data-services-filter') || 'all';
      document.querySelectorAll('[data-services-filter]').forEach((b) => {
        b.classList.toggle('active-cyan', b === serviceFilterBtn);
      });
      renderServices();
      return;
    }

    const projectFilterBtn = target.closest('[data-projects-filter]');
    if (projectFilterBtn) {
      state.projectsFilter = projectFilterBtn.getAttribute('data-projects-filter') || 'all';
      document.querySelectorAll('[data-projects-filter]').forEach((b) => {
        b.classList.toggle('active-blue', b === projectFilterBtn);
      });
      renderProjects();
      return;
    }

    const blogFilterBtn = target.closest('[data-blog-filter]');
    if (blogFilterBtn) {
      state.blogFilter = blogFilterBtn.getAttribute('data-blog-filter') || 'all';
      document.querySelectorAll('[data-blog-filter]').forEach((b) => {
        b.classList.toggle('active-cyan', b === blogFilterBtn);
      });
      renderBlogPosts();
      return;
    }

    const openServiceBtn = target.closest('[data-open-service]');
    if (openServiceBtn) {
      openServiceModal(openServiceBtn.getAttribute('data-open-service'));
      return;
    }

    const quoteServiceBtn = target.closest('[data-quote-service]');
    if (quoteServiceBtn) {
      openQuickQuoteModal({ presetService: quoteServiceBtn.getAttribute('data-quote-service') });
      return;
    }

    const orderProductBtn = target.closest('[data-order-product]');
    if (orderProductBtn) {
      openQuickQuoteModal({ presetProduct: orderProductBtn.getAttribute('data-order-product') });
      return;
    }

    const generalQuoteBtn = target.closest('[data-open-quote]');
    if (generalQuoteBtn) {
      openQuickQuoteModal();
      return;
    }

    const openProjectCard = target.closest('[data-open-project]');
    if (openProjectCard) {
      openProjectLightbox(openProjectCard.getAttribute('data-open-project'));
      return;
    }

    const openArticleBtn = target.closest('[data-open-article]');
    if (openArticleBtn) {
      openArticleModal(openArticleBtn.getAttribute('data-open-article'));
      return;
    }

    const closeModalBtn = target.closest('[data-close-modal]');
    if (closeModalBtn) {
      closeAllModals();
      return;
    }

    // Close modal when clicking directly on the dark overlay backdrop
    if (target.classList.contains('modal-overlay')) {
      closeAllModals();
    }
  });

  // Keyboard support for project cards & modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileDrawer();
      closeAllModals();
    } else if (state.activeLightboxIndex !== -1) {
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    } else if (e.key === 'Enter' && e.target instanceof Element) {
      const card = e.target.closest('[data-open-project]');
      if (card) {
        openProjectLightbox(card.getAttribute('data-open-project'));
      }
    }
  });

  document.getElementById('lightbox-prev-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    stepLightbox(-1);
  });
  document.getElementById('lightbox-next-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    stepLightbox(1);
  });
  document.getElementById('footer-back-to-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  initScrollHandlers();
  initForms();
  initWhatsAppWidget();
}

document.addEventListener('DOMContentLoaded', initApp);
