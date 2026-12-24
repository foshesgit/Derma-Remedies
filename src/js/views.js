import { COMPANY, MEDIA, OPEN_ROLES, PRODUCTS, PRODUCT_RANGE_ITEMS } from './catalog.js';
import { SVG_ICONS } from './icons.js';
import { escapeHtml } from './layout.js';

export const ITEMS_PER_SLIDE = 6;
export const TOTAL_SLIDES = Math.ceil(PRODUCT_RANGE_ITEMS.length / ITEMS_PER_SLIDE);

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function renderInnerHero({ title, anchorHref, anchorLabel, svgMarkup }) {
  return `<section class="derma-contact-hero">
    <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div class="derma-contact-hero-band absolute inset-0"></div>
    </div>
    <div class="relative z-10 mx-auto flex min-h-[120px] max-w-[1280px] items-end px-5 pb-6 sm:min-h-[140px] sm:px-6 sm:pb-7 lg:min-h-[156px] lg:px-12 lg:pb-8 2xl:max-w-[1440px]">
      <h1 class="derma-section-title text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.15]">${title}</h1>
      <a
        href="${anchorHref}"
        aria-label="${anchorLabel}"
        class="derma-map-pin-badge absolute right-5 -bottom-[42px] flex h-[84px] w-[84px] items-center justify-center rounded-full border border-[#eef3f8] bg-white sm:right-[14%] sm:-bottom-[50px] sm:h-[100px] sm:w-[100px] lg:right-[21%] lg:-bottom-[59px] lg:h-[118px] lg:w-[118px] 2xl:right-[23%] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--derma-blue)]"
      >
        ${svgMarkup}
      </a>
    </div>
  </section>`;
}

export function renderHomeCarouselContent(activeSlide) {
  const visibleItems = PRODUCT_RANGE_ITEMS.slice(
    activeSlide * ITEMS_PER_SLIDE,
    (activeSlide + 1) * ITEMS_PER_SLIDE,
  );

  const circles = visibleItems
    .map(
      (item) => `<div title="${escapeHtml(item.name)}" class="flex w-full max-w-[156px] flex-col items-center">
        <span class="flex h-[126px] w-[126px] items-center justify-center overflow-hidden rounded-full bg-[#e6eefb] p-4 sm:h-[144px] sm:w-[144px] lg:h-[138px] lg:w-[138px] xl:h-[150px] xl:w-[150px]">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" referrerpolicy="no-referrer" class="h-full w-full object-contain" />
        </span>
        <span class="mt-2.5 w-full truncate text-center font-display text-[12px] font-bold text-[#16428f] sm:text-[12.5px]">${escapeHtml(item.name)}</span>
      </div>`,
    )
    .join('');

  const dots = Array.from({ length: TOTAL_SLIDES })
    .map((_, idx) => {
      const isActive = idx === activeSlide;
      return `<button
        type="button"
        role="tab"
        data-slide="${idx}"
        aria-selected="${isActive}"
        aria-label="Show product group ${idx + 1} of ${TOTAL_SLIDES}"
        class="h-[8px] cursor-pointer rounded-full transition-all duration-200 sm:h-[7px] ${
          isActive
            ? 'w-6 bg-[#16428f]'
            : 'w-[8px] bg-[#d8dde6] hover:bg-[#9aa5b5] sm:w-[7px]'
        }"
      ></button>`;
    })
    .join('');

  return `<div class="derma-carousel-fade mt-8 grid grid-cols-2 place-items-center gap-x-4 gap-y-6 sm:mt-10 sm:grid-cols-3 sm:gap-6 lg:grid-cols-6 lg:gap-4 xl:gap-5">${circles}</div>
    <div class="mt-8 flex items-center justify-center gap-2.5 sm:mt-9" role="tablist" aria-label="Product range slides">${dots}</div>`;
}

// Switch between 'standard' ("Standard Home Page Hero section")
// and 'animated' ("Animation Home Page Hero section") anytime.
export const ACTIVE_HOME_HERO = 'animated';

/* Standard Home Page Hero section (original preserved design) */
export function renderStandardHomeHero() {
  return `<div class="derma-hero-shadow">
    <section
      data-hero-variant="standard"
      aria-label="Standard Home Page Hero section"
      class="relative min-h-[460px] overflow-hidden bg-[var(--derma-hero-bg)] sm:min-h-[500px] lg:min-h-[520px] 2xl:min-h-[580px]"
    >
      <div class="derma-diagonal-band pointer-events-none absolute inset-0" aria-hidden="true"></div>
      <div class="relative mx-auto flex min-h-[460px] max-w-[1280px] flex-col justify-end px-5 pt-[86px] sm:min-h-[500px] sm:px-6 sm:pt-[96px] lg:min-h-[520px] lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:pt-[104px] 2xl:min-h-[580px] 2xl:max-w-[1440px]">
        <div class="relative z-10 flex w-full items-center justify-center pt-6 pb-6 sm:pb-8 lg:w-[54%] lg:justify-end lg:pr-8 lg:pb-14 2xl:pb-20">
          <div class="relative flex items-center justify-end py-3 sm:py-4">
            <div class="pointer-events-none absolute top-1/2 -left-8 -translate-y-1/2 sm:-left-16 lg:-left-20">${SVG_ICONS.floralOutline}</div>
            <h1 class="relative z-10 text-right font-display leading-[0.98] tracking-[-0.02em]">
              <span class="block text-[24px] font-medium text-[#022b4b] sm:text-[32px] lg:text-[36px] 2xl:text-[40px]">Reinvent</span>
              <span class="mt-1 block text-[24px] font-medium text-[#022b4b] sm:text-[32px] lg:text-[36px] 2xl:text-[40px]">your</span>
              <span class="mt-0.5 block text-[44px] font-extrabold leading-[0.88] tracking-[-0.03em] text-[#16428f] sm:text-[62px] lg:text-[74px] 2xl:text-[84px]">skincare</span>
              <span class="mt-2.5 block text-[16px] font-normal tracking-[-0.01em] text-[#022b4b] sm:text-[21px] lg:text-[23px] 2xl:text-[25px]">with Derma Remedies</span>
            </h1>
          </div>
        </div>
        <div class="relative z-10 mx-auto flex w-full max-w-[320px] items-end justify-center sm:max-w-[360px] lg:mx-0 lg:w-[46%] lg:max-w-none lg:justify-start lg:pl-2">
          <img src="${MEDIA.heroWoman}" alt="Smiling woman representing Derma Remedies skincare" referrerpolicy="no-referrer" class="block h-[260px] w-auto object-contain object-bottom sm:h-[340px] lg:h-[405px] 2xl:h-[455px]" />
        </div>
      </div>
    </section>
  </div>`;
}

