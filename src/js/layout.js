import { COMPANY, MEDIA } from './catalog.js';
import { SVG_ICONS } from './icons.js';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME', division: undefined },
  { id: 'about', label: 'ABOUT', division: undefined },
  { id: 'products', label: 'PRODUCTS', division: 'All' },
  { id: 'rd', label: 'R & D', division: undefined },
  { id: 'careers', label: 'CAREERS', division: undefined },
  { id: 'contact', label: 'CONTACT', division: undefined },
];

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderNavbar(currentPage, mobileOpen) {
  const isHome = currentPage === 'home';

  const desktopLinks = NAV_ITEMS.map((item) => {
    const active = currentPage === item.id;
    const divAttr = item.division ? ` data-division="${item.division}"` : '';
    return `<button
      type="button"
      data-nav="${item.id}"${divAttr}
      ${active ? 'aria-current="page"' : ''}
      data-active="${active}"
      class="derma-nav-link cursor-pointer font-display text-[13px] font-bold tracking-[0.04em] whitespace-nowrap shrink-0 xl:text-[13.5px]"
    >${item.label}</button>`;
  }).join('');

  const mobileLinks = NAV_ITEMS.map((item) => {
    const active = currentPage === item.id;
    const divAttr = item.division ? ` data-division="${item.division}"` : '';
    return `<button
      type="button"
      data-nav="${item.id}"${divAttr}
      ${active ? 'aria-current="page"' : ''}
      class="flex min-h-[44px] w-full cursor-pointer items-center rounded-r-md border-l-[3px] px-3 text-left font-display text-[13.5px] font-bold tracking-[0.04em] transition-colors ${
        active
          ? 'border-[var(--derma-blue)] bg-[var(--derma-band)]/55 text-[var(--derma-blue)]'
          : 'border-transparent text-[#6c7076] hover:bg-[var(--derma-surface)] hover:text-[var(--derma-blue)]'
      }"
    >${item.label}</button>`;
  }).join('');

  return `<header class="z-40 w-full ${
    isHome ? 'absolute top-0 right-0 left-0 bg-transparent' : 'relative derma-header-shell'
  }">
    ${
      !isHome
        ? '<div class="derma-header-band pointer-events-none absolute inset-0" aria-hidden="true"></div>'
        : ''
    }
    <div class="relative z-10 mx-auto flex h-[78px] max-w-[1280px] items-center justify-between gap-4 px-5 sm:h-[92px] sm:gap-6 sm:px-6 lg:h-[104px] lg:px-12 2xl:max-w-[1440px]">
      <button
        type="button"
        data-nav="home"
        class="cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--derma-blue)]"
        aria-label="Derma Remedies Home"
      >
        <img
          src="${MEDIA.logo}"
          alt="Derma Remedies Pharmaceuticals"
          referrerpolicy="no-referrer"
          class="block h-[46px] w-auto object-contain select-none sm:h-[62px] lg:h-[74px]"
        />
      </button>

      <nav class="hidden items-center gap-2 lg:flex xl:gap-3" aria-label="Primary navigation">
        ${desktopLinks}
      </nav>

      <div class="flex items-center gap-3.5 shrink-0 sm:gap-4 lg:pr-10 xl:pr-16 2xl:pr-20">
        <div class="hidden items-center gap-4 sm:flex">
          <a href="#facebook" data-dummy-social aria-label="Derma Remedies on Facebook" class="text-[#3e4145] transition-colors hover:text-[var(--derma-blue)]">${SVG_ICONS.facebook()}</a>
          <a href="#twitter" data-dummy-social aria-label="Derma Remedies on Twitter" class="text-[#3e4145] transition-colors hover:text-[var(--derma-blue)]">${SVG_ICONS.twitter()}</a>
          <a href="#youtube" data-dummy-social aria-label="Derma Remedies on YouTube" class="text-[#3e4145] transition-colors hover:text-[var(--derma-blue)]">${SVG_ICONS.youtube()}</a>
        </div>

        <button
          type="button"
          id="mobile-menu-toggle"
          aria-label="${mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}"
          aria-expanded="${mobileOpen}"
          class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-[var(--derma-border-strong)] bg-white/95 text-[var(--derma-navy)] lg:hidden"
        >
          ${mobileOpen ? SVG_ICONS.close() : SVG_ICONS.menu}
        </button>
      </div>
    </div>

    ${
      mobileOpen
        ? `<div class="relative z-20 border-t border-[var(--derma-border)] bg-white px-5 py-4 shadow-xl sm:px-6 lg:hidden">
            <nav class="flex flex-col gap-1" aria-label="Mobile navigation">
              ${mobileLinks}
              <div class="mt-3 flex items-center gap-5 border-t border-[var(--derma-border)] px-3 pt-4 sm:hidden">
                <a href="#facebook" data-dummy-social aria-label="Derma Remedies on Facebook" class="text-[#3e4145] hover:text-[var(--derma-blue)]">${SVG_ICONS.facebook('h-[19px] w-[19px]')}</a>
                <a href="#twitter" data-dummy-social aria-label="Derma Remedies on Twitter" class="text-[#3e4145] hover:text-[var(--derma-blue)]">${SVG_ICONS.twitter('h-[19px] w-[19px]')}</a>
                <a href="#youtube" data-dummy-social aria-label="Derma Remedies on YouTube" class="text-[#3e4145] hover:text-[var(--derma-blue)]">${SVG_ICONS.youtube('h-[20px] w-[20px]')}</a>
              </div>
            </nav>
          </div>`
        : ''
    }
  </header>`;
}

