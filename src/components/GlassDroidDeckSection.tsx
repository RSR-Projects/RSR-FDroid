import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Sparkles,
  Layers,
  Sliders,
  ShieldCheck,
  Search,
  Download,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ArrowRight
} from 'lucide-react';

interface DeckCardItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  ctaDownload?: boolean;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  isExternalSecondary?: boolean;
  icon: React.ReactNode;
  gradient: string;
  borderGlow: string;
  image?: string;
}

interface GlassDroidDeckSectionProps {
  onNavigateToSection: (hash: string) => void;
  onNavigateToCastDrive?: () => void;
  onNavigateToKnockDock?: () => void;
}

export const GlassDroidDeckSection: React.FC<GlassDroidDeckSectionProps> = ({
  onNavigateToSection,
  onNavigateToCastDrive
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number>(0);
  const touchStartYRef = useRef<number>(0);

  const deckCards: DeckCardItem[] = [
    {
      id: 'glassdroid-core',
      tag: 'FLAGSHIP F-DROID CLIENT',
      title: 'GlassDroid Basic for Android',
      subtitle: 'F-Droid Basic Fork with Optical Liquid Glass UI',
      badge: 'v2.0.4 (versionCode 2000054)',
      description:
        'Combines F-Droid Basic repository verification, app discovery, and unattended SessionInstaller updates with real-time Kyant0 AndroidLiquidGlass surfaces, specular rim highlights, and corner lens refraction.',
      highlights: [
        'Bounded backdrop blur, chromatic dispersion, and adaptive glass tinting',
        'Forked from F-Droid Basic 2.0.3 with signed public release APK',
        'Android 7.0+ to Android 16+ (minSdk 24 / targetSdk 36) • GPL-3.0-or-later'
      ],
      ctaLabel: 'Download GlassDroid.apk',
      ctaHref: './fdroid/repo/GlassDroid.apk',
      ctaDownload: true,
      secondaryCtaLabel: 'Inspect Architecture',
      secondaryCtaHref: '#glassdroid',
      icon: <Sparkles className="w-6 h-6 text-cyan-400" />,
      gradient: 'linear-gradient(180deg, #102438 0%, #0a1422 100%)',
      borderGlow: 'rgba(6, 182, 212, 0.7)',
      image: './assets/glassdroid-screenshots/1.png'
    },
    {
      id: 'glassdroid-dock',
      tag: 'FLUID NAVIGATION CAPSULE',
      title: 'Hold-and-Swipe Jelly Dock',
      subtitle: 'Dual-Backdrop Capsule & Elastic Spring Physics',
      badge: 'Kyant0 Capsule 2.1.3',
      description:
        'Navigate Discover, Search, and My Apps with a floating translucent bottom dock featuring a draggable jelly droplet lens over crisp labels, hold-to-open Search shortcut, and adaptive NavigationRail on tablets.',
      highlights: [
        'Velocity-reactive elastic squish (liquidSquish) & radial touch ripples',
        'Staggered card entrances, icon pop animations, and scroll parallax depth',
        'Refractive app-opening portal transitions across screens'
      ],
      ctaLabel: 'Explore Liquid Glass',
      ctaHref: '#glassdroid',
      secondaryCtaLabel: 'View Screenshots',
      secondaryCtaHref: '#screenshots',
      icon: <Layers className="w-6 h-6 text-indigo-400" />,
      gradient: 'linear-gradient(180deg, #131e36 0%, #0c1324 100%)',
      borderGlow: 'rgba(99, 102, 241, 0.7)',
      image: './assets/glassdroid-screenshots/2.png'
    },
    {
      id: 'glassdroid-customizer',
      tag: 'REAL-TIME VISUAL TUNING',
      title: 'Glass & Motion Customizer',
      subtitle: '5 Glass Presets, Tint Swatches & Motion Profiles',
      badge: 'Live Preview Pill • Per-Tab Reset',
      description:
        'Tune visual rendering and animation physics live in Settings → Liquid Glass with a draggable refraction preview pill. Switch between Adaptive, Clear, Frosted, Deep, and Custom presets or enable Reduced Visual Effects.',
      highlights: [
        '7 tint swatches: Adaptive, Ocean, Violet, Emerald, Amber, Rose, Neutral',
        'Motion profiles: Normal, Performance, Bouncy, and Custom tuning sliders',
        'Adjust press depth, release jiggle, drag stretch, and long-press bloom'
      ],
      ctaLabel: 'Explore Customizer',
      ctaHref: '#glassdroid',
      secondaryCtaLabel: 'Source Code',
      secondaryCtaHref: 'https://github.com/RSR-Projects/GlassDroid',
      isExternalSecondary: true,
      icon: <Sliders className="w-6 h-6 text-purple-400" />,
      gradient: 'linear-gradient(180deg, #241438 0%, #110a1c 100%)',
      borderGlow: 'rgba(168, 85, 247, 0.7)',
      image: './assets/glassdroid-screenshots/6.png'
    },
    {
      id: 'glassdroid-store-core',
      tag: 'TRUSTED APP DISCOVERY',
      title: 'F-Droid Store Core & Search',
      subtitle: 'Verified Repositories, Mirrors, Proxies & QR Sync',
      badge: '104 Locales • SessionInstaller',
      description:
        'Retains upstream F-Droid Basic security and repository controls: verify repository fingerprints, add custom repos via URL or QR scan, pick mirrors, set HTTP/SOCKS proxies, and manage updates effortlessly.',
      highlights: [
        'Categorised Discover feed, global app search, and persistent search history',
        'DNS cache toggle, screenshot protection, and alternate calculator icon',
        'Excludes Nearby Share and panic-button features consistent with F-Droid Basic'
      ],
      ctaLabel: 'View Interface Gallery',
      ctaHref: '#screenshots',
      secondaryCtaLabel: 'Release Notes (v2.0.4)',
      secondaryCtaHref: '#changelog',
      icon: <Search className="w-6 h-6 text-emerald-400" />,
      gradient: 'linear-gradient(180deg, #0d2824 0%, #091718 100%)',
      borderGlow: 'rgba(16, 185, 129, 0.7)',
      image: './assets/glassdroid-screenshots/3.png'
    },
    {
      id: 'glassdroid-fdroid',
      tag: 'AUTOMATED DISTRIBUTION',
      title: 'RSR-FDroid Repository',
      subtitle: 'Direct Download or Automated F-Droid Updates',
      badge: 'SHA-256 Verified • Signed APK',
      description:
        'Install GlassDroid Basic directly from the official signed release APK or add the RSR-Projects F-Droid repository alongside CastDrive and KnockDock for verified updates.',
      highlights: [
        'Signed APK: com.rsrprojects.glassdroid • v2.0.4 (build 2000054)',
        'Direct GitHub Releases & RSR-Projects F-Droid distribution',
        'GNU GPL v3.0+ application with Apache-2.0 reusable libraries'
      ],
      ctaLabel: 'Add F-Droid Repository',
      ctaHref: '#fdroid-repo',
      secondaryCtaLabel: 'Switch to CastDrive',
      secondaryCtaHref: './index.html',
      icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
      gradient: 'linear-gradient(180deg, #0f2722 0%, #091717 100%)',
      borderGlow: 'rgba(16, 185, 129, 0.7)',
      image: './assets/glassdroid-screenshots/9.png'
    }
  ];

  const totalCards = deckCards.length;

  const nextCard = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalCards);
  }, [totalCards]);

  const prevCard = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalCards) % totalCards);
  }, [totalCards]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inView) return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        nextCard();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        prevCard();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextCard, prevCard]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diffX = e.changedTouches[0].clientX - touchStartXRef.current;
    const diffY = e.changedTouches[0].clientY - touchStartYRef.current;
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 40) {
      if (diffX < 0) {
        nextCard();
      } else {
        prevCard();
      }
    }
  };

  return (
    <section
      id="ecosystem-deck"
      className="deck-section-wrap"
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="container">
        {/* Section Header */}
        <div className="deck-header text-center" data-reveal>
          <div className="deck-eyebrow">
            <Layers className="w-4 h-4 text-violet-400" />
            <span>Interactive GlassDroid Stack</span>
          </div>
          <h2 className="deck-title">
            Explore <span className="text-gradient-purple">GlassDroid</span> Architecture
          </h2>
          <p className="deck-subtitle">
            Optical Liquid Glass rendering paired with fluid spring physics, hold-and-swipe bottom navigation, and F-Droid Basic&apos;s verified repository engine.
          </p>
        </div>

        {/* Deck Control Bar */}
        <div className="deck-controls-bar" data-reveal data-reveal-delay="1">
          <div className="deck-progress-indicator">
            <span className="deck-counter-current">0{activeIndex + 1}</span>
            <span className="deck-counter-divider">/</span>
            <span className="deck-counter-total">0{totalCards}</span>
            <div className="deck-progress-track">
              <div
                className="deck-progress-fill"
                style={{ width: `${((activeIndex + 1) / totalCards) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="deck-tabs-pills">
            {deckCards.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                className={`deck-tab-pill ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Jump to ${card.title}`}
              >
                <span className="deck-tab-dot"></span>
                <span className="deck-tab-text">{card.title.replace('GlassDroid Basic for ', '').replace('RSR-', '')}</span>
              </button>
            ))}
          </div>

          <div className="deck-nav-buttons">
            <button
              type="button"
              className="deck-nav-btn"
              onClick={prevCard}
              title="Previous card"
              aria-label="Previous card in deck"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              className="deck-nav-btn"
              onClick={nextCard}
              title="Next card"
              aria-label="Next card in deck"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 3D Stacked Card Deck Container */}
        <div className="deck-stage-container" data-reveal data-reveal-delay="2">
          <div className="deck-stage">
            {deckCards.map((card, idx) => {
              const offset = (idx - activeIndex + totalCards) % totalCards;
              const isActive = offset === 0;

              const translateY = offset * 22;
              const translateZ = -offset * 50;
              const scale = 1 - offset * 0.045;
              const rotate = offset === 0 ? 0 : offset % 2 === 1 ? offset * 1.5 : -offset * 1.2;
              const opacity = offset > 3 ? 0 : 1 - offset * 0.16;
              const pointerEvents: 'auto' | 'none' = 'auto';
              const zIndex = 20 - offset;

              const transformStyle = {
                transform: `translate3d(0, ${translateY}px, ${translateZ}px) scale(${scale}) rotate(${rotate}deg)`,
                zIndex,
                opacity,
                pointerEvents,
                transition:
                  'transform 0.85s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease',
                background: card.gradient,
                borderColor: isActive ? card.borderGlow : 'rgba(255, 255, 255, 0.08)'
              };

              return (
                <div
                  key={card.id}
                  className={`deck-card ${isActive ? 'is-active' : 'is-stacked'}`}
                  style={transformStyle}
                  onClick={() => {
                    if (!isActive) {
                      setActiveIndex(idx);
                    }
                  }}
                  role="group"
                  aria-roledescription="card"
                  aria-label={card.title}
                >
                  <div className="deck-card-sheen" aria-hidden="true"></div>

                  <div className="deck-card-inner">
                    <div className="deck-card-top">
                      <div className="deck-card-tag-row">
                        <div className="deck-card-icon-wrap">{card.icon}</div>
                        <span className="deck-card-tag">{card.tag}</span>
                      </div>
                      <span className="deck-card-badge">{card.badge}</span>
                    </div>

                    <div className="deck-card-body">
                      <div className="deck-card-text-col">
                        <h3 className="deck-card-title">{card.title}</h3>
                        <div className="deck-card-subtitle">{card.subtitle}</div>
                        <p className="deck-card-description">{card.description}</p>

                        <ul className="deck-card-highlights">
                          {card.highlights.map((item, hIdx) => (
                            <li key={hIdx} className="deck-highlight-item">
                              <span className="deck-highlight-bullet"></span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {card.image && (
                        <div className="deck-card-visual-col">
                          <div className="deck-visual-frame">
                            <img
                              src={card.image}
                              alt={`${card.title} interface preview`}
                              className="deck-visual-img"
                              loading="lazy"
                            />
                            <div className="deck-visual-gloss"></div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="deck-card-footer">
                      <div className="deck-actions-group">
                        {card.ctaDownload ? (
                          <a href={card.ctaHref} className="btn btn-primary deck-cta-btn" download>
                            <Download className="w-4 h-4" />
                            <span>{card.ctaLabel}</span>
                          </a>
                        ) : card.ctaHref.startsWith('#') ? (
                          <button
                            type="button"
                            className="btn btn-primary deck-cta-btn"
                            onClick={() => onNavigateToSection(card.ctaHref)}
                          >
                            <span>{card.ctaLabel}</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        ) : (
                          <a href={card.ctaHref} className="btn btn-primary deck-cta-btn">
                            <span>{card.ctaLabel}</span>
                            <ArrowRight className="w-4 h-4" />
                          </a>
                        )}

                        {card.secondaryCtaLabel &&
                          (card.isExternalSecondary ? (
                            <a
                              href={card.secondaryCtaHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-secondary deck-secondary-btn"
                            >
                              <span>{card.secondaryCtaLabel}</span>
                              <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
                            </a>
                          ) : card.secondaryCtaHref?.includes('index.html') && onNavigateToCastDrive ? (
                            <button
                              type="button"
                              className="btn btn-secondary deck-secondary-btn"
                              onClick={onNavigateToCastDrive}
                            >
                              <span>{card.secondaryCtaLabel}</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-secondary deck-secondary-btn"
                              onClick={() => card.secondaryCtaHref && onNavigateToSection(card.secondaryCtaHref)}
                            >
                              <span>{card.secondaryCtaLabel}</span>
                            </button>
                          ))}
                      </div>

                      <div className="deck-card-counter-pill">
                        <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                        <span>Layer {idx + 1} of {totalCards}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="deck-mobile-hint">
          <span>&larr; Swipe left/right or tap back cards &rarr;</span>
        </div>
      </div>
    </section>
  );
};