/* Animation Home Page Hero section (pure HTML5/CSS3 animation) */
export function renderAnimatedHomeHero() {
  return `<div class="derma-hero-shadow">
    <section
      data-hero-variant="animated"
      aria-label="Animation Home Page Hero section"
      class="derma-hero-anim-bg relative min-h-[460px] overflow-hidden sm:min-h-[500px] lg:min-h-[520px] 2xl:min-h-[580px]"
    >
      <!-- Ambient glowing orbs gliding softly across the background -->
      <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span class="derma-hero-bg-orb derma-hero-bg-orb-1"></span>
        <span class="derma-hero-bg-orb derma-hero-bg-orb-2"></span>
      </div>

      <!-- Subtle flowing wave gliding seamlessly along the lower backdrop -->
      <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div class="derma-hero-bg-wave-track flex">
          <svg class="h-full w-1/2 shrink-0" viewBox="0 0 1440 160" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 96C120 54 240 124 360 92C480 60 600 18 720 62C840 106 960 54 1080 92C1200 124 1320 60 1440 96V160H0V96Z" fill="rgba(255,255,255,0.62)"/>
            <path d="M0 116C180 78 360 142 540 108C720 74 900 132 1080 98C1260 64 1350 112 1440 116V160H0V116Z" fill="rgba(206,229,252,0.48)"/>
          </svg>
          <svg class="h-full w-1/2 shrink-0" viewBox="0 0 1440 160" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 96C120 54 240 124 360 92C480 60 600 18 720 62C840 106 960 54 1080 92C1200 124 1320 60 1440 96V160H0V96Z" fill="rgba(255,255,255,0.62)"/>
            <path d="M0 116C180 78 360 142 540 108C720 74 900 132 1080 98C1260 64 1350 112 1440 116V160H0V116Z" fill="rgba(206,229,252,0.48)"/>
          </svg>
        </div>
      </div>

      <!-- Animated diagonal pale-blue ribbon with subtle gliding sheen -->
      <div class="derma-hero-anim-band pointer-events-none absolute inset-0" aria-hidden="true"></div>

      <!-- Delicate floating skincare hydration droplets -->
      <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span class="derma-hero-droplet derma-hero-droplet-1"></span>
        <span class="derma-hero-droplet derma-hero-droplet-2"></span>
        <span class="derma-hero-droplet derma-hero-droplet-3"></span>
        <span class="derma-hero-droplet derma-hero-droplet-4"></span>
        <span class="derma-hero-droplet derma-hero-droplet-5"></span>
      </div>

      <div class="relative mx-auto flex min-h-[460px] max-w-[1280px] flex-col justify-end px-5 pt-[86px] sm:min-h-[500px] sm:px-6 sm:pt-[96px] lg:min-h-[520px] lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:pt-[104px] 2xl:min-h-[580px] 2xl:max-w-[1440px]">
        <div class="relative z-10 flex w-full items-center justify-center pt-6 pb-6 sm:pb-8 lg:w-[54%] lg:justify-end lg:pr-8 lg:pb-14 2xl:pb-20">
          <div class="relative flex items-center justify-end py-3 sm:py-4">
            <div class="derma-hero-anim-floral-in pointer-events-none absolute top-1/2 -left-8 -translate-y-1/2 sm:-left-16 lg:-left-20">
              <div class="derma-hero-anim-floral-spin">${SVG_ICONS.floralOutline}</div>
            </div>
            <h1 class="relative z-10 text-right font-display leading-[0.98] tracking-[-0.02em]">
              <span class="derma-hero-line derma-hero-line-1 block text-[24px] font-medium text-[#022b4b] sm:text-[32px] lg:text-[36px] 2xl:text-[40px]">Reinvent</span>
              <span class="derma-hero-line derma-hero-line-2 mt-1 block text-[24px] font-medium text-[#022b4b] sm:text-[32px] lg:text-[36px] 2xl:text-[40px]">your</span>
              <span class="derma-hero-line derma-hero-line-3 derma-skincare-glow mt-0.5 block text-[44px] font-extrabold leading-[0.88] tracking-[-0.03em] sm:text-[62px] lg:text-[74px] 2xl:text-[84px]">skincare</span>
              <span class="derma-hero-line derma-hero-line-4 mt-2.5 block text-[16px] font-normal tracking-[-0.01em] text-[#022b4b] sm:text-[21px] lg:text-[23px] 2xl:text-[25px]">with Derma Remedies</span>
            </h1>
          </div>
        </div>
        <div class="relative z-10 mx-auto flex w-full max-w-[320px] items-end justify-center sm:max-w-[360px] lg:mx-0 lg:w-[46%] lg:max-w-none lg:justify-start lg:pl-2">
          <span class="derma-hero-anim-aura" aria-hidden="true"></span>
          <img src="${MEDIA.heroWoman}" alt="Smiling woman representing Derma Remedies skincare" referrerpolicy="no-referrer" class="derma-hero-anim-portrait relative z-10 block h-[260px] w-auto object-contain object-bottom sm:h-[340px] lg:h-[405px] 2xl:h-[455px]" />
        </div>
      </div>
    </section>
  </div>`;
}

