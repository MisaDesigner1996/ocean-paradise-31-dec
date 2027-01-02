/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { LayoutGrid } from 'lucide-react';
import { LanguageProvider } from './i18n/LanguageContext';
import { Option4HomePage } from './option4/Option4HomePage';
import { Option4RoomsPage } from './option4/Option4RoomsPage';
import { Option4OffersPage } from './option4/Option4OffersPage';
import { Option4AccommodationPage } from './option4/Option4AccommodationPage';
import { Option4MealPlansPage } from './option4/Option4MealPlansPage';
import { Option4FaqPage } from './option4/Option4FaqPage';
import { Option4CampaignPage } from './option4/Option4CampaignPage';
import { DEFAULT_CAMPAIGN_SLUG, resolveCampaignSlug } from './option4/option4CampaignData';
import { Option4ContactPage } from './option4/Option4ContactPage';
import { CoverPage } from './presentation/CoverPage';
import {
  AppView,
  isCaptureMode,
  OptionId,
  resolvePreviewDevice,
} from './presentation/optionsRegistry';

type DesignVersion = OptionId;
type Option4Page =
  | 'home'
  | 'rooms'
  | 'offers'
  | 'accommodation'
  | 'meal-plans'
  | 'faq'
  | 'campaign'
  | 'contact';

function resolveViewFromLocation(): AppView {
  if (typeof window === 'undefined') return 'cover';
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const viewParam = params.get('view')?.toLowerCase();
  const optionParam = params.get('option')?.toLowerCase();

  if (viewParam === 'cover') return 'cover';
  if (viewParam === 'option1' || viewParam === '1') return 'option1';
  if (viewParam === 'option2' || viewParam === '2') return 'option2';

  if (
    optionParam === '2' ||
    optionParam === 'option2' ||
    path.startsWith('/option-2') ||
    path.startsWith('/option2') ||
    hash.startsWith('#option2') ||
    hash.startsWith('#/option-2')
  ) {
    return 'option2';
  }
  if (optionParam === '1' || optionParam === 'option1') {
    return 'option1';
  }

  // Deep links directly to subpages open inside Option 1
  if (
    path.startsWith('/accommodation') ||
    path.startsWith('/contact') ||
    path.startsWith('/locate') ||
    hash === '#accommodation' ||
    hash === '#/accommodation' ||
    hash === '#contact' ||
    hash === '#contact-us' ||
    hash === '#/contact'
  ) {
    return 'option1';
  }

  // Inside preview/capture mode default to option1 if no view was specified
  if (resolvePreviewDevice() !== null || isCaptureMode()) {
    return 'option1';
  }

  return 'cover';
}

function resolvePageFromLocation(): Option4Page {
  if (typeof window === 'undefined') return 'home';
  const isOpt2 = resolveViewFromLocation() === 'option2';
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (
    isOpt2 &&
    (path.startsWith('/option-2/rooms') ||
      path.startsWith('/rooms') ||
      hash === '#rooms' ||
      hash === '#/rooms')
  ) {
    return 'rooms';
  }
  if (
    isOpt2 &&
    (path.startsWith('/option-2/offers') ||
      path.startsWith('/offers') ||
      hash === '#offers' ||
      hash === '#/offers')
  ) {
    return 'offers';
  }
  if (
    path.startsWith('/accommodation') ||
    path.startsWith('/option-2/accommodation') ||
    hash === '#accommodation' ||
    hash === '#/accommodation'
  ) {
    return 'accommodation';
  }
  if (
    isOpt2 &&
    (path.startsWith('/option-2/meal-plans') ||
      path.startsWith('/meal-plans') ||
      hash === '#meal-plans' ||
      hash === '#/meal-plans')
  ) {
    return 'meal-plans';
  }
  if (
    isOpt2 &&
    (path.startsWith('/option-2/faq') ||
      path.startsWith('/faq') ||
      hash === '#faq' ||
      hash === '#/faq')
  ) {
    return 'faq';
  }
  if (
    isOpt2 &&
    (path.startsWith('/option-2/campaign') ||
      path.startsWith('/campaign') ||
      hash.startsWith('#campaign') ||
      hash.startsWith('#/campaign'))
  ) {
    return 'campaign';
  }
  if (
    path.startsWith('/contact') ||
    path.startsWith('/option-2/contact') ||
    path.startsWith('/locate') ||
    hash === '#contact' ||
    hash === '#contact-us' ||
    hash === '#/contact'
  ) {
    return 'contact';
  }
  return 'home';
}

