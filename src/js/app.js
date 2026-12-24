import { OPEN_ROLES } from './catalog.js';
import { SVG_ICONS } from './icons.js';
import { escapeHtml, renderFooter, renderNavbar } from './layout.js';
import {
  TOTAL_SLIDES,
  getFilteredProducts,
  renderAboutView,
  renderCareerRolesList,
  renderCareersView,
  renderContactView,
  renderHomeCarouselContent,
  renderHomeView,
  renderProductsResults,
  renderProductsSummary,
  renderProductsView,
  renderRDView,
  renderResumeControl,
  renderSavedInquiries,
} from './views.js';

const STORAGE_KEY = 'derma_remedies_inquiries_v1';
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/irudayaa@gmail.com';
const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = /\.(pdf|doc|docx)$/i;

const state = {
  currentPage: 'home',
  mobileOpen: false,
  divisionFilter: 'All',
  searchQuery: '',
  activeSlide: 0,
  carouselPaused: false,
  career: {
    selectedRole: OPEN_ROLES[0].title,
    resumeFile: null,
  },
  savedInquiries: loadSavedInquiries(),
};

let carouselTimer = null;
let scrollObserver = null;

function disconnectScrollObserver() {
  if (scrollObserver) {
    scrollObserver.disconnect();
    scrollObserver = null;
  }
}

function initHomeScrollReveals() {
  disconnectScrollObserver();
  const targets = document.querySelectorAll('.derma-reveal');
  if (!targets.length) return;

  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || typeof window.IntersectionObserver !== 'function') {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  scrollObserver = new window.IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
      rootMargin: '0px 0px -36px 0px',
    },
  );

  targets.forEach((el) => scrollObserver.observe(el));
}

function loadSavedInquiries() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
  } catch {
    return [];
  }
}

function saveInquiries(list) {
  state.savedInquiries = list;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors
  }
}

function stopCarouselTimer() {
  if (carouselTimer !== null) {
    window.clearInterval(carouselTimer);
    carouselTimer = null;
  }
}

function startCarouselTimer() {
  stopCarouselTimer();
  if (state.currentPage !== 'home' || state.carouselPaused) return;
  carouselTimer = window.setInterval(() => {
    state.activeSlide = (state.activeSlide + 1) % TOTAL_SLIDES;
    updateCarouselStage();
  }, 4500);
}

function updateCarouselStage() {
  const stage = document.getElementById('carousel-stage');
  if (!stage) return;
  stage.innerHTML = renderHomeCarouselContent(state.activeSlide);
  bindCarouselDots();
}

function bindCarouselDots() {
  document.querySelectorAll('[data-slide]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeSlide = Number(btn.getAttribute('data-slide')) || 0;
      updateCarouselStage();
      startCarouselTimer();
    });
  });
}

function renderBanner(type, heading, message) {
  if (type === 'error') {
    return `<div role="alert" class="mt-5 rounded-lg border border-[#f0c7c7] bg-[#fdf3f3] p-3.5 text-[13.5px] font-medium text-[#8a2d2d]">${escapeHtml(message)}</div>`;
  }
  return `<div role="status" class="mt-5 flex items-start gap-2.5 rounded-lg border border-[#bcd6fb] bg-[#eef5ff] p-3.5 text-[13.5px] text-[#0c2d61]">
    ${SVG_ICONS.checkCircle('mt-0.5 h-4 w-4 shrink-0 text-[var(--derma-blue)]')}
    <div>
      <div class="font-semibold">${escapeHtml(heading)}</div>
      <p class="mt-0.5">${escapeHtml(message)}</p>
    </div>
  </div>`;
}

function navigate(page, division) {
  if (division) {
    state.divisionFilter = division;
  }
  state.currentPage = page;
  state.mobileOpen = false;
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function bindGlobalShellEvents() {
  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => {
      const page = el.getAttribute('data-nav');
      const division = el.getAttribute('data-division') || undefined;
      navigate(page, division);
    });
  });

  document.querySelectorAll('[data-dummy-social]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
    });
  });

  const menuBtn = document.getElementById('mobile-menu-toggle');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      state.mobileOpen = !state.mobileOpen;
      renderApp();
    });
  }

  const scrollTopBtn = document.getElementById('scroll-to-top-btn');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