export function renderFooter() {
  return `<footer class="relative w-full bg-white">
    <div class="h-[5px] w-full bg-[#15418e]" aria-hidden="true"></div>

    <div class="relative overflow-hidden bg-white">
      <div class="relative mx-auto max-w-[1280px] px-5 py-10 sm:px-6 sm:py-12 lg:px-12 lg:py-14 2xl:max-w-[1440px]">
        ${SVG_ICONS.footerFloral}

        <div class="relative z-10 grid grid-cols-1 items-start gap-7 md:grid-cols-[auto_1fr_auto] md:gap-10 lg:gap-16">
          <div class="flex justify-start md:pt-0.5">
            <button
              type="button"
              data-nav="home"
              aria-label="Derma Remedies Home"
              class="cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#15418e]"
            >
              <img
                src="${MEDIA.logo}"
                alt="Derma Remedies Pharmaceuticals"
                referrerpolicy="no-referrer"
                class="block h-[56px] w-auto object-contain select-none sm:h-[68px] lg:h-[76px]"
              />
            </button>
          </div>

          <div class="max-w-[720px] 2xl:max-w-[780px]">
            <p class="text-[14.5px] leading-[1.7] text-[#4c4f54] sm:text-[15.5px]">
              At Derma Remedies, we understand that your skin is unique. That&rsquo;s why we offer
              a variety of dermatology and Cosmetology Products to meet your individual needs. Our
              wide range of result driven and World class Dermatology and Cosmetology products are
              here to help you achieve healthy, radiant skin.
            </p>

            <div class="mt-5 flex flex-wrap items-center gap-5 sm:mt-6 sm:gap-6">
              <span class="font-display text-[14px] font-bold text-[#3e4145] sm:text-[14.5px]">
                Follow us on Social Media
              </span>
              <div class="flex items-center gap-5">
                <a href="#facebook" data-dummy-social aria-label="Derma Remedies on Facebook" class="text-[#3e4145] transition-colors hover:text-[#15418e]">${SVG_ICONS.facebook('h-[19px] w-[19px]')}</a>
                <a href="#twitter" data-dummy-social aria-label="Derma Remedies on Twitter" class="text-[#3e4145] transition-colors hover:text-[#15418e]">${SVG_ICONS.twitter('h-[19px] w-[19px]')}</a>
                <a href="#youtube" data-dummy-social aria-label="Derma Remedies on YouTube" class="text-[#3e4145] transition-colors hover:text-[#15418e]">${SVG_ICONS.youtube('h-[20px] w-[20px]')}</a>
              </div>
            </div>
          </div>

          <div class="flex items-end justify-end self-end md:pb-0.5">
            <button
              type="button"
              id="scroll-to-top-btn"
              aria-label="Scroll back to top"
              class="derma-scroll-top-btn inline-flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-[3px] bg-[#15418e] text-white shadow-md hover:bg-[#0f316e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15418e]"
            >
              ${SVG_ICONS.arrowUp}
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="w-full bg-[#15418e]">
      <div class="mx-auto flex max-w-[1280px] items-center justify-center px-5 py-3.5 text-center sm:justify-start sm:px-6 sm:text-left lg:px-12 2xl:max-w-[1440px]">
        <p class="text-[12.5px] leading-relaxed font-medium text-white sm:text-[13px]">
          ${escapeHtml(COMPANY.copyrightPrefix)} | Powered by
          <span class="group relative inline-block">
            <a
              href="https://www.foshes.com"
              target="_blank"
              rel="noopener noreferrer"
              class="cursor-pointer border-b border-white/60 font-semibold transition-colors hover:border-white focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white"
            >Foshes IT</a>
            <span
              role="tooltip"
              class="pointer-events-none invisible absolute right-0 bottom-full z-50 pb-2.5 opacity-0 transition-all duration-200 ease-out translate-y-1 group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:left-1/2 sm:right-auto sm:-translate-x-1/2"
            >
              <span class="relative block whitespace-nowrap rounded-lg border border-[#d6e3f3] bg-white px-4 py-2.5 text-left text-[12.5px] leading-relaxed font-medium text-[#022b4b] shadow-[0_10px_28px_rgba(2,43,75,0.2)]">
                <span class="block font-display text-[12px] font-bold text-[#15418e]">Foshes IT</span>
                <span class="mt-0.5 flex items-center gap-1.5">
                  <span>Mobile:</span>
                  <a href="tel:+918807057123" class="font-semibold text-[#022b4b] transition-colors hover:text-[#15418e] hover:underline">+91 8807057123</a>
                  <a
                    href="https://wa.me/918807057123?text=Hi%20Foshes"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with Foshes IT on WhatsApp"
                    title="WhatsApp Foshes IT"
                    class="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-150 hover:scale-110 hover:bg-[#1ebe5d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
                  >
                    ${SVG_ICONS.whatsapp()}
                  </a>
                </span>
                <span class="block">
                  Website:
                  <a href="https://www.foshes.com" target="_blank" rel="noopener noreferrer" class="font-semibold text-[#15418e] transition-colors hover:underline">www.foshes.com</a>
                </span>
                <span aria-hidden="true" class="absolute right-5 -bottom-[5px] h-2.5 w-2.5 rotate-45 border-r border-b border-[#d6e3f3] bg-white sm:left-1/2 sm:right-auto sm:-translate-x-1/2"></span>
              </span>
            </span>
          </span>
        </p>
      </div>
    </div>
  </footer>`;
}
