import React, { useState } from 'react';

export type PageType = 'home' | 'knockdock' | 'glassdroid' | 'about' | 'creator' | 'standalone';

interface HeaderProps {
  currentPage: PageType;
  onNavigate: (page: PageType, hash?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobileNav = () => {
    setMobileOpen(prev => !prev);
  };

  const handleNavClick = (page: PageType, hash?: string) => {
    setMobileOpen(false);
    onNavigate(page, hash);
  };

  const getBrandTag = () => {
    if (currentPage === 'about') return 'Creator';
    if (currentPage === 'creator') return 'Music';
    if (currentPage === 'knockdock') return 'KnockDock';
    if (currentPage === 'glassdroid') return 'GlassDroid';
    return 'F-Droid';
  };

  const getRepoHref = () => {
    if (currentPage === 'knockdock') return 'https://github.com/RSR-Projects/KnockDock';
    if (currentPage === 'glassdroid') return 'https://github.com/RSR-Projects/GlassDroid';
    return 'https://github.com/RSR-Projects/RSR-FDroid';
  };

  return (
    <header className="site-header" role="banner">
      <div className="container header-inner">
        <div className="header-brand-wrap">
          <a
            href={currentPage === 'home' ? '#hero' : './index.html'}
            className="brand-logo"
            aria-label="RSR-Projects Home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', '#hero');
            }}
          >
            <div className="brand-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                <polyline points="2 17 12 22 22 17"></polyline>
                <polyline points="2 12 12 17 22 12"></polyline>
              </svg>
            </div>
            <span className="brand-name">RSR-Projects</span>
            <span className="brand-tag">{getBrandTag()}</span>
          </a>

          {/* Top Option to Select CastDrive (when not on home) */}
          {currentPage !== 'home' && (
            <a
              href="./index.html"
              className="header-creator-link"
              title="Open CastDrive — Multi-Screen Mirroring & Repository Webpage"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
              </svg>
              <span>CastDrive</span>
            </a>
          )}

          {/* Top Option to Select KnockDock (when not on KnockDock page) */}
          {currentPage !== 'knockdock' && (
            <a
              href="./knockdock.html"
              className="header-creator-link header-knockdock-link"
              title="Open KnockDock — Acoustic Desk Macro Controller Webpage"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('knockdock');
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
              </svg>
              <span>KnockDock</span>
            </a>
          )}

          {/* Top Option to Select GlassDroid (when not on GlassDroid page) */}
          {currentPage !== 'glassdroid' && (
            <a
              href="./glassdroid.html"
              className="header-creator-link header-glassdroid-link"
              title="Open GlassDroid Basic — Optical Liquid Glass F-Droid Client Webpage"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('glassdroid');
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="5" y="2" width="14" height="20" rx="3" ry="3"></rect>
                <path d="M9 8h6"></path>
                <path d="M9 12h6"></path>
                <circle cx="12" cy="17" r="1"></circle>
              </svg>
              <span>GlassDroid</span>
            </a>
          )}

          {/* Top Option to Select Dedicated Creator Page (separate from Music) */}
          {currentPage !== 'about' && (
            <a
              href="./about.html"
              className="header-creator-link header-about-link"
              title="About the Creator — RSR-Projects Developer, Cyberdeck & Systems"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('about');
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
              </svg>
              <span>Creator</span>
            </a>
          )}

          {/* Top Option to Select Separate Music Identity (RSR Spectrum) */}
          {currentPage !== 'creator' && (
            <a
              href="./creator.html"
              className="header-creator-link"
              title="RSR Spectrum — Original Music & Audio Visualizers"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('creator');
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18V5l12-2v13"></path>
                <circle cx="6" cy="18" r="3"></circle>
                <circle cx="18" cy="16" r="3"></circle>
              </svg>
              <span>Music</span>
            </a>
          )}
        </div>

        <button
          className="nav-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="primary-nav"
          onClick={toggleMobileNav}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>

