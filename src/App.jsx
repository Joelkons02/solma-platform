import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { translations } from '../translations';
import { GrainOverlay } from './components/SectionVisuals';
import About from './pages/About';
import Contact from './pages/Contact';
import Governance from './pages/Governance';
import Home from './pages/Home';
import Mission from './pages/Mission';
import Projects from './pages/Projects';
import { trackFormConversion } from './googleAds';

const pages = [
  { path: '/', label: 'nav_home', Component: Home },
  { path: '/about', label: 'nav_about', Component: About },
  { path: '/mission', label: 'nav_mission', Component: Mission },
  { path: '/projects', label: 'nav_projects', Component: Projects },
  { path: '/governance', label: 'nav_governance', Component: Governance },
  { path: '/contact', label: 'nav_contact', Component: Contact },
];
const detailPages = pages.slice(1);

const legacyFragments = new Map([
  ['#about', '/about'],
  ['#problem', '/projects#problem'],
  ['#project', '/projects#project'],
  ['#phases', '/projects#phases'],
  ['#governance', '/governance'],
  ['#documentation', '/projects#documentation'],
  ['#contact', '/contact'],
]);

const videoIds = {
  docEvidence: "4s9ZxVcjVD4",
  communityMobility: "zm7PlLTpquc"
};

// --- VIDEO MODAL COMPONENT ---
const VideoModal = ({ isOpen, onClose, videoId, title, closeText }) => {
  if (!isOpen) return null;
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-10 lg:p-16 backdrop-blur-md">
        <div className="absolute inset-0 cursor-pointer" onClick={onClose} />
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          className="relative w-full z-10 flex flex-col items-center justify-center max-w-xl md:max-w-3xl lg:max-w-5xl max-h-[80vh]"
        >
          <button 
            onClick={onClose}
            className="absolute -top-10 right-0 md:right-2 text-white/70 hover:text-white transition-colors flex items-center gap-2 text-xs uppercase tracking-widest p-2 z-20"
          >
            <span>{closeText}</span>
            <svg className="w-4 h-4 stroke-[2]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          <div className="w-full aspect-video bg-black overflow-hidden rounded-lg shadow-2xl border border-white/5 dynamic-video-container">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&checkmark=0`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

const LanguagePrompt = ({ isOpen, onSelect, t }) => {
  if (!isOpen) return null;
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-deepCharcoal/35 p-4 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.98 }}
          className="w-full max-w-md bg-white p-8 md:p-10 rounded-[18px] border border-concreteGray/80 shadow-2xl text-center"
        >
          <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-solmaBlue block mb-3">
            {t?.language_prompt_label || "Language / Langue"}
          </span>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-deepCharcoal mb-4">
            {t?.language_prompt_title || "Choose your preferred language"}
          </h2>
          <p className="text-textSecondary text-sm leading-[1.8] mb-8">
            {t?.language_prompt_text || "Choisissez votre langue preferee."}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => onSelect('en')}
              className="bg-deepCharcoal text-white text-[12px] font-bold uppercase tracking-widest py-4 rounded hover:bg-solmaBlue transition-all shadow-sm"
            >
              English
            </button>
            <button
              onClick={() => onSelect('fr')}
              className="bg-warmOffWhite text-deepCharcoal border border-concreteGray/80 text-[12px] font-bold uppercase tracking-widest py-4 rounded hover:border-solmaBlue hover:text-solmaBlue transition-all"
            >
              Français
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