export function renderHomeView(activeSlide) {
  const heroMarkup =
    ACTIVE_HOME_HERO === 'standard' ? renderStandardHomeHero() : renderAnimatedHomeHero();

  return `<main>
    ${heroMarkup}

    <section class="bg-white py-14 sm:py-16 lg:py-20 2xl:py-24 overflow-hidden">
      <div class="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-12 2xl:max-w-[1380px]">
        <h2 class="derma-section-title derma-reveal derma-reveal-up text-center text-[22px] sm:text-[26px] lg:text-[28px]">Discover the range of our Products</h2>
        <div class="mx-auto mt-10 grid max-w-[500px] grid-cols-1 gap-7 sm:mt-12 lg:max-w-[920px] lg:grid-cols-2 lg:gap-8 2xl:max-w-[980px]">
          <div class="derma-reveal derma-reveal-left derma-delay-100">
            <button type="button" data-nav="products" data-division="Dermatology" class="group relative flex h-[132px] w-full cursor-pointer items-center text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#15418e] sm:h-[164px] lg:h-[176px]">
              <div class="relative ml-[66px] flex h-full w-full flex-col items-end justify-center bg-[#15418e] pr-5 pb-5 pl-[74px] text-right transition-colors duration-200 group-hover:bg-[#113575] sm:ml-[82px] sm:pr-7 sm:pb-6 sm:pl-[92px] lg:ml-[88px] lg:pr-8 lg:pl-[96px]">
                <span class="font-display text-[15px] font-bold tracking-[0.02em] text-white sm:text-[18.5px] lg:text-[20px]">DERMATOLOGY</span>
                <span class="mt-0.5 font-display text-[13.5px] font-medium text-white/95 sm:text-[16px] lg:text-[16.5px]">Products</span>
                <span class="derma-chevron-group absolute right-5 bottom-4 sm:right-7 sm:bottom-5 lg:right-8" aria-hidden="true">
                  <span class="derma-chevron"></span><span class="derma-chevron"></span><span class="derma-chevron"></span>
                </span>
              </div>
              <img src="${MEDIA.cardDermatology}" alt="Dermatology Products" referrerpolicy="no-referrer" class="pointer-events-none absolute top-0 left-0 h-[132px] w-[132px] rounded-full object-cover shadow-xs transition-transform duration-200 group-hover:scale-[1.03] sm:h-[164px] sm:w-[164px] lg:h-[176px] lg:w-[176px]" />
            </button>
          </div>

          <div class="derma-reveal derma-reveal-right derma-delay-200">
            <button type="button" data-nav="products" data-division="Cosmetology" class="group relative flex h-[132px] w-full cursor-pointer items-center text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#15418e] sm:h-[164px] lg:h-[176px]">
              <div class="relative mr-[66px] flex h-full w-full flex-col items-start justify-center bg-[#15418e] pr-[74px] pb-5 pl-5 text-left transition-colors duration-200 group-hover:bg-[#113575] sm:mr-[82px] sm:pr-[92px] sm:pb-6 sm:pl-7 lg:mr-[88px] lg:pr-[96px] lg:pl-8">
                <span class="font-display text-[15px] font-bold tracking-[0.02em] text-white sm:text-[18.5px] lg:text-[20px]">COSMETOLOGY</span>
                <span class="mt-0.5 font-display text-[13.5px] font-medium text-white/95 sm:text-[16px] lg:text-[16.5px]">Products</span>
                <span class="derma-chevron-group absolute bottom-4 left-5 sm:bottom-5 sm:left-7 lg:left-8" aria-hidden="true">
                  <span class="derma-chevron"></span><span class="derma-chevron"></span><span class="derma-chevron"></span>
                </span>
              </div>
              <img src="${MEDIA.cardCosmetology}" alt="Cosmetology Products" referrerpolicy="no-referrer" class="pointer-events-none absolute top-0 right-0 h-[132px] w-[132px] rounded-full object-cover shadow-xs transition-transform duration-200 group-hover:scale-[1.03] sm:h-[164px] sm:w-[164px] lg:h-[176px] lg:w-[176px]" />
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-[#f6faff] py-14 sm:py-16 lg:py-20 2xl:py-24 overflow-hidden">
      <div class="mx-auto max-w-[1080px] px-5 sm:px-6 lg:px-10 2xl:max-w-[1240px]">
        <div class="derma-reveal derma-reveal-scale grid grid-cols-1 items-stretch overflow-hidden bg-white shadow-[0_8px_28px_rgba(2,43,75,0.04)] lg:grid-cols-12">
          <div class="derma-reveal derma-reveal-up derma-delay-150 flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 lg:col-span-7 lg:py-12 lg:pr-12">
            <h2 class="derma-section-title text-[23px] sm:text-[26px] lg:text-[28px]">About Us</h2>
            <p class="mt-4 text-[14.5px] leading-[1.7] text-[#3f444a] sm:mt-5">Derma Remedies was incepted with the vision of being the leading provider for derma care products internationally, and currently earns its popularity through medical advances achieved in the field of dermatology.</p>
            <p class="mt-4 text-[14.5px] leading-[1.7] text-[#3f444a]">Entry into the Indian market, has been marked by healthcare professionals quickly adopting our top brands as they have proved their reputation for being both safe and fast. The brands have become synonymous with creating a niche in the field of dermatology.</p>
            <div class="mt-6 sm:mt-7">
              <button type="button" data-nav="about" class="group inline-flex cursor-pointer items-center gap-3 text-[14.5px] font-bold text-[#16428f] transition-colors hover:text-[#103270] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16428f]">
                <span>Read More...</span>
                <span class="derma-chevron-group derma-chevron-blue" aria-hidden="true">
                  <span class="derma-chevron"></span><span class="derma-chevron"></span><span class="derma-chevron"></span>
                </span>
              </button>
            </div>
          </div>
          <div class="min-h-[240px] overflow-hidden bg-[#eaf3f7] sm:min-h-[300px] lg:col-span-5 lg:min-h-[340px]">
            <img src="${MEDIA.homeAboutLab}" alt="Research scientist inspecting dermatology formulation in laboratory" referrerpolicy="no-referrer" class="derma-reveal derma-reveal-zoom derma-delay-200 h-full w-full object-cover object-center" />
          </div>
        </div>
      </div>
    </section>

    <section id="home-product-carousel" class="bg-white py-14 sm:py-16 lg:py-20 2xl:py-24 overflow-hidden">
      <div class="mx-auto max-w-[1080px] px-5 sm:px-6 lg:px-10 2xl:max-w-[1240px]">
        <div class="derma-reveal derma-reveal-up flex items-center justify-between gap-4">
          <h2 class="derma-section-title text-[23px] sm:text-[26px] lg:text-[28px]">Our Product Ranges</h2>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" id="carousel-prev" aria-label="Previous products" class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#d6e3f3] bg-white text-[#16428f] transition-colors hover:border-[#16428f] hover:bg-[#f0f6ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16428f]">${SVG_ICONS.chevronLeft}</button>
            <button type="button" id="carousel-next" aria-label="Next products" class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#d6e3f3] bg-white text-[#16428f] transition-colors hover:border-[#16428f] hover:bg-[#f0f6ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16428f]">${SVG_ICONS.chevronRight}</button>
          </div>
        </div>
        <div id="carousel-stage" class="derma-reveal derma-reveal-up derma-delay-150">${renderHomeCarouselContent(activeSlide)}</div>
      </div>
    </section>
  </main>`;
}

export function renderAboutView() {
  const infoSvg = `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="derma-map-pin-svg h-[48px] w-[48px] sm:h-[58px] sm:w-[58px] lg:h-[68px] lg:w-[68px]">
    <rect x="15" y="15" width="44" height="44" rx="7" fill="#FDD247" transform="rotate(-9 37 37)"/>
    <path d="M23 23H57C59.8 23 62 25.2 62 28V52L52 62H23C20.2 62 18 59.8 18 57V28C18 25.2 20.2 23 23 23Z" fill="#F2F5F9"/>
    <path d="M52 52H62L52 62V52Z" fill="#D5DEE8"/>
    <circle cx="40" cy="42.5" r="14" fill="#2389F5"/>
    <circle cx="40" cy="35.5" r="2.2" fill="#FFFFFF"/>
    <rect x="38" y="40" width="4" height="10.5" rx="2" fill="#FFFFFF"/>
  </svg>`;

  return `<main>
    ${renderInnerHero({
      title: 'About Us',
      anchorHref: '#about-overview',
      anchorLabel: 'Jump to About Us overview',
      svgMarkup: infoSvg,
    })}
    <section id="about-overview" class="scroll-mt-24 bg-white pt-16 pb-12 sm:pt-20 sm:pb-14 lg:pt-20 lg:pb-16">
      <div class="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-12 2xl:max-w-[1440px]">
        <div class="max-w-[780px] space-y-5 font-display text-[15.5px] font-medium leading-[1.7] text-[var(--derma-blue)] sm:space-y-6 sm:text-[17px] lg:text-[18px]">
          <p>Derma Remedies was incepted with the vision of being the leading provider for derma care products internationally, and currently earns its popularity through medical advances achieved in the field of dermatology.</p>
          <p>Entry into the Indian market, has been marked by healthcare professionals quickly adopting our top brands as they have proved their reputation for being both safe and fast. The brands have become synonymous with creating a niche in the field of dermatology.</p>
        </div>
      </div>
    </section>
    <section class="bg-[#f6faff] py-12 sm:py-16 lg:py-20">
      <div class="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-12 2xl:max-w-[1380px]">
        <div class="grid grid-cols-1 overflow-hidden bg-white lg:grid-cols-12">
          <div class="flex flex-col justify-center space-y-5 p-6 text-[14.5px] leading-[1.7] text-[#3a3f46] sm:p-10 sm:text-[15px] lg:col-span-7 lg:px-12 lg:py-14">
            <p>Our skin care solutions address various problems relating to dermatology, by establishing and applying manufacturing procedures with utmost care and using modern technology that effectively support and achieve the goal of providing healthy skin.</p>
            <p>In keeping with our management philosophy of turning out products that stand the test of time. Our top priority has been to establish a state-of-the-art manufacturing facility which is designed to produce high quality, formulations using cost efficient processes and has well equipped laboratories and trained personnel to ensure compliance with international quality standards.</p>
            <p>The company has in-house development and medical teams to undertake product and clinical development tailored to needs of the International &amp; National market. Derma Remedies believes in providing quality skin care products that bring back glow and smile to millions of consumers and patients round the country</p>
          </div>
          <div class="bg-[#e8f0f6] lg:col-span-5">
            <img src="${MEDIA.homeAboutLab}" alt="Derma Remedies scientist conducting dermatology quality research" class="h-full min-h-[260px] w-full object-cover object-top sm:min-h-[340px] lg:min-h-full" />
          </div>
        </div>
      </div>
    </section>
  </main>`;
}