function bindHomeEvents() {
  const carouselSection = document.getElementById('home-product-carousel');
  if (carouselSection) {
    carouselSection.addEventListener('mouseenter', () => {
      state.carouselPaused = true;
      stopCarouselTimer();
    });
    carouselSection.addEventListener('mouseleave', () => {
      state.carouselPaused = false;
      startCarouselTimer();
    });
  }

  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      state.activeSlide = (state.activeSlide - 1 + TOTAL_SLIDES) % TOTAL_SLIDES;
      updateCarouselStage();
      startCarouselTimer();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      state.activeSlide = (state.activeSlide + 1) % TOTAL_SLIDES;
      updateCarouselStage();
      startCarouselTimer();
    });
  }

  bindCarouselDots();
  startCarouselTimer();
  initHomeScrollReveals();
}

function refreshProductsDynamicArea() {
  const filtered = getFilteredProducts(state.divisionFilter, state.searchQuery);
  const summaryBar = document.getElementById('products-summary-bar');
  const results = document.getElementById('products-results-container');
  const clearBtn = document.getElementById('products-search-clear');

  if (summaryBar) {
    summaryBar.innerHTML = renderProductsSummary(
      state.divisionFilter,
      state.searchQuery,
      filtered.length,
    );
  }
  if (results) {
    results.innerHTML = renderProductsResults(state.divisionFilter, state.searchQuery);
  }
  if (clearBtn) {
    clearBtn.classList.toggle('hidden', !state.searchQuery);
  }

  document.querySelectorAll('[data-division-tab]').forEach((tabBtn) => {
    const isActive = tabBtn.getAttribute('data-division-tab') === state.divisionFilter;
    tabBtn.setAttribute('aria-selected', String(isActive));
    tabBtn.className = `flex-1 cursor-pointer rounded-md px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors sm:flex-none ${
      isActive
        ? 'bg-white text-[var(--derma-blue)] shadow-xs'
        : 'text-[var(--derma-ink-secondary)] hover:text-[var(--derma-blue)]'
    }`;
  });

  const resetButtons = [
    document.getElementById('products-reset-btn'),
    document.getElementById('products-empty-reset-btn'),
  ];
  resetButtons.forEach((btn) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      state.divisionFilter = 'All';
      state.searchQuery = '';
      const input = document.getElementById('products-search-input');
      if (input) input.value = '';
      refreshProductsDynamicArea();
    });
  });
}

function bindProductsEvents() {
  document.querySelectorAll('[data-division-tab]').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      state.divisionFilter = tabBtn.getAttribute('data-division-tab') || 'All';
      refreshProductsDynamicArea();
    });
  });

  const searchInput = document.getElementById('products-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      refreshProductsDynamicArea();
    });
  }

  const clearBtn = document.getElementById('products-search-clear');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.searchQuery = '';
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      refreshProductsDynamicArea();
    });
  }

  refreshProductsDynamicArea();
}

