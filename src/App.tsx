import React, { useState, useEffect, useCallback } from 'react';
import { Header, PageType } from './components/Header';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { AmbientBackground } from './components/AmbientBackground';
import { ScrollHUD } from './components/ScrollHUD';
import { HomePage } from './pages/HomePage';
import { KnockDockPage } from './pages/KnockDockPage';
import { GlassDroidPage } from './pages/GlassDroidPage';
import { AboutCreatorPage } from './pages/AboutCreatorPage';
import { CreatorPage } from './pages/CreatorPage';
import { StandalonePage } from './pages/StandalonePage';

export const App: React.FC = () => {
  const getInitialPage = (): PageType => {
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    if (path.includes('standalone') || hash.includes('/standalone') || hash.includes('standalone')) {
      return 'standalone';
    }
    if (path.includes('glassdroid') || hash.includes('/glassdroid')) {
      return 'glassdroid';
    }
    if (path.includes('knockdock') || hash.includes('/knockdock')) {
      return 'knockdock';
    }
    if (path.includes('about') || hash.includes('/about')) {
      return 'about';
    }
    if (path.includes('creator') || hash.includes('/creator') || hash.includes('creator')) {
      return 'creator';
    }
    return 'home';
  };

  const [currentPage, setCurrentPage] = useState<PageType>(getInitialPage);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [a11yStatus, setA11yStatus] = useState<string>('');

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setA11yStatus(msg);
    setTimeout(() => {
      setToastMessage(prev => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  const handleCopyText = useCallback(async (text: string, successLabel: string = 'Copied to clipboard!') => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      showToast(successLabel);
    } catch (err) {
      console.error('Copy failed: ', err);
      showToast('Failed to copy. Please copy manually.');
    }
  }, [showToast]);

  const navigateTo = useCallback((page: PageType, hash?: string) => {
    setCurrentPage(page);

    // Update URL without breaking static GitHub Pages routing
    let targetUrl = './';
    if (page === 'knockdock') targetUrl = './knockdock.html';
    if (page === 'glassdroid') targetUrl = './glassdroid.html';
    if (page === 'about') targetUrl = './about.html';
    if (page === 'creator') targetUrl = './creator.html';
    if (page === 'standalone') targetUrl = './standalone.html';

    const finalUrl = hash ? `${targetUrl}${hash}` : targetUrl;
    window.history.pushState({ page }, '', finalUrl);

    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Listen for browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const page = getInitialPage();
      setCurrentPage(page);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync document title and meta description based on current page
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (currentPage === 'about') {
      document.title = 'About the Creator • RSR-Projects';
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'About the independent developer behind RSR-Projects: CastDrive, KnockDock, GlassDroid Basic, ESP32-S3 cyberdeck experiments, Linux setups, and Find Me Online.'
        );
      }
    } else if (currentPage === 'creator') {
      document.title = 'RSR Spectrum • Original Music & Audio Visualizers';
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Original human-composed electronic music releases, YouTube channel @RSR_Spectrum, Casio MT-35 MIDI experiments, and studio visualizers.'
        );
      }
    } else if (currentPage === 'glassdroid') {
      document.title = 'GlassDroid Basic • Liquid Glass F-Droid Client • RSR-Projects';
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'GlassDroid Basic v2.0.4: F-Droid Basic fork with optical Liquid Glass UI, specular rim refraction, fluid physics animations, Material 3 styling, and F-Droid repository core.'
        );
      }
    } else if (currentPage === 'knockdock') {
      document.title = 'KnockDock • Next-Gen Acoustic Desk Macro Controller • RSR-Projects';
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Turn your physical desk into an intelligent acoustic and structural vibration macro pad with KnockDock for Android. Features a 200 Hz 6-axis IMU DSP pipeline, 60 FPS live oscilloscope, 30 built-in actions, PC Wi-Fi bridge, and Kyant0 Liquid Glass UI.'
        );
      }
    } else if (currentPage === 'standalone') {
      document.title = 'RSR-Projects — Unified Multi-Screen & Creator Suite';
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Unified edition of RSR-Projects: CastDrive, KnockDock, GlassDroid Basic, About the Creator, and RSR Spectrum.'
        );
      }
    } else {
      document.title = 'RSR-Projects — CastDrive & Open Source Android Ecosystem';
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Official repository and custom landing page for RSR-Projects Android applications, featuring CastDrive, KnockDock, GlassDroid Basic, and automated F-Droid repository distribution.'
        );
      }
    }
  }, [currentPage]);

  const handleSectionJump = (hash: string) => {
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Dynamic Ambient Background with Cyber Parallax Depth */}
      <AmbientBackground />

      {/* Real-Time Laser Scroll Progress and HUD Navigator */}
      <ScrollHUD currentPage={currentPage} />

      {/* Accessible Skip to Content Link */}
      <a href="#main-content" className="skip-link">Skip to main content</a>

      {/* Screen Reader Announcements */}
      <div id="a11y-status" className="sr-only" aria-live="polite" aria-atomic="true">
        {a11yStatus}
      </div>

      <Header currentPage={currentPage} onNavigate={navigateTo} />

      {currentPage === 'home' && (
        <HomePage
          onCopyText={handleCopyText}
          onNavigateToAbout={() => navigateTo('about')}
          onNavigateToCreator={() => navigateTo('creator')}
          onNavigateToKnockDock={() => navigateTo('knockdock')}
          onNavigateToGlassDroid={() => navigateTo('glassdroid')}
          onNavigateToSection={handleSectionJump}
        />
      )}

      {currentPage === 'knockdock' && (
        <KnockDockPage
          onCopyText={handleCopyText}
          onNavigateToAbout={() => navigateTo('about')}
          onNavigateToCreator={() => navigateTo('creator')}
          onNavigateToCastDrive={() => navigateTo('home')}
          onNavigateToGlassDroid={() => navigateTo('glassdroid')}
          onNavigateToSection={handleSectionJump}
        />
      )}

      {currentPage === 'glassdroid' && (
        <GlassDroidPage
          onCopyText={handleCopyText}
          onNavigateToAbout={() => navigateTo('about')}
          onNavigateToCreator={() => navigateTo('creator')}
          onNavigateToCastDrive={() => navigateTo('home')}
          onNavigateToKnockDock={() => navigateTo('knockdock')}
          onNavigateToSection={handleSectionJump}
        />
      )}

      {currentPage === 'about' && (
        <AboutCreatorPage
          onNavigateToCastDrive={() => navigateTo('home')}
          onNavigateToKnockDock={() => navigateTo('knockdock')}
          onNavigateToGlassDroid={() => navigateTo('glassdroid')}
          onNavigateToMusic={() => navigateTo('creator')}
          onNavigateToSection={handleSectionJump}
        />
      )}

      {currentPage === 'creator' && (
        <CreatorPage
          onNavigateHome={() => navigateTo('home')}
          onNavigateToAbout={() => navigateTo('about')}
          onNavigateToSection={handleSectionJump}
        />
      )}

      {currentPage === 'standalone' && (
        <StandalonePage
          onCopyText={handleCopyText}
          onNavigateToSection={handleSectionJump}
        />
      )}

      <Footer currentPage={currentPage} onNavigate={navigateTo} />

      <Toast message={toastMessage} />
    </>
  );
};