export function getFilteredProducts(divisionFilter, searchQuery) {
  const q = String(searchQuery || '').trim().toLowerCase();
  return PRODUCTS.filter((item) => {
    if (divisionFilter !== 'All' && item.division !== divisionFilter) return false;
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.division.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.form.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q)
    );
  });
}

export function renderProductsSummary(divisionFilter, searchQuery, count) {
  const hasFilters = divisionFilter !== 'All' || String(searchQuery || '').trim() !== '';
  return `<span class="tabular-nums">Showing <strong class="text-[var(--derma-navy)]">${count}</strong> of ${PRODUCTS.length} products</span>
    ${
      hasFilters
        ? '<button type="button" id="products-reset-btn" class="cursor-pointer font-semibold text-[var(--derma-blue)] hover:underline">Reset filters</button>'
        : ''
    }`;
}

export function renderProductsResults(divisionFilter, searchQuery) {
  const filtered = getFilteredProducts(divisionFilter, searchQuery);
  const activeTitle = divisionFilter === 'All' ? 'All Products' : divisionFilter;

  if (filtered.length === 0) {
    return `<section class="bg-[#f6faff] py-16 sm:py-20">
      <div class="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-12 2xl:max-w-[1440px]">
        <div class="rounded-xl border border-[var(--derma-border)] bg-white px-6 py-16 text-center">
          <p class="font-display text-[18px] font-bold text-[var(--derma-navy)]">No matching products found</p>
          <p class="mt-2 text-[14.5px] leading-[1.7] text-[var(--derma-ink-secondary)]">Try another search term or view both Dermatology and Cosmetology products.</p>
          <button type="button" id="products-empty-reset-btn" class="mt-5 cursor-pointer rounded-md bg-[var(--derma-blue)] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[var(--derma-blue-hover)]">Show All Products</button>
        </div>
      </div>
    </section>`;
  }

  const cards = filtered
    .map(
      (product) => `<article class="flex h-full w-full flex-col overflow-hidden border border-[#eef2f7] bg-white text-left shadow-[0_2px_10px_rgba(2,43,75,0.03)] sm:min-h-[164px] sm:flex-row lg:min-h-[168px]">
        <div class="h-[130px] w-full shrink-0 sm:h-auto sm:w-[44%]">
          <div class="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#eaf2fb] px-2.5 py-2.5 sm:px-4 sm:py-3">
            <div class="flex h-full w-full items-center justify-center bg-[#e6eefb] px-1.5 sm:px-2">
              <img src="${product.packImage}" alt="${escapeHtml(product.name)} — ${escapeHtml(product.form)}" referrerpolicy="no-referrer" class="h-full w-full object-contain" />
            </div>
          </div>
        </div>
        <div class="flex flex-1 flex-col justify-between bg-white p-3.5 sm:px-5 sm:py-5 xl:px-6 xl:py-6">
          <div>
            <h3 class="font-display text-[14.5px] font-extrabold leading-[1.22] tracking-[-0.02em] text-[var(--derma-blue)] sm:text-[17px] xl:text-[18.5px]">${escapeHtml(product.name)}</h3>
            <p class="mt-1 font-display text-[10.5px] font-semibold tracking-[0.03em] text-[#3a3f46] uppercase sm:mt-1.5 sm:text-[11.5px] xl:text-[12px]">${escapeHtml(product.form)}</p>
          </div>
          <p class="mt-3 text-[12px] leading-[1.45] text-[#3a3f46] sm:mt-5 sm:text-[13px] xl:text-[13.5px]">${escapeHtml(product.category)}</p>
        </div>
      </article>`,
    )
    .join('');

  return `<section class="derma-products-dot-bg py-10 sm:py-14 lg:py-18">
    <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 2xl:max-w-[1440px]">
      <div class="mb-6 flex items-center justify-between gap-4 sm:mb-9">
        <h2 class="derma-section-title text-[22px] sm:text-[26px] lg:text-[28px]">${escapeHtml(activeTitle)}</h2>
        <p class="shrink-0 text-[13px] font-semibold text-[var(--derma-blue)] tabular-nums">${filtered.length} ${filtered.length === 1 ? 'Product' : 'Products'}</p>
      </div>
      <div class="grid auto-rows-fr grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-10">${cards}</div>
    </div>
  </section>`;
}