        <nav
          id="primary-nav"
          className={`nav-menu ${mobileOpen ? 'open' : ''}`}
          role="navigation"
          aria-label="Primary Navigation"
        >
          {currentPage === 'home' && (
            <>
              <a href="#hero" className="nav-link" onClick={() => handleNavClick('home', '#hero')}>Overview</a>
              <a href="#castdrive" className="nav-link" onClick={() => handleNavClick('home', '#castdrive')}>CastDrive</a>
              <a href="#screenshots" className="nav-link" onClick={() => handleNavClick('home', '#screenshots')}>Screenshots</a>
              <a href="#fdroid-repo" className="nav-link" onClick={() => handleNavClick('home', '#fdroid-repo')}>F-Droid</a>
              <a href="#changelog" className="nav-link" onClick={() => handleNavClick('home', '#changelog')}>Changelog</a>
              <a href="#ecosystem" className="nav-link" onClick={() => handleNavClick('home', '#ecosystem')}>Ecosystem</a>
              <a
                href="./knockdock.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('knockdock');
                }}
              >
                KnockDock &rarr;
              </a>
              <a
                href="./glassdroid.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('glassdroid');
                }}
              >
                GlassDroid &rarr;
              </a>
              <a
                href="./about.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('about');
                }}
              >
                About Creator &rarr;
              </a>
              <a
                href="./creator.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('creator');
                }}
              >
                Music (RSR Spectrum) &rarr;
              </a>
            </>
          )}

          {currentPage === 'knockdock' && (
            <>
              <a href="#hero" className="nav-link" onClick={() => handleNavClick('knockdock', '#hero')}>Overview</a>
              <a href="#knockdock" className="nav-link" onClick={() => handleNavClick('knockdock', '#knockdock')}>KnockDock</a>
              <a href="#screenshots" className="nav-link" onClick={() => handleNavClick('knockdock', '#screenshots')}>Screenshots</a>
              <a href="#fdroid-repo" className="nav-link" onClick={() => handleNavClick('knockdock', '#fdroid-repo')}>F-Droid</a>
              <a href="#changelog" className="nav-link" onClick={() => handleNavClick('knockdock', '#changelog')}>Changelog</a>
              <a href="#ecosystem" className="nav-link" onClick={() => handleNavClick('knockdock', '#ecosystem')}>Ecosystem</a>
              <a
                href="./index.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('home');
                }}
              >
                CastDrive &rarr;
              </a>
              <a
                href="./glassdroid.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('glassdroid');
                }}
              >
                GlassDroid &rarr;
              </a>
              <a
                href="./about.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('about');
                }}
              >
                About Creator &rarr;
              </a>
              <a
                href="./creator.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('creator');
                }}
              >
                Music (RSR Spectrum) &rarr;
              </a>
            </>
          )}

          {currentPage === 'glassdroid' && (
            <>
              <a href="#hero" className="nav-link" onClick={() => handleNavClick('glassdroid', '#hero')}>Overview</a>
              <a href="#glassdroid" className="nav-link" onClick={() => handleNavClick('glassdroid', '#glassdroid')}>GlassDroid</a>
              <a href="#screenshots" className="nav-link" onClick={() => handleNavClick('glassdroid', '#screenshots')}>Screenshots</a>
              <a href="#fdroid-repo" className="nav-link" onClick={() => handleNavClick('glassdroid', '#fdroid-repo')}>F-Droid</a>
              <a href="#changelog" className="nav-link" onClick={() => handleNavClick('glassdroid', '#changelog')}>Changelog</a>
              <a href="#ecosystem" className="nav-link" onClick={() => handleNavClick('glassdroid', '#ecosystem')}>Ecosystem</a>
              <a
                href="./index.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('home');
                }}
              >
                CastDrive &rarr;
              </a>
              <a
                href="./knockdock.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('knockdock');
                }}
              >
                KnockDock &rarr;
              </a>
              <a
                href="./about.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('about');
                }}
              >
                About Creator &rarr;
              </a>
              <a
                href="./creator.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('creator');
                }}
              >
                Music (RSR Spectrum) &rarr;
              </a>
            </>
          )}

          {currentPage === 'about' && (
            <>
              <a href="#about-hero" className="nav-link" onClick={() => handleNavClick('about', '#about-hero')}>Overview</a>
              <a href="#about-creator-profile" className="nav-link" onClick={() => handleNavClick('about', '#about-creator-profile')}>Focus Areas</a>
              <a href="#featured-projects" className="nav-link" onClick={() => handleNavClick('about', '#featured-projects')}>Projects</a>
              <a href="#cyberdeck-lab" className="nav-link" onClick={() => handleNavClick('about', '#cyberdeck-lab')}>Cyberdeck</a>
              <a href="#find-me-online" className="nav-link" onClick={() => handleNavClick('about', '#find-me-online')}>Online</a>
              <a
                href="./index.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('home');
                }}
              >
                CastDrive &rarr;
              </a>
              <a
                href="./knockdock.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('knockdock');
                }}
              >
                KnockDock &rarr;
              </a>
              <a
                href="./glassdroid.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('glassdroid');
                }}
              >
                GlassDroid &rarr;
              </a>
              <a
                href="./creator.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('creator');
                }}
              >
                Music (RSR Spectrum) &rarr;
              </a>
            </>
          )}

          {currentPage === 'creator' && (
            <>
              <a href="#about" className="nav-link" onClick={() => handleNavClick('creator', '#about')}>RSR Spectrum</a>
              <a href="#youtube" className="nav-link" onClick={() => handleNavClick('creator', '#youtube')}>YouTube</a>
              <a href="#music-player" className="nav-link" onClick={() => handleNavClick('creator', '#music-player')}>Player</a>
              <a href="#bts-section" className="nav-link" onClick={() => handleNavClick('creator', '#bts-section')}>Visualizers</a>
              <a href="#tools" className="nav-link" onClick={() => handleNavClick('creator', '#tools')}>Tools</a>
              <a
                href="./index.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('home');
                }}
              >
                CastDrive &rarr;
              </a>
              <a
                href="./knockdock.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('knockdock');
                }}
              >
                KnockDock &rarr;
              </a>
              <a
                href="./glassdroid.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('glassdroid');
                }}
              >
                GlassDroid &rarr;
              </a>
              <a
                href="./about.html"
                className="nav-link nav-creator-pill nav-mobile-only"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('about');
                }}
              >
                About Creator &rarr;
              </a>
            </>
          )}

          {currentPage === 'standalone' && (
            <>
              <a href="./index.html" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>CastDrive</a>
              <a href="./knockdock.html" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('knockdock'); }}>KnockDock</a>
              <a href="./glassdroid.html" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('glassdroid'); }}>GlassDroid</a>
              <a href="./about.html" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('about'); }}>Creator</a>
              <a href="./creator.html" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('creator'); }}>Music</a>
              <a href="#fdroid-repo" className="nav-link" onClick={() => handleNavClick('standalone', '#fdroid-repo')}>Repository</a>
            </>
          )}
        </nav>

        <div className="header-actions">
          <a
            href={getRepoHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-sm"
            title="Star on GitHub"
            aria-label="Star repository on GitHub"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#fbbf24' }} aria-hidden="true">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span>Star</span>
          </a>

          {currentPage === 'creator' ? (
            <a href="https://www.youtube.com/@RSR_Spectrum?sub_confirmation=1" target="_blank" rel="noopener noreferrer" className="btn btn-youtube btn-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 22c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73z" />
              </svg>
              <span>Subscribe</span>
            </a>
          ) : currentPage === 'about' ? (
            <a
              href="https://github.com/RSR-Projects"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <span>GitHub</span>
            </a>
          ) : (
            <a
              href="#fdroid-repo"
              className="btn btn-primary btn-sm"
              onClick={() =>
                handleNavClick(
                  currentPage === 'standalone'
                    ? 'standalone'
                    : currentPage === 'knockdock'
                    ? 'knockdock'
                    : currentPage === 'glassdroid'
                    ? 'glassdroid'
                    : 'home',
                  '#fdroid-repo'
                )
              }
            >
              <span>Get Repo</span>
            </a>
          )}
        </div>
      </div>
    </header>
  );
};