function bindCareersEvents() {
  const roleSelect = document.getElementById('career-role');
  const rolesList = document.getElementById('career-roles-list');
  const subjectHidden = document.getElementById('career-subject-hidden');
  const fileInput = document.getElementById('career-resume');
  const resumeUi = document.getElementById('career-resume-ui');
  const feedback = document.getElementById('career-feedback');
  const form = document.getElementById('career-form');
  const submitBtn = document.getElementById('career-submit-btn');

  function updateResumeUi() {
    if (!resumeUi) return;
    resumeUi.innerHTML = renderResumeControl(state.career.resumeFile);
    const removeBtn = document.getElementById('career-resume-remove');
    if (removeBtn) {
      removeBtn.addEventListener('click', () => {
        state.career.resumeFile = null;
        if (fileInput) fileInput.value = '';
        updateResumeUi();
      });
    }
  }

  if (roleSelect) {
    roleSelect.addEventListener('change', (e) => {
      state.career.selectedRole = e.target.value;
      if (rolesList) rolesList.innerHTML = renderCareerRolesList(state.career.selectedRole);
      if (subjectHidden) {
        subjectHidden.value = `Derma Remedies Job Application: ${state.career.selectedRole}`;
      }
    });
  }

  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      if (feedback) feedback.innerHTML = '';
      const file = e.target.files && e.target.files[0];
      if (!file) {
        state.career.resumeFile = null;
        updateResumeUi();
        return;
      }
      if (!ALLOWED_EXTENSIONS.test(file.name)) {
        if (feedback) {
          feedback.innerHTML = renderBanner(
            'error',
            '',
            'Please upload a PDF, DOC, or DOCX resume file.',
          );
        }
        e.target.value = '';
        state.career.resumeFile = null;
        updateResumeUi();
        return;
      }
      if (file.size > MAX_RESUME_BYTES) {
        if (feedback) {
          feedback.innerHTML = renderBanner(
            'error',
            '',
            'Resume file must be 5 MB or smaller.',
          );
        }
        e.target.value = '';
        state.career.resumeFile = null;
        updateResumeUi();
        return;
      }
      state.career.resumeFile = file;
      updateResumeUi();
    });
  }

  updateResumeUi();

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (feedback) feedback.innerHTML = '';

      const honey = document.getElementById('career-honey');
      if (honey && honey.value) return;

      const nameEl = document.getElementById('career-name');
      const emailEl = document.getElementById('career-email');
      const expEl = document.getElementById('career-exp');
      const noteEl = document.getElementById('career-note');

      const cleanName = (nameEl?.value || '').trim();
      const cleanEmail = (emailEl?.value || '').trim();
      const cleanExperience = (expEl?.value || '').trim() || 'Not provided';
      const cleanNote = (noteEl?.value || '').trim() || 'Not provided';

      if (!cleanName) {
        if (feedback) feedback.innerHTML = renderBanner('error', '', 'Please enter your full name.');
        return;
      }
      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        if (feedback) {
          feedback.innerHTML = renderBanner('error', '', 'Please enter a valid email address.');
        }
        return;
      }

      const formData = new FormData();
      formData.append('_subject', `Derma Remedies Job Application: ${state.career.selectedRole}`);
      formData.append('_replyto', cleanEmail);
      formData.append('_template', 'table');
      formData.append('_captcha', 'false');
      formData.append('Position', state.career.selectedRole);
      formData.append('Full Name', cleanName);
      formData.append('Email Address', cleanEmail);
      formData.append('Relevant Experience', cleanExperience);
      formData.append('Brief Introduction', cleanNote);
      if (state.career.resumeFile) {
        formData.append('attachment', state.career.resumeFile, state.career.resumeFile.name);
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
      }

      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData,
        });
        const data = await response.json().catch(() => ({}));
        const isSuccess = data.success === true || data.success === 'true';
        const needsActivation =
          typeof data.message === 'string' && /activat/i.test(data.message);

        if (!response.ok || (!isSuccess && !needsActivation)) {
          throw new Error(
            data.message || 'Unable to send your application right now. Please try again shortly.',
          );
        }

        const msg = needsActivation
          ? 'Please check irudayaa@gmail.com once and click the activation link to finish connecting instant email delivery.'
          : 'Your application has been submitted successfully and sent to irudayaa@gmail.com.';

        if (feedback) feedback.innerHTML = renderBanner('success', 'Application submitted', msg);
        form.reset();
        if (roleSelect) roleSelect.value = state.career.selectedRole;
        state.career.resumeFile = null;
        if (fileInput) fileInput.value = '';
        updateResumeUi();
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : 'Network error while sending the application. Please try again.';
        if (feedback) feedback.innerHTML = renderBanner('error', '', msg);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Submit Application';
        }
      }
    });
  }
}