export function renderProductsView(divisionFilter, searchQuery) {
  const bottleSvg = `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="derma-map-pin-svg h-[48px] w-[48px] sm:h-[58px] sm:w-[58px] lg:h-[68px] lg:w-[68px]">
    <circle cx="40" cy="42" r="24" fill="#EAF3FF"/>
    <rect x="24" y="21" width="16" height="6" rx="2" fill="#16428F"/>
    <rect x="28" y="16" width="8" height="5" rx="1.5" fill="#2389F5"/>
    <path d="M21 31C21 28.2 23.2 26 26 26H38C40.8 26 43 28.2 43 31V57C43 59.2 41.2 61 39 61H25C22.8 61 21 59.2 21 57V31Z" fill="#FFFFFF" stroke="#16428F" stroke-width="2.5"/>
    <rect x="23" y="36" width="18" height="14" fill="#2389F5"/>
    <rect x="27" y="41" width="10" height="2.4" rx="1.2" fill="#FFFFFF"/>
    <rect x="29" y="45" width="6" height="2" rx="1" fill="#CBE4FF"/>
    <rect x="42" y="42" width="21" height="5" rx="2" fill="#157A6E"/>
    <rect x="41" y="47" width="23" height="14" rx="4" fill="#FFFFFF" stroke="#157A6E" stroke-width="2.5"/>
    <rect x="44" y="52" width="17" height="4" rx="2" fill="#5AC4B6"/>
    <path d="M55 21L56.5 25.5L61 27L56.5 28.5L55 33L53.5 28.5L49 27L53.5 25.5L55 21Z" fill="#FDD247"/>
  </svg>`;

  const filtered = getFilteredProducts(divisionFilter, searchQuery);
  const tabs = ['All', 'Dermatology', 'Cosmetology']
    .map((tab) => {
      const active = divisionFilter === tab;
      return `<button type="button" role="tab" data-division-tab="${tab}" aria-selected="${active}" class="flex-1 cursor-pointer rounded-md px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors sm:flex-none ${
        active
          ? 'bg-white text-[var(--derma-blue)] shadow-xs'
          : 'text-[var(--derma-ink-secondary)] hover:text-[var(--derma-blue)]'
      }">${tab === 'All' ? 'All Products' : tab}</button>`;
    })
    .join('');

  return `<main>
    ${renderInnerHero({
      title: 'Products',
      anchorHref: '#products-catalog',
      anchorLabel: 'Jump to Products catalog',
      svgMarkup: bottleSvg,
    })}
    <section id="products-catalog" class="scroll-mt-8 border-b border-[var(--derma-border)] bg-white pt-16 pb-6 sm:pt-20 sm:pb-7 lg:pt-20 lg:pb-8">
      <div class="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-12 2xl:max-w-[1440px]">
        <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div class="flex w-full items-center gap-1 overflow-x-auto rounded-lg bg-[var(--derma-surface-alt)] p-1 sm:inline-flex sm:w-fit" role="tablist" aria-label="Filter by division">
            ${tabs}
          </div>
          <div class="relative w-full lg:w-auto">
            ${SVG_ICONS.search}
            <input type="text" id="products-search-input" value="${escapeHtml(searchQuery)}" placeholder="Search product, form, or category..." class="h-10 w-full rounded-md border border-[var(--derma-border-strong)] bg-white pr-8 pl-9 text-[13.5px] text-[var(--derma-navy)] placeholder:text-[var(--derma-ink-muted)] focus:border-[var(--derma-blue)] focus:outline-none sm:w-64" />
            <button type="button" id="products-search-clear" aria-label="Clear search" class="${
              searchQuery ? '' : 'hidden'
            } absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-[var(--derma-ink-muted)] hover:text-[var(--derma-navy)]">${SVG_ICONS.close('h-4 w-4')}</button>
          </div>
        </div>
        <div id="products-summary-bar" class="mt-5 flex flex-wrap items-center justify-between gap-2 text-[13.5px] text-[var(--derma-ink-muted)]">
          ${renderProductsSummary(divisionFilter, searchQuery, filtered.length)}
        </div>
      </div>
    </section>
    <div id="products-results-container">${renderProductsResults(divisionFilter, searchQuery)}</div>
  </main>`;
}

export function renderRDView() {
  const labSvg = `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="derma-map-pin-svg h-[48px] w-[48px] sm:h-[58px] sm:w-[58px] lg:h-[68px] lg:w-[68px]">
    <path d="M20 35H28V43L37 59C38.4 61.5 36.6 64.5 33.8 64.5H14.2C11.4 64.5 9.6 61.5 11 59L20 43V35Z" fill="#E8EFF8"/>
    <path d="M14.3 53H33.7L37 59C38.4 61.5 36.6 64.5 33.8 64.5H14.2C11.4 64.5 9.6 61.5 11 59L14.3 53Z" fill="#F04E68"/>
    <ellipse cx="24" cy="53" rx="9.7" ry="1.8" fill="#FF758F"/>
    <rect x="18" y="32" width="12" height="3.5" rx="1.75" fill="#B8CBE3"/>
    <path d="M53 26C63 26 67 35 67 44C67 52.5 62.5 58.5 53 60" stroke="#4D94F7" stroke-width="7.5" stroke-linecap="round"/>
    <path d="M53 26C61.5 26 65 34.5 65 44C65 51.5 61 57 53 58.5" stroke="#7CB3FF" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
    <rect x="47" y="13" width="6.5" height="9" rx="1.5" fill="#23335A"/>
    <rect x="44.5" y="21" width="11.5" height="20" rx="2.5" fill="#4D94F7"/>
    <rect x="46.5" y="23" width="3" height="16" rx="1" fill="#8BC0FF" opacity="0.65"/>
    <rect x="47.5" y="40" width="5.5" height="6" rx="1" fill="#23335A"/>
    <circle cx="53.5" cy="27" r="4" fill="#23335A"/>
    <circle cx="53.5" cy="27" r="1.6" fill="#DCE8F7"/>
    <rect x="36" y="51" width="21" height="4" rx="2" fill="#23335A"/>
    <path d="M35 64C35 61.2 37.2 59 40 59H58C60.8 59 63 61.2 63 64V66.5H35V64Z" fill="#23335A"/>
    <rect x="35" y="64" width="28" height="2.8" rx="1.4" fill="#16223F"/>
    <rect x="39" y="61.2" width="12" height="1.8" rx="0.9" fill="#4D94F7" opacity="0.8"/>
  </svg>`;

  return `<main>
    ${renderInnerHero({
      title: 'R &amp; D',
      anchorHref: '#rd-overview',
      anchorLabel: 'Jump to Research and Development overview',
      svgMarkup: labSvg,
    })}
    <section id="rd-overview" class="scroll-mt-24 bg-white pt-18 pb-12 sm:pt-22 sm:pb-16 lg:pt-24 lg:pb-20">
      <div class="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-12 2xl:max-w-[1380px]">
        <div class="lg:col-span-6">
          <h2 class="font-display text-[20px] font-bold leading-[1.42] tracking-[-0.01em] text-[var(--derma-blue)] sm:text-[22px] lg:text-[23px]">We have collaborations with some of the leading state of the art manufacturers in the country who produce very unique and high quality products.</h2>
          <p class="mt-6 text-[15px] leading-[1.7] text-[#3a3f46] sm:text-[15.5px]">The manufacturing facilities associated with us are equipped with high-end R &amp; D facilities that meet global standards and also maintain highest quality standards. Our state-of-the-art manufacturing facilities include the following;</p>
        </div>
        <div class="lg:col-span-6">
          <div class="overflow-hidden bg-[#eef2f6]">
            <img src="${MEDIA.rdResearchers}" alt="Derma Remedies researchers analyzing formulations with a laboratory microscope" class="aspect-[527/268] w-full object-cover object-top" />
          </div>
        </div>
      </div>
    </section>
    <section class="relative overflow-hidden bg-[#f6faff] py-14 sm:py-20 lg:py-24">
      <div aria-hidden="true" class="pointer-events-none absolute -right-32 -bottom-44 h-[360px] w-[520px] rounded-full bg-[var(--derma-band)]/75 sm:-right-28 sm:-bottom-56 sm:h-[460px] sm:w-[680px] lg:-right-24 lg:-bottom-64 lg:h-[520px] lg:w-[780px]"></div>
      <div class="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-12 2xl:max-w-[1380px]">
        <div class="grid grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-[0_12px_36px_rgba(2,43,75,0.06)] lg:grid-cols-12 lg:rounded-l-[28px] lg:rounded-r-[4px]">
          <div class="flex flex-col items-center justify-center px-6 py-10 text-center sm:px-10 sm:py-12 lg:col-span-5 lg:border-r lg:border-[#f0f4fa] lg:px-10 lg:py-16">
            <h2 class="derma-section-title text-[20px] sm:text-[22px]">Our Collaboration Partners</h2>
            <div class="mt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-9">
              <div class="flex h-[126px] w-[126px] items-center justify-center overflow-hidden rounded-full bg-[#dcebff] transition-transform duration-200 hover:-translate-y-1 sm:h-[140px] sm:w-[140px]">
                <img src="${MEDIA.partnerGnosis}" alt="Gnosis" class="h-full w-full object-contain" />
              </div>
              <div class="flex h-[126px] w-[126px] items-center justify-center overflow-hidden rounded-full bg-[#dcebff] transition-transform duration-200 hover:-translate-y-1 sm:h-[140px] sm:w-[140px]">
                <img src="${MEDIA.partnerVelite}" alt="Velite" class="h-full w-full object-contain" />
              </div>
            </div>
          </div>
          <div class="flex flex-col justify-center space-y-5 border-t border-[#f0f4fa] px-6 py-9 text-[14.5px] leading-[1.7] text-[#3a3f46] sm:px-10 sm:py-12 sm:text-[15px] lg:col-span-7 lg:border-t-0 lg:px-14 lg:py-16">
            <p>Partnerships and collaborations are in our DNA &mdash; from academic and clinical researchers to Dermatology and Cosmetology manufacturers. We understand that the best science and the best medicines only advance when the right people and organizations work together to leverage their collective expertise.</p>
            <p>We are proud of our record of collaborations with world-class pharmaceutical manufacturers, as well as leading research institutions. The Company&apos;s success establishing and growing these relationships is a reflection of our strong scientific acumen and strategic vision.</p>
          </div>
        </div>
      </div>
    </section>
  </main>`;
}