function resolveCampaignSlugFromLocation(): string {
  if (typeof window === 'undefined') return DEFAULT_CAMPAIGN_SLUG;
  const path = window.location.pathname.toLowerCase();
  const pathMatch = path.match(/^\/(?:option-2\/)?campaign(?:\/([^/?#]+))?/);
  if (pathMatch) {
    return resolveCampaignSlug(pathMatch[1]);
  }
  const hash = window.location.hash.toLowerCase();
  const hashMatch = hash.match(/^#\/?campaign(?:\/([^/?#]+))?/);
  if (hashMatch) {
    return resolveCampaignSlug(hashMatch[1]);
  }
  return DEFAULT_CAMPAIGN_SLUG;
}

function buildRouteUrl(view: AppView, page: Option4Page, campaignSlug?: string): string {
  if (view === 'cover') {
    return '/';
  }
  const targetPath =
    view === 'option2'
      ? page === 'rooms'
        ? '/option-2/rooms'
        : page === 'offers'
          ? '/option-2/offers'
          : page === 'accommodation'
            ? '/option-2/accommodation'
            : page === 'meal-plans'
              ? '/option-2/meal-plans'
              : page === 'faq'
                ? '/option-2/faq'
                : page === 'campaign'
                  ? `/option-2/campaign/${resolveCampaignSlug(campaignSlug)}`
                  : page === 'contact'
                    ? '/option-2/contact'
                    : '/'
      : page === 'accommodation'
        ? '/accommodation'
        : page === 'contact'
          ? '/contact'
          : '/';
  return `${targetPath}?view=${encodeURIComponent(view)}`;
}

function updateBrowserRoute(view: AppView, page: Option4Page, campaignSlug?: string) {
  if (typeof window === 'undefined') return;
  const nextUrl = buildRouteUrl(view, page, campaignSlug);
  const currentUrl = `${window.location.pathname}${window.location.search}`;
  if (currentUrl !== nextUrl) {
    try {
      window.history.pushState({ view, page }, '', nextUrl);
    } catch {
      // Ignore history errors in restricted sandboxed contexts
    }
  }
}

function AppContent() {
  const [previewDevice] = useState(() => resolvePreviewDevice());
  const [captureActive] = useState(() => isCaptureMode());
  const isEmbeddedStage = previewDevice !== null || captureActive;

  const [activeView, setActiveView] = useState<AppView>(() => resolveViewFromLocation());
  const [activePage, setActivePage] = useState<Option4Page>(() => resolvePageFromLocation());
  const [campaignSlug, setCampaignSlug] = useState<string>(() => resolveCampaignSlugFromLocation());
  const [accommodationRoomId, setAccommodationRoomId] = useState<string | null>(null);
  const [pendingHomeAction, setPendingHomeAction] = useState<string | null>(null);

  const designVersion: DesignVersion = activeView === 'option2' ? 'option2' : 'option1';

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (previewDevice) {
      document.documentElement.classList.add('preview-mode');
      return () => document.documentElement.classList.remove('preview-mode');
    }
    if (captureActive) {
      document.documentElement.classList.add('capture-mode');
      return () => document.documentElement.classList.remove('capture-mode');
    }
  }, [previewDevice, captureActive]);

  useEffect(() => {
    const onPopState = () => {
      setActiveView(resolveViewFromLocation());
      setActivePage(resolvePageFromLocation());
      setCampaignSlug(resolveCampaignSlugFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (activeView === 'cover') {
      const coverTitle = 'Homepage Options | Ocean Paradise Resort & Spa Zanzibar';
      document.title = coverTitle;
      const ogTitleEl = document.querySelector('meta[property="og:title"]');
      if (ogTitleEl) ogTitleEl.setAttribute('content', coverTitle);
      return;
    }
    const isOpt2 = designVersion === 'option2';
    const nextTitle = !isOpt2
      ? 'Ocean Paradise Resort & Spa Zanzibar | Luxury Beachfront Resort'
      : activePage === 'rooms'
        ? 'Rooms | Ocean Paradise Resort & Spa Zanzibar'
        : activePage === 'offers'
          ? 'Offers | Ocean Paradise Resort & Spa Zanzibar'
          : activePage === 'meal-plans'
            ? 'Meal Plans | Ocean Paradise Resort & Spa Zanzibar'
            : activePage === 'contact'
              ? 'Contact & Location | Ocean Paradise Resort & Spa Zanzibar'
              : 'Ocean Paradise Resort & Spa Zanzibar | Four-Star Beachfront Resort';
    const nextDesc = !isOpt2
      ? "An authentic luxury tropical beachfront resort set across 6.5 hectares of lush gardens along Zanzibar's picturesque North East coast in Pwani Mchangani."
      : activePage === 'rooms'
        ? 'Explore our Standard Garden, Deluxe, Deluxe Seafront, and Junior Suite rooms at Ocean Paradise Resort & Spa Zanzibar.'
        : activePage === 'offers'
          ? 'View current direct booking offers including 10% off direct stays at Ocean Paradise Resort & Spa Zanzibar.'
          : activePage === 'meal-plans'
            ? 'Compare Half Board, Full Board, and All Inclusive meal plans at Ocean Paradise Resort & Spa Zanzibar.'
            : activePage === 'contact'
              ? 'Find Ocean Paradise Resort & Spa in Pwani Mchangani, Zanzibar, with contact details, inquiry form, directions, and an embedded map.'
              : "An authentic four-star tropical beachfront resort set across 6.5 hectares of lush gardens along Zanzibar's picturesque North East coast in Pwani Mchangani.";
    document.title = nextTitle;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', nextDesc);
    const ogTitleEl = document.querySelector('meta[property="og:title"]');
    if (ogTitleEl) ogTitleEl.setAttribute('content', nextTitle);
    const ogDescEl = document.querySelector('meta[property="og:description"]');
    if (ogDescEl) ogDescEl.setAttribute('content', nextDesc);

    const existingRobots = document.querySelector('meta[name="robots"]');
    if (isOpt2 && activePage === 'campaign') {
      if (existingRobots) {
        existingRobots.setAttribute('content', 'noindex, nofollow');
      } else {
        const robotsMeta = document.createElement('meta');
        robotsMeta.setAttribute('name', 'robots');
        robotsMeta.setAttribute('content', 'noindex, nofollow');
        robotsMeta.setAttribute('data-campaign-robots', 'true');
        document.head.appendChild(robotsMeta);
      }
    } else if (existingRobots && existingRobots.getAttribute('data-campaign-robots') === 'true') {
      existingRobots.remove();
    }
  }, [activeView, designVersion, activePage]);

  const openCoverPage = () => {
    setActiveView('cover');
    setActivePage('home');
    updateBrowserRoute('cover', 'home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openOption = (next: DesignVersion) => {
    setActiveView(next);
    setActivePage('home');
    updateBrowserRoute(next, 'home', campaignSlug);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const switchDesignVersion = (next: DesignVersion) => {
    if (activeView === next) return;
    const nextPage: Option4Page =
      next === 'option1' &&
      (activePage === 'rooms' ||
        activePage === 'offers' ||
        activePage === 'meal-plans' ||
        activePage === 'faq' ||
        activePage === 'campaign')
        ? 'home'
        : activePage;
    setActiveView(next);
    if (nextPage !== activePage) {
      setActivePage(nextPage);
    }
    updateBrowserRoute(next, nextPage, campaignSlug);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openAccommodationPage = (roomId: string | null = null) => {
    setAccommodationRoomId(roomId);
    setActivePage('accommodation');
    updateBrowserRoute(designVersion, 'accommodation');
    if (!roomId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const openRoomsPage = (roomId: string | null = null) => {
    setAccommodationRoomId(roomId);
    setActivePage('rooms');
    updateBrowserRoute(designVersion, 'rooms');
    if (!roomId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const openOffersPage = () => {
    setActivePage('offers');
    updateBrowserRoute(designVersion, 'offers');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openMealPlansPage = () => {
    setActivePage('meal-plans');
    updateBrowserRoute(designVersion, 'meal-plans');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openFaqPage = () => {
    setActivePage('faq');
    updateBrowserRoute(designVersion, 'faq');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openContactPage = () => {
    setActivePage('contact');
    updateBrowserRoute(designVersion, 'contact');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openHomePage = (sectionSelector?: string) => {
    setActivePage('home');
    updateBrowserRoute(designVersion, 'home');
    if (sectionSelector) {
      if (designVersion === 'option2') {
        setPendingHomeAction(sectionSelector);
      } else {
        window.setTimeout(() => {
          const el = document.querySelector(sectionSelector);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 90);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  if (activeView === 'cover') {
    return <CoverPage onOpenOption={openOption} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1e293b]">
      {activePage === 'rooms' && designVersion === 'option2' ? (
        <Option4RoomsPage
          key={`${designVersion}-rooms`}
          initialRoomId={accommodationRoomId}
          onNavigateHome={openHomePage}
          onOpenOffers={openOffersPage}
          onOpenMealPlans={openMealPlansPage}
          onOpenFaq={openFaqPage}
          onNavigateContact={openContactPage}
          useIhotelierBooking={true}
        />
      ) : activePage === 'offers' && designVersion === 'option2' ? (
        <Option4OffersPage
          key={`${designVersion}-offers`}
          onNavigateHome={openHomePage}
          onNavigateRooms={openRoomsPage}
          onOpenMealPlans={openMealPlansPage}
          onOpenFaq={openFaqPage}
          onNavigateContact={openContactPage}
          useIhotelierBooking={true}
        />
      ) : activePage === 'accommodation' ? (
        <Option4AccommodationPage
          key={`${designVersion}-accommodation`}
          initialRoomId={accommodationRoomId}
          onNavigateHome={openHomePage}
          onOpenMealPlans={designVersion === 'option2' ? openMealPlansPage : undefined}
          onOpenFaq={designVersion === 'option2' ? openFaqPage : undefined}
          onNavigateContact={openContactPage}
          alwaysVisibleMenu={false}
          useIhotelierBooking={designVersion === 'option2'}
          simpleRoomsPage={designVersion === 'option2'}
        />
      ) : activePage === 'meal-plans' && designVersion === 'option2' ? (
        <Option4MealPlansPage
          key={`${designVersion}-meal-plans`}
          onNavigateHome={openHomePage}
          onNavigateAccommodation={openRoomsPage}
          onOpenOffers={openOffersPage}
          onOpenFaq={openFaqPage}
          onNavigateContact={openContactPage}
          isOption2={true}
        />
      ) : activePage === 'faq' && designVersion === 'option2' ? (
        <Option4FaqPage
          key={`${designVersion}-faq`}
          onNavigateHome={openHomePage}
          onNavigateAccommodation={openRoomsPage}
          onOpenOffers={openOffersPage}
          onOpenMealPlans={openMealPlansPage}
          onNavigateContact={openContactPage}
        />
      ) : activePage === 'campaign' && designVersion === 'option2' ? (
        <Option4CampaignPage
          key={`${designVersion}-campaign-${campaignSlug}`}
          campaignSlug={campaignSlug}
          onNavigateHome={openHomePage}
          onNavigateAccommodation={openRoomsPage}
          onOpenOffers={openOffersPage}
          onOpenMealPlans={openMealPlansPage}
          onOpenFaq={openFaqPage}
          onNavigateContact={openContactPage}
        />
      ) : activePage === 'contact' ? (
        <Option4ContactPage
          key={`${designVersion}-contact`}
          onNavigateHome={openHomePage}
          onNavigateAccommodation={designVersion === 'option2' ? openRoomsPage : openAccommodationPage}
          onOpenOffers={designVersion === 'option2' ? openOffersPage : undefined}
          onOpenMealPlans={designVersion === 'option2' ? openMealPlansPage : undefined}
          onOpenFaq={designVersion === 'option2' ? openFaqPage : undefined}
          alwaysVisibleMenu={false}
          isOption2={designVersion === 'option2'}
        />
      ) : (
        <Option4HomePage
          key={`${designVersion}-home`}
          onOpenAccommodation={designVersion === 'option2' ? openRoomsPage : openAccommodationPage}
          onOpenOffers={designVersion === 'option2' ? openOffersPage : undefined}
          onOpenMealPlans={designVersion === 'option2' ? openMealPlansPage : undefined}
          onOpenFaq={designVersion === 'option2' ? openFaqPage : undefined}
          onOpenContact={openContactPage}
          alwaysVisibleMenu={false}
          simplifiedHomepage={designVersion === 'option2'}
          pendingActionSelector={designVersion === 'option2' ? pendingHomeAction : null}
          onPendingActionHandled={() => setPendingHomeAction(null)}
        />
      )}

      {/* Design version switcher (hidden in preview/capture iframes) */}
      {!isEmbeddedStage && (
        <nav
          data-option-switcher="true"
          aria-label="Design version switcher"
          className="fixed bottom-4 right-4 z-[60] flex items-center gap-1 p-1 bg-[#0b1b3a]/92 backdrop-blur-md border border-white/20 shadow-lg rounded-md"
        >
          <button
            type="button"
            onClick={openCoverPage}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6ce6f2]"
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All Options</span>
          </button>
          <span aria-hidden="true" className="w-px h-4 bg-white/20 mx-0.5" />
          <button
            type="button"
            aria-pressed={designVersion === 'option1'}
            onClick={() => switchDesignVersion('option1')}
            className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6ce6f2] ${
              designVersion === 'option1'
                ? 'bg-white text-[#0b1b3a]'
                : 'text-white/85 hover:text-white hover:bg-white/10'
            }`}
          >
            Option 1
          </button>
          <button
            type="button"
            aria-pressed={designVersion === 'option2'}
            onClick={() => switchDesignVersion('option2')}
            className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6ce6f2] ${
              designVersion === 'option2'
                ? 'bg-white text-[#0b1b3a]'
                : 'text-white/85 hover:text-white hover:bg-white/10'
            }`}
          >
            Option 2
          </button>
        </nav>
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