function bindContactEvents() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('contact-feedback');
  const submitBtn = document.getElementById('contact-submit-btn');
  const savedContainer = document.getElementById('contact-saved-inquiries');
  const subjectInput = document.getElementById('contact-subject');
  const subjectHidden = document.getElementById('contact-subject-hidden');

  if (subjectInput && subjectHidden) {
    subjectInput.addEventListener('input', (e) => {
      subjectHidden.value = `Derma Remedies Enquiry: ${e.target.value.trim() || 'General Enquiry'}`;
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (feedback) feedback.innerHTML = '';

      const honey = document.getElementById('contact-honey');
      if (honey && honey.value) return;

      const nameEl = document.getElementById('contact-name');
      const emailEl = document.getElementById('contact-email');
      const phoneEl = document.getElementById('contact-phone');
      const messageEl = document.getElementById('contact-message');

      const cleanName = (nameEl?.value || '').trim();
      const cleanEmail = (emailEl?.value || '').trim();
      const cleanPhone = (phoneEl?.value || '').trim() || 'Not provided';
      const cleanSubject = (subjectInput?.value || '').trim() || 'General Enquiry';
      const cleanMessage = (messageEl?.value || '').trim();

      if (!cleanName) {
        if (feedback) feedback.innerHTML = renderBanner('error', '', 'Please enter your full name.');
        return;
      }
      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        if (feedback) {
          feedback.innerHTML = renderBanner('error', '', 'Please enter a valid email address.');
        }
        return;
      }
      if (cleanMessage.length < 10) {
        if (feedback) {
          feedback.innerHTML = renderBanner(
            'error',
            '',
            'Please enter a brief message (at least 10 characters).',
          );
        }
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `Derma Remedies Enquiry: ${cleanSubject}`,
            _replyto: cleanEmail,
            _template: 'table',
            _captcha: 'false',
            'Full Name': cleanName,
            'Email Address': cleanEmail,
            'Phone / Organization': cleanPhone,
            'Subject / Product': cleanSubject,
            Message: cleanMessage,
          }),
        });

        const data = await response.json().catch(() => ({}));
        const isSuccess = data.success === true || data.success === 'true';
        const needsActivation =
          typeof data.message === 'string' && /activat/i.test(data.message);

        if (!response.ok || (!isSuccess && !needsActivation)) {
          throw new Error(
            data.message || 'Unable to send your enquiry right now. Please try again shortly.',
          );
        }

        const record = {
          id: `DR-${Date.now().toString().slice(-5)}`,
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject,
          submittedAt: new Date().toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          }),
        };

        const next = [record, ...state.savedInquiries].slice(0, 5);
        saveInquiries(next);
        if (savedContainer) savedContainer.innerHTML = renderSavedInquiries(next);

        const msg = needsActivation
          ? 'Please check irudayaa@gmail.com once and click the activation link to finish connecting instant email delivery.'
          : 'Your enquiry has been emailed to irudayaa@gmail.com.';

        if (feedback) feedback.innerHTML = renderBanner('success', 'Form submitted', msg);
        form.reset();
        if (subjectHidden) subjectHidden.value = 'Derma Remedies Enquiry: General Enquiry';
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : 'Network error while sending the form. Please try again.';
        if (feedback) feedback.innerHTML = renderBanner('error', '', msg);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Submit Enquiry';
        }
      }
    });
  }
}

function renderApp() {
  stopCarouselTimer();
  disconnectScrollObserver();
  const root = document.getElementById('root');
  if (!root) return;

  let pageMarkup = '';
  switch (state.currentPage) {
    case 'about':
      pageMarkup = renderAboutView();
      break;
    case 'products':
      pageMarkup = renderProductsView(state.divisionFilter, state.searchQuery);
      break;
    case 'rd':
      pageMarkup = renderRDView();
      break;
    case 'careers':
      pageMarkup = renderCareersView(state.career);
      break;
    case 'contact':
      pageMarkup = renderContactView(state.savedInquiries);
      break;
    case 'home':
    default:
      pageMarkup = renderHomeView(state.activeSlide);
      break;
  }

  root.innerHTML = `<div class="relative flex min-h-screen flex-col bg-white text-[var(--derma-ink)]">
    ${renderNavbar(state.currentPage, state.mobileOpen)}
    <div class="flex-1">${pageMarkup}</div>
    ${renderFooter()}
  </div>`;

  bindGlobalShellEvents();
  if (state.currentPage === 'home') bindHomeEvents();
  if (state.currentPage === 'products') bindProductsEvents();
  if (state.currentPage === 'careers') bindCareersEvents();
  if (state.currentPage === 'contact') bindContactEvents();
}

renderApp();