export function renderCareerRolesList(selectedRole) {
  return OPEN_ROLES.map((role) => {
    const isSelected = selectedRole === role.title;
    return `<div data-role-card="${escapeHtml(role.title)}" class="rounded-xl border p-5 transition-colors sm:p-6 ${
      isSelected
        ? 'border-[var(--derma-blue)] bg-[var(--derma-surface)]'
        : 'border-[var(--derma-border)] bg-white'
    }">
      <div class="flex flex-wrap items-center gap-3 text-[12px] text-[var(--derma-ink-muted)]">
        <span class="font-semibold text-[var(--derma-blue)]">${escapeHtml(role.department)}</span>
        <span aria-hidden="true">·</span>
        <span class="inline-flex items-center gap-1">${SVG_ICONS.mapPin}${escapeHtml(role.location)}</span>
        <span aria-hidden="true">·</span>
        <span class="inline-flex items-center gap-1">${SVG_ICONS.briefcase}${escapeHtml(role.type)}</span>
      </div>
      <h3 class="mt-2 font-display text-[18px] font-bold text-[var(--derma-navy)]">${escapeHtml(role.title)}</h3>
      ${role.summary ? `<p class="mt-2.5 text-[14px] leading-relaxed text-[var(--derma-ink-secondary)]">${escapeHtml(role.summary)}</p>` : ''}
      ${
        role.qualifications
          ? `<p class="mt-2.5 text-[14px] leading-relaxed text-[var(--derma-ink-secondary)]"><span class="font-semibold text-[var(--derma-navy)]">${escapeHtml(
              role.qualificationsLabel || 'Qualifications',
            )}: </span>${escapeHtml(role.qualifications)}</p>`
          : ''
      }
      ${
        role.requirements && role.requirements.length
          ? `<ul class="mt-2.5 list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed text-[var(--derma-ink-secondary)]">${role.requirements
              .map((item) => `<li>${escapeHtml(item)}</li>`)
              .join('')}</ul>`
          : ''
      }
      ${role.note ? `<p class="mt-2.5 text-[14px] leading-relaxed text-[var(--derma-ink-secondary)]">${escapeHtml(role.note)}</p>` : ''}
    </div>`;
  }).join('');
}

export function renderResumeControl(resumeFile) {
  if (resumeFile) {
    return `<div class="flex items-center justify-between gap-2 rounded-md border border-[var(--derma-blue)]/40 bg-[#f4f8ff] px-3 py-2.5 text-[13px] text-[var(--derma-navy)]">
      <div class="flex min-w-0 items-center gap-2">
        ${SVG_ICONS.fileText}
        <div class="min-w-0">
          <p class="truncate font-medium">${escapeHtml(resumeFile.name)}</p>
          <p class="text-[11.5px] text-[var(--derma-ink-muted)]">${formatFileSize(resumeFile.size)}</p>
        </div>
      </div>
      <button type="button" id="career-resume-remove" aria-label="Remove uploaded resume" class="shrink-0 cursor-pointer rounded p-1 text-[var(--derma-ink-muted)] transition-colors hover:bg-white hover:text-[#8a2d2d]">${SVG_ICONS.close('h-4 w-4')}</button>
    </div>`;
  }

  return `<label for="career-resume" class="flex cursor-pointer flex-col items-center justify-center gap-1 rounded-md border border-dashed border-[var(--derma-border-strong)] bg-[#fafcff] px-3 py-3.5 text-center transition-colors hover:border-[var(--derma-blue)] hover:bg-[#f2f7ff]">
    ${SVG_ICONS.upload}
    <span class="text-[13px] font-medium text-[var(--derma-navy)]">Choose Resume File</span>
    <span class="text-[11.5px] text-[var(--derma-ink-muted)]">PDF, DOC, or DOCX (Max 5 MB)</span>
  </label>`;
}