const CampaignInterestModal = ({
  isOpen,
  onClose,
  t,
  formData,
  setFormData,
  formStatus,
  onSubmit
}) => {
  if (!isOpen) return null;
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start md:items-center justify-center bg-deepCharcoal/35 p-3 md:p-8 backdrop-blur-sm overflow-y-auto">
        <div className="absolute inset-0 cursor-pointer" onClick={onClose} />
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.98 }}
          className="relative z-10 w-full max-w-2xl bg-white p-6 md:p-10 rounded-[18px] border border-concreteGray/80 shadow-2xl my-3 md:my-0 max-h-[calc(100vh-1.5rem)] overflow-y-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-deepCharcoal/50 hover:text-deepCharcoal transition-colors p-2"
            aria-label={t?.modal_close || "Close"}
          >
            <svg className="w-5 h-5 stroke-[2]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>

          {formStatus === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-8 text-center space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-solmaBlue/10 flex items-center justify-center text-solmaBlue mb-2">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-deepCharcoal">{t?.campaign_success_title || "You're on the launch list"}</h3>
              <p className="text-sm text-textSecondary max-w-sm">{t?.campaign_success_msg || "Thank you. SOLMA will contact you when the funding campaign launches."}</p>
              <button onClick={onClose} className="mt-4 text-[11px] font-bold uppercase tracking-widest text-solmaBlue hover:text-deepCharcoal transition-colors">
                {t?.modal_close || "Close"}
              </button>
            </motion.div>
          ) : (
            <>
              <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-solmaBlue block mb-3">
                {t?.campaign_small_label || "Funding Campaign"}
              </span>
              <h2 className="text-[24px] md:text-[36px] font-bold tracking-tight text-deepCharcoal leading-tight mb-4 pr-8">
                {t?.campaign_title || "Funding campaign starts very soon"}
              </h2>
              <p className="text-textSecondary leading-[1.8] text-sm md:text-base font-normal mb-8">
                {t?.campaign_intro || "Leave your contact details and SOLMA will reach out when the Mewoulou infrastructure rehabilitation funding campaign is launched."}
              </p>
              <form onSubmit={onSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2.5">
                    <label className="text-[11px] font-bold tracking-widest uppercase text-deepCharcoal/80">{t?.form_name_label || "Full Name"}</label>
                    <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="p-4 border border-concreteGray/80 rounded bg-warmOffWhite/20 text-sm outline-none focus:border-solmaBlue transition-colors" placeholder={t?.form_name_placeholder || "Enter your full identity details..."} />
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <label className="text-[11px] font-bold tracking-widest uppercase text-deepCharcoal/80">{t?.form_email_label || "Email Address"}</label>
                    <input required type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="p-4 border border-concreteGray/80 rounded bg-warmOffWhite/20 text-sm outline-none focus:border-solmaBlue transition-colors" placeholder={t?.form_email_placeholder || "Enter your contact vector..."} />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2.5">
                    <label className="text-[11px] font-bold tracking-widest uppercase text-deepCharcoal/80">{t?.campaign_phone_label || "Phone / WhatsApp"}</label>
                    <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="p-4 border border-concreteGray/80 rounded bg-warmOffWhite/20 text-sm outline-none focus:border-solmaBlue transition-colors" placeholder={t?.campaign_phone_placeholder || "Optional contact number..."} />
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <label className="text-[11px] font-bold tracking-widest uppercase text-deepCharcoal/80">{t?.campaign_language_label || "Preferred Language"}</label>
                    <select value={formData.preferredLanguage} onChange={(e) => setFormData({...formData, preferredLanguage: e.target.value})} className="p-4 border border-concreteGray/80 rounded bg-warmOffWhite/20 text-sm outline-none focus:border-solmaBlue transition-colors">
                      <option value="English">English</option>
                      <option value="Francais">Français</option>
                    </select>
                  </div>
                </div>
                <button disabled={formStatus === 'submitting'} type="submit" className="w-full bg-deepCharcoal text-white text-[12px] font-bold uppercase tracking-widest py-4 rounded hover:bg-solmaBlue disabled:opacity-70 disabled:cursor-not-allowed transition-all shadow-sm">
                  {formStatus === 'submitting' ? (t?.campaign_submitting || 'Saving Contact...') : (t?.campaign_submit || 'Notify Me At Launch')}
                </button>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '').replace(/\.html$/, '') || '/';
  const page = path === '/index' ? pages[0] : pages.find((item) => item.path === path) || pages[0];
  const { Component: Page } = page;
  const isHome = page.path === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const lightHeader = !isHome || isScrolled;
  const [activeModalId, setActiveModalId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [campaignModalOpen, setCampaignModalOpen] = useState(false);
  const [showLanguagePrompt, setShowLanguagePrompt] = useState(false);
  
  // --- LANGUAGE STATE TRACKING ---
  const [language, setLanguage] = useState(() => {
    if (typeof window === 'undefined') return 'en';
    return localStorage.getItem('solma-language') === 'fr' ? 'fr' : 'en';
  });
  const t = translations[language] || translations['en'];

  const setLanguagePreference = (nextLanguage) => {
    setLanguage(nextLanguage);
    localStorage.setItem('solma-language', nextLanguage);
    setShowLanguagePrompt(false);
  };

  const toggleLanguage = () => setLanguagePreference(language === 'en' ? 'fr' : 'en');

  // --- FORM STATE MANAGEMENT ---
  const [campaignFormData, setCampaignFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferredLanguage: 'English'
  });
  const [campaignFormStatus, setCampaignFormStatus] = useState('idle');
  const campaignSubmissionPending = useRef(false);

  const handleCampaignSubmit = async (e) => {
    e.preventDefault();
    if (campaignSubmissionPending.current) return;
    campaignSubmissionPending.current = true;
    setCampaignFormStatus('submitting');

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "1b44b13c-2b74-4af8-bf8d-55c5e5f59c70",
          name: campaignFormData.name,
          email: campaignFormData.email,
          phone: campaignFormData.phone,
          preferred_language: campaignFormData.preferredLanguage,
          message: `Funding campaign launch interest\nName: ${campaignFormData.name}\nEmail: ${campaignFormData.email}\nPhone/WhatsApp: ${campaignFormData.phone || 'Not provided'}\nPreferred language: ${campaignFormData.preferredLanguage}`,
          subject: "New SOLMA Funding Campaign Interest"
        }),
      });

      if (response.ok && (await response.json())?.success === true) {
        trackFormConversion();
        setCampaignFormStatus('success');
        setCampaignFormData({ name: '', email: '', phone: '', preferredLanguage: language === 'fr' ? 'Francais' : 'English' });
      } else {
        setCampaignFormStatus('idle');
        alert(t.form_routing_error);
      }
    } catch (error) {
      setCampaignFormStatus('idle');
      alert(t.form_network_error);
    } finally {
      campaignSubmissionPending.current = false;
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const goToFragment = () => {
      const { hash, origin, search } = window.location;
      const redirectedPath = isHome && legacyFragments.get(hash);
      if (redirectedPath) {
        const destination = new URL(redirectedPath, origin);
        destination.search = search;
        window.location.replace(destination.href);
        return;
      }

      document.getElementById(hash.slice(1))?.scrollIntoView();
    };

    goToFragment();
    window.addEventListener('hashchange', goToFragment);
    return () => window.removeEventListener('hashchange', goToFragment);
  }, [isHome]);

  useEffect(() => {
    const syncLanguagePreference = () => {
      const savedLanguage = localStorage.getItem('solma-language');
      setLanguage(savedLanguage === 'fr' ? 'fr' : 'en');
      setShowLanguagePrompt(savedLanguage !== 'en' && savedLanguage !== 'fr');
    };

    syncLanguagePreference();
    window.addEventListener('pageshow', syncLanguagePreference);
    return () => window.removeEventListener('pageshow', syncLanguagePreference);
  }, []);

  useEffect(() => {
    const [title, description, imageAlt] = t.page_seo[page.path];
    document.documentElement.lang = language;
    document.title = title;

    const metadata = {
      'name="description"': description,
      'property="og:title"': title,
      'property="og:description"': description,
      'property="og:image:alt"': imageAlt,
      'property="og:locale"': language === 'fr' ? 'fr_FR' : 'en_US',
      'name="twitter:title"': title,
      'name="twitter:description"': description,
      'name="twitter:image:alt"': imageAlt,
    };
    for (const [attribute, content] of Object.entries(metadata)) {
      document.head.querySelector(`meta[${attribute}]`)?.setAttribute('content', content);
    }
  }, [language, page.path, t]);

  useEffect(() => {
    setCampaignFormData((current) => ({
      ...current,
      preferredLanguage: language === 'fr' ? 'Francais' : 'English'
    }));
  }, [language]);

  const openCampaignModal = () => {
    if (!campaignSubmissionPending.current) setCampaignFormStatus('idle');
    setCampaignModalOpen(true);
    setMobileMenuOpen(false);
  };

  const handleHomeLink = (event) => {
    if (isHome && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };


  return (
    <div className="min-h-screen bg-warmOffWhite text-deepCharcoal font-sans antialiased selection:bg-solmaBlue/20 overflow-x-hidden">
      
      {/* 1. STICKY HEADER WITH ANTI-FLICKER TRANSITION MASKS */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 h-[80px] md:h-[80px] will-change-transform transform-gpu ${
        lightHeader
          ? 'bg-warmOffWhite/95 backdrop-blur-md border-b border-concreteGray/40 shadow-[0_4px_30px_rgba(0,0,0,0.04)]' 
          : 'bg-black/10 backdrop-blur-sm border-b border-white/5 shadow-[0_4px_24px_rgba(0,0,0,0.15)]'
      }`}>
        {/* Anti-Glitch Canvas Mask */}
        {!lightHeader && (
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent pointer-events-none opacity-40 transform-gpu" />
        )}

        <div className="max-w-[1400px] h-full mx-auto px-6 flex items-center justify-between relative z-10">
          <a href="/" className="flex flex-col cursor-pointer" onClick={handleHomeLink}>
            <div className="flex items-center gap-3">
              <img src="/images/solma_logo.png" alt="SOLMA Foundation" className="h-8 md:h-10 object-contain transition-all duration-300" />
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className={`hidden xl:flex items-center gap-8 text-[13px] font-semibold uppercase tracking-widest transition-colors duration-300 ${lightHeader ? 'text-deepCharcoal/90' : 'text-white/90'}`}>
            {pages.map(({ path, label }) => (
              <a
                key={path}
                href={path}
                aria-current={page.path === path ? 'page' : undefined}
                onClick={path === '/' ? handleHomeLink : undefined}
                className={`hover:text-solmaBlue transition-colors duration-200 relative py-1 ${!isHome && page.path === path ? 'text-solmaBlue' : ''}`}
              >
                {t[label]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">

            <div className="hidden md:flex items-center">
              <button 
                onClick={openCampaignModal}
                className="bg-solmaBlue text-white text-[13px] font-semibold tracking-wider uppercase px-7 py-3 rounded-full hover:bg-solmaBlue/90 transition-all shadow-sm"
              >
                {t?.support_project || t?.support_initiative || "Support The Project"}
              </button>
            </div>

            <button 
              className="xl:hidden flex flex-col gap-1.5 p-2"
              aria-label={t.nav_menu}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className={`h-0.5 w-6 transition-transform duration-300 ${lightHeader ? 'bg-deepCharcoal' : 'bg-white'} ${mobileMenuOpen ? 'rotate-45 translate-y-2 !bg-deepCharcoal' : ''}`} />
              <span className={`h-0.5 w-6 transition-opacity duration-300 ${lightHeader ? 'bg-deepCharcoal' : 'bg-white'} ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-6 transition-transform duration-300 ${lightHeader ? 'bg-deepCharcoal' : 'bg-white'} ${mobileMenuOpen ? '-rotate-45 -translate-y-2 !bg-deepCharcoal' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-[80px] left-0 right-0 bg-warmOffWhite border-b border-concreteGray shadow-xl px-6 py-8 flex flex-col gap-6 xl:hidden"
            >
              {pages.map(({ path, label }) => (
                <a
                  key={path}
                  href={path}
                  aria-current={page.path === path ? 'page' : undefined}
                  onClick={path === '/' ? handleHomeLink : undefined}
                  className={`text-left font-medium uppercase tracking-widest text-sm border-b border-concreteGray/40 pb-2 ${!isHome && page.path === path ? 'text-solmaBlue' : 'text-deepCharcoal/90'}`}
                >
                  {t[label]}
                </a>
              ))}
              {/* Mobile Language Switcher button Row */}
              <button 
                onClick={() => { toggleLanguage(); setMobileMenuOpen(false); }}
                className="text-left font-bold uppercase tracking-widest text-sm text-solmaBlue border-b border-concreteGray/40 pb-2"
              >
                {t?.mobile_lang_toggle || "Français"}
              </button>
              <button 
                onClick={openCampaignModal}
                className="bg-solmaBlue text-white text-center text-sm font-semibold tracking-wider uppercase py-4 px-8 rounded-full w-full md:hidden sm:w-max sm:self-center"
              >
                {t?.support_project || t?.support_initiative || "Support The Project"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className={isHome ? undefined : 'pt-20'}>
        <Page
          t={t}
          language={language}
          detailPages={detailPages}
          openCampaignModal={openCampaignModal}
          setActiveModalId={setActiveModalId}
          videoIds={videoIds}
        />
      </main>

      {/* 16. FOOTER */}
      <footer className="bg-deepCharcoal text-white py-20 relative overflow-hidden">
        <GrainOverlay />
        <div className="max-w-[1400px] mx-auto px-6 relative z-10 flex flex-col items-center text-center">
          
          {/* Centered Navigation Links */}
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-6 text-[12px] uppercase tracking-widest font-bold text-white mb-12">
            {detailPages.map(({ path, label }) => (
              <a key={path} href={path} aria-current={page.path === path ? 'page' : undefined} className="hover:text-concreteGray/60 transition-colors">{t[label]}</a>
            ))}
            <button onClick={openCampaignModal} className="hover:text-concreteGray/60 transition-colors">{t?.nav_donate || "Donate"}</button>
          </div>

          {/* Scaled Social Logos */}
          <div className="flex items-center justify-center gap-8 mb-16">
            <a href="https://youtube.com/@solmafoundation?si=MXDNV8xvs9T9GwkK" target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-opacity">
              <img src="/images/yt_icon_white_digital.png" alt="YouTube" className="h-6 md:h-7 object-contain" />
            </a>
            <a href="https://www.facebook.com/share/1CDcUKbV9e/" target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-opacity">
              <img src="/images/Facebook_Logo_Secondary.png" alt="Facebook" className="h-6 md:h-7 object-contain" />
            </a>
            <a href="https://www.instagram.com/solmafoundation_?stkn=MTY1cngxMDVyeWJhNw==" target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-opacity">
              <img src="/images/Instagram_Glyph_White.png" alt="Instagram" className="h-6 md:h-7 object-contain" />
            </a>
          </div>

          <div className="h-[1px] bg-white/10 w-full max-w-4xl mb-16" />

          {/* Bottom Center Logo & Copyright */}
          <a href="/" onClick={handleHomeLink} className="cursor-pointer hover:opacity-70 transition-opacity mb-8">
            <img src="/images/solma_logo_darkmode.png" alt="SOLMA Foundation" className="h-10 md:h-12 object-contain" />
          </a>

          <div className="space-y-2 max-w-lg">
            <p className="text-sm text-white leading-[1.8] font-light mb-4">
              {t?.footer_tagline || "Community-centered infrastructure rehabilitation and environmental mobility resilience initiative."}
            </p>
            <p className="text-xs text-white/90 font-semibold tracking-wider">
              {t.registered_legal_name}
            </p>
            <p className="text-xs text-white/90 font-semibold tracking-wider">
              {t?.footer_official_website || "Official website: solmafoundation.org"}
            </p>
            <address className="text-xs text-white/90 font-semibold tracking-wider not-italic">
              {t.registered_address.map((line) => <span key={line} className="block">{line}</span>)}
            </address>
            <p className="text-[11px] text-white/90 italic tracking-wider">
              {t.footer_mewoulou_tagline}
            </p>
            <p className="text-[10px] text-white uppercase tracking-widest font-semibold mt-12 pt-4">
              {t?.footer_copyright || "© 2026 SOLMA Foundation. All rights reserved."}
            </p>
          </div>
        </div>
      </footer>

      {/* GLOBAL MOUNTED VIDEO PORTAL LAYER */}
      <VideoModal 
        isOpen={activeModalId !== null} 
        onClose={() => setActiveModalId(null)} 
        videoId={activeModalId} 
        title={t.video_player_title}
        closeText={t.modal_close}
      />

      <CampaignInterestModal
        isOpen={campaignModalOpen}
        onClose={() => setCampaignModalOpen(false)}
        t={t}
        formData={campaignFormData}
        setFormData={setCampaignFormData}
        formStatus={campaignFormStatus}
        onSubmit={handleCampaignSubmit}
      />

      <LanguagePrompt
        isOpen={showLanguagePrompt}
        onSelect={setLanguagePreference}
        t={t}
      />

      {/* FLOATING LANGUAGE TOGGLE SWITCH */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        onClick={toggleLanguage}
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40 bg-deepCharcoal/95 backdrop-blur-md text-white border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.2)] rounded-full px-5 py-3 flex items-center justify-center gap-2.5 text-[11px] font-bold uppercase tracking-widest hover:bg-solmaBlue hover:border-solmaBlue transition-all duration-300 group"
      >
        <svg className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
        </svg>
        <span>{language === 'en' ? 'FRANÇAIS' : 'ENGLISH'}</span>
      </motion.button>

    </div>
  );
}