export function renderCareersView(careerState) {
  const teamSvg = `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="derma-map-pin-svg h-[48px] w-[48px] sm:h-[58px] sm:w-[58px] lg:h-[68px] lg:w-[68px]">
    <line x1="20" y1="36" x2="20" y2="12" stroke="#6E9FA0" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M20 12L31 19.5L20 22V12Z" fill="#4DB6AC"/>
    <line x1="60" y1="36" x2="60" y2="12" stroke="#6E9FA0" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M60 12L49 19.5L60 22V12Z" fill="#4DB6AC"/>
    <circle cx="40" cy="27" r="5.5" fill="#378CC9"/>
    <path d="M27.5 22L36 33.5H44L52.5 22" stroke="#378CC9" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M34.5 34H45.5L44.5 66H40.8V50H39.2V66H35.5L34.5 34Z" fill="#378CC9"/>
    <circle cx="24" cy="40" r="4.5" fill="#D12D58"/>
    <path d="M14.5 37.5L20.5 45.5H27.5L31.5 39" stroke="#D12D58" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M19.5 46H28.5L27.8 67H24.6V56H23.4V67H20.2L19.5 46Z" fill="#D12D58"/>
    <circle cx="56" cy="40" r="4.5" fill="#F0B52E"/>
    <path d="M48.5 39L52.5 45.5H59.5L65.5 37.5" stroke="#F0B52E" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M51.5 46H60.5L59.8 67H56.6V56H55.4V67H52.2L51.5 46Z" fill="#F0B52E"/>
  </svg>`;

  const options = OPEN_ROLES.map(
    (r) => `<option value="${escapeHtml(r.title)}" ${careerState.selectedRole === r.title ? 'selected' : ''}>${escapeHtml(r.title)}</option>`,
  ).join('');

  return `<main>
    ${renderInnerHero({
      title: 'Careers',
      anchorHref: '#open-positions',
      anchorLabel: 'Jump to Current Openings',
      svgMarkup: teamSvg,
    })}
    <section class="bg-white pt-18 pb-12 sm:pt-22 sm:pb-16 lg:pt-24 lg:pb-20">
      <div class="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-12 2xl:max-w-[1380px]">
        <div class="lg:col-span-6">
          <h2 class="derma-section-title text-[21px] leading-[1.28] sm:text-[23px] lg:text-[24px]">Make a difference to people&apos;s health, every day</h2>
          <p class="mt-5 text-[15px] leading-[1.7] text-[#3a3f46] sm:text-[15.5px]">Working at Derma Remedies Pharmaceuticals is not just a job, it&apos;s so much more than that. Here, you get to spend each day helping millions of people around the world enjoy healthier lives. At the same time, you&apos;ll be joining a dedicated team, united by the strong sense that we&apos;re building something greater than ourselves.</p>
          <p class="mt-4 text-[15px] leading-[1.7] text-[#3a3f46] sm:text-[15.5px]">Its purpose-filled work, which leads to a fulfilling career. You&apos;ll be supported and empowered to be the best you can be, with many opportunities for growth and development along the way.</p>
          <p class="mt-5 text-[15px] font-bold text-[#222a33] sm:text-[15.5px]">You are Welcome.</p>
        </div>
        <div class="lg:col-span-6">
          <div class="overflow-hidden bg-[#eef2f6]">
            <img src="${MEDIA.careersTeam}" alt="Derma Remedies Pharmaceuticals team collaborating and welcoming colleagues" class="aspect-[527/310] w-full object-cover object-top" />
          </div>
        </div>
      </div>
    </section>

    <section id="open-positions" class="scroll-mt-24 border-t border-[var(--derma-border)] bg-[#f6faff] py-12 sm:py-16 lg:py-20">
      <div class="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-5 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-12 2xl:max-w-[1380px]">
        <div class="space-y-5 lg:col-span-7">
          <h2 class="derma-section-title text-[22px] sm:text-[23px]">Current Openings</h2>
          <div id="career-roles-list" class="space-y-4">${renderCareerRolesList(careerState.selectedRole)}</div>
        </div>

        <div class="lg:col-span-5">
          <div class="rounded-xl border border-[var(--derma-border)] bg-white p-5 sm:p-7">
            <h2 class="derma-section-title text-[20px] sm:text-[21px]">Quick Application</h2>
            <p class="mt-1.5 text-[13.5px] text-[var(--derma-ink-secondary)]">
              You can also email your resume directly to
              <a href="mailto:${COMPANY.email}" class="font-medium text-[var(--derma-blue)] hover:underline">${COMPANY.email}</a>.
            </p>
            <div id="career-feedback"></div>
            <form id="career-form" action="https://formsubmit.co/irudayaa@gmail.com" method="POST" enctype="multipart/form-data" class="mt-5 space-y-4" novalidate>
              <input type="hidden" name="_subject" id="career-subject-hidden" value="Derma Remedies Job Application: ${escapeHtml(careerState.selectedRole)}" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="text" name="_honey" id="career-honey" class="hidden" tabindex="-1" autocomplete="off" aria-hidden="true" />
              <div>
                <label for="career-role" class="mb-1 block text-[12.5px] font-semibold text-[var(--derma-navy)]">Position</label>
                <select id="career-role" name="Position" class="h-10 w-full rounded-md border border-[var(--derma-border-strong)] bg-white px-3 text-[13.5px] text-[var(--derma-navy)] focus:border-[var(--derma-blue)] focus:outline-none">${options}</select>
              </div>
              <div>
                <label for="career-name" class="mb-1 block text-[12.5px] font-semibold text-[var(--derma-navy)]">Full Name *</label>
                <input id="career-name" name="Full Name" type="text" required placeholder="Your name" class="h-10 w-full rounded-md border border-[var(--derma-border-strong)] bg-white px-3 text-[13.5px] text-[var(--derma-navy)] focus:border-[var(--derma-blue)] focus:outline-none" />
              </div>
              <div>
                <label for="career-email" class="mb-1 block text-[12.5px] font-semibold text-[var(--derma-navy)]">Email Address *</label>
                <input id="career-email" name="Email Address" type="email" required placeholder="you@domain.com" class="h-10 w-full rounded-md border border-[var(--derma-border-strong)] bg-white px-3 text-[13.5px] text-[var(--derma-navy)] focus:border-[var(--derma-blue)] focus:outline-none" />
              </div>
              <div>
                <label for="career-exp" class="mb-1 block text-[12.5px] font-semibold text-[var(--derma-navy)]">Relevant Experience</label>
                <input id="career-exp" name="Relevant Experience" type="text" placeholder="e.g., 3 years pharma field sales" class="h-10 w-full rounded-md border border-[var(--derma-border-strong)] bg-white px-3 text-[13.5px] text-[var(--derma-navy)] focus:border-[var(--derma-blue)] focus:outline-none" />
              </div>
              <div>
                <label for="career-resume" class="mb-1 block text-[12.5px] font-semibold text-[var(--derma-navy)]">Upload Resume</label>
                <input id="career-resume" name="attachment" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" class="sr-only" />
                <div id="career-resume-ui">${renderResumeControl(careerState.resumeFile)}</div>
              </div>
              <div>
                <label for="career-note" class="mb-1 block text-[12.5px] font-semibold text-[var(--derma-navy)]">Brief Introduction</label>
                <textarea id="career-note" name="Brief Introduction" rows="3" placeholder="Share your location preference and background..." class="w-full rounded-md border border-[var(--derma-border-strong)] bg-white px-3 py-2.5 text-[13.5px] text-[var(--derma-navy)] focus:border-[var(--derma-blue)] focus:outline-none"></textarea>
              </div>
              <button type="submit" id="career-submit-btn" class="h-10 w-full cursor-pointer rounded-md bg-[var(--derma-blue)] px-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-[var(--derma-blue-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--derma-blue)] disabled:cursor-not-allowed disabled:opacity-70">Submit Application</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </main>`;
}

export function renderSavedInquiries(savedInquiries) {
  if (!savedInquiries || !savedInquiries.length) return '';
  return `<div class="mt-8 border-t border-[var(--derma-border)] pt-6">
    <h3 class="font-display text-[13px] font-semibold text-[var(--derma-navy)]">Recent Enquiries Saved on This Device</h3>
    <ul class="mt-3 divide-y divide-[var(--derma-border)] text-[13px]">
      ${savedInquiries
        .map(
          (inq) => `<li class="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div class="min-w-0">
              <span class="font-semibold text-[var(--derma-navy)]">${escapeHtml(inq.subject)}</span>
              <span class="ml-2 text-[var(--derma-ink-muted)]">· ${escapeHtml(inq.name)}</span>
            </div>
            <span class="shrink-0 text-[12px] text-[var(--derma-ink-muted)] tabular-nums">${escapeHtml(inq.submittedAt)}</span>
          </li>`,
        )
        .join('')}
    </ul>
  </div>`;
}

export function renderContactView(savedInquiries) {
  const pinSvg = `<svg viewBox="0 0 64 82" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="derma-map-pin-svg h-[46px] w-[36px] sm:h-[56px] sm:w-[44px] lg:h-[66px] lg:w-[52px]">
    <defs><clipPath id="derma-contact-pin-clip"><path d="M32 3C17.088 3 5 15.088 5 30c0 16.5 16.2 28.5 24.4 47.4.95 2.15 4.25 2.15 5.2 0C42.8 58.5 59 46.5 59 30 59 15.088 46.912 3 32 3Z"/></clipPath></defs>
    <g clip-path="url(#derma-contact-pin-clip)">
      <rect x="0" y="0" width="64" height="82" fill="#34A853"/>
      <path d="M32 0H64V52L32 30L17 0H32Z" fill="#4285F4"/>
      <path d="M0 0H26L32 30L11 49L0 35V0Z" fill="#EA4335"/>
      <path d="M0 35L32 30L20 62L0 48V35Z" fill="#FBBC05"/>
    </g>
    <circle cx="32" cy="30" r="10.5" fill="#FFFFFF"/>
  </svg>`;

  return `<main>
    ${renderInnerHero({
      title: 'Contact Us',
      anchorHref: '#office-details',
      anchorLabel: 'Jump to Administrative Office address',
      svgMarkup: pinSvg,
    })}
    <section id="office-details" class="scroll-mt-24 bg-white pt-18 pb-12 sm:pt-22 sm:pb-16 lg:pt-24 lg:pb-20">
      <div class="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-12 2xl:max-w-[1380px]">
        <div class="lg:col-span-6">
          <h2 class="derma-section-title text-[22px] leading-[1.2] sm:text-[24px]">Our Administrative Office</h2>
          <div class="mt-5 space-y-3.5 text-[15px] font-medium text-[#222a33] sm:text-[15.5px]">
            <div class="flex items-start gap-3.5">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="mt-0.5 h-[19px] w-[19px] shrink-0 text-[var(--derma-blue)]">
                <path d="M12 2C7.86 2 4.5 5.36 4.5 9.5C4.5 14.95 12 22 12 22C12 22 19.5 14.95 19.5 9.5C19.5 5.36 16.14 2 12 2Z" fill="currentColor"/>
                <circle cx="12" cy="9.5" r="2.8" fill="#FFFFFF"/>
              </svg>
              <p class="leading-[1.7]">No.11, Nilkanth, Vastrapur, Ahmadabad, Gujarat, 380015</p>
            </div>
            <div class="flex items-center gap-3.5">
              ${SVG_ICONS.mail}
              <a href="mailto:${COMPANY.email}" class="break-all transition-colors hover:text-[var(--derma-blue)]">${COMPANY.email}</a>
            </div>
          </div>
          <h3 class="derma-section-title mt-9 text-[21px] leading-[1.2] sm:mt-10 sm:text-[23px]">Working Hours</h3>
          <div class="mt-3.5 flex flex-wrap items-center gap-x-8 gap-y-1 text-[15px] font-medium text-[#222a33] sm:text-[15.5px]">
            <span>Mon - Sat :</span><span>9 am to 5 pm</span>
          </div>
          <p class="mt-5 text-[15px] font-medium leading-[1.7] text-[#222a33] sm:text-[15.5px]">We are closed on Sundays and major holidays.</p>
        </div>
        <div class="lg:col-span-6">
          <div class="overflow-hidden bg-[#16181c]">
            <img src="${MEDIA.contactOfficeCubes}" alt="Contact Derma Remedies by person, phone, or email" class="aspect-[2/1] w-full object-cover" />
          </div>
        </div>
      </div>
    </section>

    <section class="border-t border-[var(--derma-border)] bg-[#f6faff] py-12 sm:py-16 lg:py-20">
      <div class="mx-auto max-w-[820px] px-5 sm:px-6">
        <div class="rounded-xl border border-[var(--derma-border)] bg-white p-5 sm:p-7 lg:p-9">
          <h2 class="derma-section-title text-[21px] sm:text-[23px]">Send an Enquiry</h2>
          <p class="mt-1.5 text-[14px] text-[var(--derma-ink-secondary)]">Share your product or partnership question and our team will respond promptly.</p>
          <div id="contact-feedback"></div>
          <form id="contact-form" action="https://formsubmit.co/irudayaa@gmail.com" method="POST" class="mt-6 space-y-5" novalidate>
            <input type="hidden" name="_subject" id="contact-subject-hidden" value="Derma Remedies Enquiry: General Enquiry" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="text" name="_honey" id="contact-honey" class="hidden" tabindex="-1" autocomplete="off" aria-hidden="true" />
            <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label for="contact-name" class="mb-1.5 block text-[13px] font-semibold text-[var(--derma-navy)]">Full Name *</label>
                <input id="contact-name" name="Full Name" type="text" required placeholder="Dr. / Mr. / Ms. Name" class="h-11 w-full rounded-md border border-[var(--derma-border-strong)] bg-white px-3.5 text-[14px] text-[var(--derma-navy)] placeholder:text-[var(--derma-ink-muted)] focus:border-[var(--derma-teal)] focus:outline-none" />
              </div>
              <div>
                <label for="contact-email" class="mb-1.5 block text-[13px] font-semibold text-[var(--derma-navy)]">Email Address *</label>
                <input id="contact-email" name="Email Address" type="email" required placeholder="name@domain.com" class="h-11 w-full rounded-md border border-[var(--derma-border-strong)] bg-white px-3.5 text-[14px] text-[var(--derma-navy)] placeholder:text-[var(--derma-ink-muted)] focus:border-[var(--derma-teal)] focus:outline-none" />
              </div>
            </div>
            <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label for="contact-phone" class="mb-1.5 block text-[13px] font-semibold text-[var(--derma-navy)]">Phone / Organization</label>
                <input id="contact-phone" name="Phone / Organization" type="text" placeholder="Optional" class="h-11 w-full rounded-md border border-[var(--derma-border-strong)] bg-white px-3.5 text-[14px] text-[var(--derma-navy)] placeholder:text-[var(--derma-ink-muted)] focus:border-[var(--derma-teal)] focus:outline-none" />
              </div>
              <div>
                <label for="contact-subject" class="mb-1.5 block text-[13px] font-semibold text-[var(--derma-navy)]">Subject / Product</label>
                <input id="contact-subject" name="Subject / Product" type="text" placeholder="e.g., Photocross Nano Gel" class="h-11 w-full rounded-md border border-[var(--derma-border-strong)] bg-white px-3.5 text-[14px] text-[var(--derma-navy)] placeholder:text-[var(--derma-ink-muted)] focus:border-[var(--derma-teal)] focus:outline-none" />
              </div>
            </div>
            <div>
              <label for="contact-message" class="mb-1.5 block text-[13px] font-semibold text-[var(--derma-navy)]">Message *</label>
              <textarea id="contact-message" name="Message" rows="5" required placeholder="Write your inquiry regarding products, distribution, or availability..." class="w-full resize-y rounded-md border border-[var(--derma-border-strong)] bg-white px-3.5 py-3 text-[14px] text-[var(--derma-navy)] placeholder:text-[var(--derma-ink-muted)] focus:border-[var(--derma-teal)] focus:outline-none"></textarea>
            </div>
            <button type="submit" id="contact-submit-btn" class="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-md bg-[var(--derma-teal)] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--derma-teal-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--derma-teal)] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto">Submit Enquiry</button>
          </form>
          <div id="contact-saved-inquiries">${renderSavedInquiries(savedInquiries)}</div>
        </div>
      </div>
    </section>
  </main>`;
}
