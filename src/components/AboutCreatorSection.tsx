import React, { useState, useEffect } from 'react';
import {
  Cpu,
  ExternalLink,
  Star,
  Globe,
  Compass,
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Layers,
  Terminal,
  ZoomIn,
  X
} from 'lucide-react';
import {
  CREATOR_HERO_VISUAL,
  CYBERDECK_ISOLATED_VISUAL,
  interestCards,
  featuredProjects,
  labCaptures,
  journeyMilestones,
  techTools,
  philosophyPrinciples,
  InterestCardData
} from '../data/creatorPortfolio';
import { CreatorTechIcon } from './CreatorTechIcons';

interface AboutCreatorSectionProps {
  variant?: 'full' | 'compact';
  onNavigateToAbout?: () => void;
  onNavigateToCreator?: () => void;
  onNavigateToCastDrive?: () => void;
  onNavigateToKnockDock?: () => void;
  onNavigateToGlassDroid?: () => void;
}

interface LightboxMedia {
  src: string;
  alt: string;
  caption: string;
}

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  loading?: 'lazy' | 'eager';
  imagePosition?: 'center' | 'top';
}

const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackTitle,
  loading = 'lazy',
  imagePosition = 'center'
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="creator-img-fallback" role="img" aria-label={alt}>
        <Cpu size={24} style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
        <span>{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      style={imagePosition === 'top' ? { objectPosition: 'top center' } : undefined}
      onError={() => setHasError(true)}
    />
  );
};

export const AboutCreatorSection: React.FC<AboutCreatorSectionProps> = ({
  variant = 'full',
  onNavigateToAbout,
  onNavigateToCreator,
  onNavigateToCastDrive,
  onNavigateToKnockDock,
  onNavigateToGlassDroid
}) => {
  const isCompact = variant === 'compact';
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [projectFilter, setProjectFilter] = useState<'all' | 'released' | 'experimental'>('all');
  const [lightboxMedia, setLightboxMedia] = useState<LightboxMedia | null>(null);

  useEffect(() => {
    if (!lightboxMedia) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxMedia(null);
      }
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [lightboxMedia]);

  const toggleCardDetails = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAction = (
    action?: InterestCardData['linkAction'] | 'castdrive' | 'knockdock' | 'glassdroid' | 'cyberdeck'
  ) => {
    if (!action) return;
    if (action === 'castdrive' && onNavigateToCastDrive) {
      onNavigateToCastDrive();
    } else if (action === 'knockdock' && onNavigateToKnockDock) {
      onNavigateToKnockDock();
    } else if (action === 'glassdroid' && onNavigateToGlassDroid) {
      onNavigateToGlassDroid();
    } else if (action === 'creator' && onNavigateToCreator) {
      onNavigateToCreator();
    } else if (action === 'cyberdeck') {
      const el = document.getElementById('cyberdeck-lab');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'github') {
      window.open('https://github.com/RSR-Projects/RSR-FDroid', '_blank', 'noopener,noreferrer');
    }
  };

  const filteredProjects = featuredProjects.filter((proj) => {
    if (projectFilter === 'released') return proj.status === 'Released' || proj.status === 'Completed';
    if (projectFilter === 'experimental') return proj.status === 'Experimental';
    return true;
  });

  return (
    <section
      id={isCompact ? 'about-creator' : 'about-creator-profile'}
      className="creator-section"
      style={{ paddingTop: isCompact ? '64px' : '24px', paddingBottom: '56px' }}
    >
      <div className="container">
        {/* Compact Variant: Clean visual summary card + Find Me Online */}
        {isCompact && (
          <>
            <div className="section-header" data-reveal>
              <span className="section-pretitle">Independent Developer &amp; Maker</span>
              <h2 className="section-title">About the Creator</h2>
              <p className="section-desc">
                An independent developer building practical open-source Android apps under <strong>RSR-Projects</strong>, exploring Linux systems, and prototyping ESP32-S3 cyberdeck hardware.
              </p>
            </div>

            <div className="creator-compact-card" data-reveal>
              <div className="creator-compact-body">
                <div className="creator-interest-strip" style={{ marginBottom: '12px' }}>
                  <span>Android Development</span>
                  <span className="creator-interest-sep" aria-hidden="true">&middot;</span>
                  <span>Open Source</span>
                  <span className="creator-interest-sep" aria-hidden="true">&middot;</span>
                  <span>Linux</span>
                  <span className="creator-interest-sep" aria-hidden="true">&middot;</span>
                  <span>Electronics</span>
                  <span className="creator-interest-sep" aria-hidden="true">&middot;</span>
                  <span>Creative Technology</span>
                </div>

                <h3>RSR-Projects</h3>
                <p>
                  Focused on learning through building—shipping CastDrive, KnockDock, and GlassDroid Basic via an independent F-Droid repository while keeping original music strictly separate under <strong>RSR Spectrum</strong>.
                </p>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {(onNavigateToAbout || onNavigateToCreator) && (
                    <a
                      href="./about.html"
                      className="btn btn-primary btn-sm"
                      onClick={(e) => {
                        e.preventDefault();
                        if (onNavigateToAbout) {
                          onNavigateToAbout();
                        } else if (onNavigateToCreator) {
                          onNavigateToCreator();
                        }
                      }}
                    >
                      <span>Open Creator Portfolio</span>
                      <ArrowRight size={15} />
                    </a>
                  )}
                  <a
                    href="https://github.com/RSR-Projects/RSR-FDroid"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <Star size={15} style={{ color: '#fbbf24' }} />
                    <span>Star RSR-FDroid</span>
                  </a>
                  <a
                    href="https://www.reddit.com/user/RSR_Creator/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm"
                  >
                    <span>Reddit u/RSR_Creator</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              <div className="creator-compact-visual">
                <ResilientImage
                  src={CREATOR_HERO_VISUAL}
                  alt="Android device paired with ESP32-S3 board, display module, and rotary encoder on a dark workbench"
                  fallbackTitle="Android & Embedded Hardware Workbench"
                />
              </div>
            </div>
          </>
        )}

        {/* Full Variant: Visual Portfolio Sections */}
        {!isCompact && (
          <>
            {/* 1. Core Domains & Interests (6 Visual Cards with On-Demand Details) */}
            <div className="creator-subsection-head" data-reveal>
              <span className="section-pretitle">Core Domains</span>
              <h3>Focus Areas &amp; Craft</h3>
              <p>
                Six active areas across Android engineering, F-Droid distribution, embedded electronics, Linux systems, 3D visual craft, and separate music production.
              </p>
            </div>

            <div className="creator-focus-grid">
              {interestCards.map((card, idx) => {
                const isExpanded = Boolean(expandedCards[card.id]);
                return (
                  <article
                    key={card.id}
                    className="creator-focus-card"
                    data-reveal
                    data-reveal-delay={((idx % 3) + 1).toString()}
                  >
                    <div className="creator-focus-media">
                      <ResilientImage
                        src={card.image}
                        alt={card.imageAlt}
                        fallbackTitle={card.title}
                      />
                      <div className="creator-focus-scrim" aria-hidden="true" />
                    </div>

                    <div className="creator-focus-body">
                      <span className="creator-meta-line">{card.category}</span>
                      <h4>{card.title}</h4>
                      <p className="creator-focus-summary">{card.summary}</p>

                      {isExpanded && (
                        <ul className="creator-focus-details">
                          {card.details.map((detail, dIdx) => (
                            <li key={dIdx}>{detail}</li>
                          ))}
                        </ul>
                      )}

                      <div className="creator-focus-actions">
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          aria-expanded={isExpanded}
                          onClick={() => toggleCardDetails(card.id)}
                        >
                          <span>{isExpanded ? 'Hide details' : 'View details'}</span>
                          {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                        </button>

                        {card.linkLabel && card.linkAction && (
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleAction(card.linkAction)}
                          >
                            <span>{card.linkLabel}</span>
                            <ArrowRight size={14} />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* 2. Featured Projects Bento Grid with Interactive Filter */}
            <div id="featured-projects" className="creator-section-bar" data-reveal>
              <div className="creator-subsection-head" style={{ marginBottom: 0 }}>
                <span className="section-pretitle">Selected Works</span>
                <h3>Featured Projects &amp; Prototypes</h3>
                <p>
                  Filter between signed public releases and ongoing experimental software or hardware builds.
                </p>
              </div>

              <div className="creator-filter-group" role="tablist" aria-label="Filter projects by status">
                <button
                  type="button"
                  role="tab"
                  aria-selected={projectFilter === 'all'}
                  className={`creator-filter-btn ${projectFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setProjectFilter('all')}
                >
                  All Works
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={projectFilter === 'released'}
                  className={`creator-filter-btn ${projectFilter === 'released' ? 'active' : ''}`}
                  onClick={() => setProjectFilter('released')}
                >
                  Released Apps
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={projectFilter === 'experimental'}
                  className={`creator-filter-btn ${projectFilter === 'experimental' ? 'active' : ''}`}
                  onClick={() => setProjectFilter('experimental')}
                >
                  Experiments
                </button>
              </div>
            </div>

            <div className="creator-bento-grid">
              {filteredProjects.map((proj, idx) => (
                <article
                  key={proj.id}
                  className={`creator-bento-card ${proj.isWide && projectFilter === 'all' ? 'is-wide' : ''}`}
                  data-reveal
                  data-reveal-delay={((idx % 3) + 1).toString()}
                >
                  <div className="creator-bento-media">
                    <ResilientImage
                      src={proj.image}
                      alt={proj.imageAlt}
                      fallbackTitle={proj.name}
                      imagePosition={proj.imagePosition}
                    />
                  </div>

                  <div className="creator-bento-body">
                    <div className="creator-bento-head">
                      {proj.icon ? (
                        <img
                          src={proj.icon}
                          alt={`${proj.name} icon`}
                          className="creator-bento-app-icon"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="creator-tool-icon" aria-hidden="true">
                          {proj.id === 'proj-cyberdeck' ? (
                            <Cpu size={18} style={{ color: '#a855f7' }} />
                          ) : (
                            <Terminal size={18} style={{ color: '#06b6d4' }} />
                          )}
                        </div>
                      )}

                      <div className="creator-bento-title-col">
                        <h4>{proj.name}</h4>
                        <span
                          className={`creator-bento-status ${
                            proj.status === 'Experimental' ? 'is-experimental' : 'is-released'
                          }`}
                        >
                          {proj.statusLabel}
                        </span>
                      </div>
                    </div>

                    <p className="creator-bento-desc">{proj.shortDesc}</p>
                    <div className="creator-bento-tech">{proj.techLine}</div>

                    {(proj.pageAction || proj.githubUrl) && (
                      <div className="creator-bento-footer">
                        {proj.pageAction && (
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleAction(proj.pageAction)}
                          >
                            <span>
                              {proj.pageAction === 'cyberdeck' ? 'View Hardware Specs' : `Open ${proj.name}`}
                            </span>
                            <ArrowRight size={14} />
                          </button>
                        )}
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-ghost btn-sm"
                          >
                            <span>GitHub</span>
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* 3. Dedicated Experimental Cyberdeck Spotlight */}
            <div id="cyberdeck-lab" className="creator-cyberdeck-card" data-reveal>
              <div
                className="creator-cyberdeck-media"
                role="button"
                tabIndex={0}
                aria-label="Inspect experimental cyberdeck hardware image in fullscreen"
                onClick={() =>
                  setLightboxMedia({
                    src: CYBERDECK_ISOLATED_VISUAL,
                    alt: 'Experimental ESP32-S3 cyberdeck hardware prototype running custom terminal UI',
                    caption: 'Experimental Cyberdeck Prototype — ESP32-S3, ST7789 SPI display, KY-040 rotary encoder, and custom terminal interface.'
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxMedia({
                      src: CYBERDECK_ISOLATED_VISUAL,
                      alt: 'Experimental ESP32-S3 cyberdeck hardware prototype running custom terminal UI',
                      caption: 'Experimental Cyberdeck Prototype — ESP32-S3, ST7789 SPI display, KY-040 rotary encoder, and custom terminal interface.'
                    });
                  }
                }}
              >
                <ResilientImage
                  src={CYBERDECK_ISOLATED_VISUAL}
                  alt="Experimental ESP32-S3 cyberdeck hardware prototype"
                  fallbackTitle="Cyberdeck Hardware Prototype"
                />
                <div className="bts-zoom-badge" aria-hidden="true">
                  <ZoomIn size={16} />
                </div>
              </div>

              <div>
                <span className="section-pretitle" style={{ color: '#c084fc' }}>
                  Ongoing Hardware Experiment
                </span>
                <h3 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#fff', marginBottom: '10px' }}>
                  Cyberdeck &amp; Electronics Lab
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.62 }}>
                  An ongoing personal hardware and embedded UI prototype—not a finished commercial product—exploring portable computing, tactile hardware controls, and Linux-inspired terminal interaction.
                </p>

                <div className="creator-cyberdeck-specs">
                  <div className="creator-spec-box">
                    <span className="creator-spec-label">Microcontroller &amp; Board</span>
                    <span className="creator-spec-val">ESP32-S3 &middot; YD-ESP32-23</span>
                  </div>
                  <div className="creator-spec-box">
                    <span className="creator-spec-label">Display &amp; Input</span>
                    <span className="creator-spec-val">ST7789 SPI &middot; KY-040 Encoder</span>
                  </div>
                  <div className="creator-spec-box">
                    <span className="creator-spec-label">Interface</span>
                    <span className="creator-spec-val">Cyberdeck Terminal UI</span>
                  </div>
                  <div className="creator-spec-box">
                    <span className="creator-spec-label">Gaming Exploration</span>
                    <span className="creator-spec-val">Retro-Go &amp; ESP32 Handheld</span>
                  </div>
                </div>

                <span className="creator-workbench-note">
                  Status: Experimental engineering prototype &amp; iterative hardware testbed.
                </span>
              </div>
            </div>

            {/* 4. Real Lab Captures Gallery with Lightbox */}
            <div id="lab-captures" className="creator-subsection-head" data-reveal>
              <span className="section-pretitle">Behind the Workbench</span>
              <h3>Environment &amp; Build Captures</h3>
              <p>
                Real captures from Android setups, Termux Debian environments, Linux desktop workspaces, and 3D/architectural explorations. Click any tile to inspect full screen.
              </p>
            </div>

            <div className="creator-captures-grid">
              {labCaptures.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className="creator-capture-tile"
                  data-reveal
                  data-reveal-delay={((idx % 3) + 1).toString()}
                  onClick={() =>
                    setLightboxMedia({
                      src: item.image,
                      alt: item.alt,
                      caption: `${item.title} — ${item.caption}`
                    })
                  }
                >
                  <div className="creator-capture-img-box">
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      imagePosition={item.imagePosition}
                    />
                    <div className="bts-zoom-badge" aria-hidden="true">
                      <ZoomIn size={15} />
                    </div>
                  </div>
                  <div className="creator-capture-meta">
                    <h5>{item.title}</h5>
                    <p>{item.caption}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* 5. Journey Timeline & Tools / Platforms */}
            <div id="journey-stack" className="creator-subsection-head" data-reveal>
              <span className="section-pretitle">Milestones &amp; Stack</span>
              <h3>Development Journey &amp; Tools</h3>
              <p>
                Key milestones from establishing RSR-Projects to shipping signed Android apps and experimenting with embedded hardware.
              </p>
            </div>

            <div className="creator-journey-grid">
              {journeyMilestones.map((item, idx) => (
                <div
                  key={item.step}
                  className="creator-step-card"
                  data-reveal
                  data-reveal-delay={((idx % 4) + 1).toString()}
                >
                  <div className="creator-step-top">
                    <span className="creator-step-num">{item.step}</span>
                    <span className="creator-step-status">{item.status}</span>
                  </div>
                  <h5>{item.title}</h5>
                  <p>{item.summary}</p>
                </div>
              ))}
            </div>

            <div className="creator-tools-grid" data-reveal>
              {techTools.map((tool) => (
                <div key={tool.id} className="creator-tool-tile">
                  <div className="creator-tool-icon" aria-hidden="true">
                    <CreatorTechIcon id={tool.id} />
                  </div>
                  <div>
                    <div className="creator-tool-name">{tool.name}</div>
                    <div className="creator-tool-role">{tool.role}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* 6. Engineering Principles & Workbench Note */}
            <div className="creator-philosophy-grid">
              {philosophyPrinciples.map((item) => (
                <div key={item.num} className="creator-principle-card" data-reveal>
                  <span className="creator-principle-num">{item.num}</span>
                  <h5>{item.title}</h5>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="creator-quote-surface" data-reveal>
              <div>
                <blockquote>
                  &ldquo;Learning through building, experimenting with technology, exploring open-source software and continuously improving ideas through practical development.&rdquo;
                </blockquote>
                <div className="creator-workbench-note">
                  Workbench: Windows 11 &amp; Fedora KDE Plasma workstation &middot; Customized Android test devices &middot; ESP32-S3 hardware &middot; Casio MT-35 keyboard &amp; game controllers
                </div>
              </div>
              {onNavigateToCreator && (
                <a
                  href="./creator.html"
                  className="btn btn-secondary btn-sm"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToCreator();
                  }}
                >
                  <span>RSR Spectrum (Music)</span>
                  <ArrowRight size={14} />
                </a>
              )}
            </div>
          </>
        )}

        {/* Find Me Online + Star Repository Section (shown in both compact and full views) */}
        <div
          id="find-me-online"
          className="fdroid-card"
          data-reveal
          style={{ marginTop: isCompact ? '8px' : '12px' }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
              marginBottom: '20px'
            }}
          >
            <div>
              <span className="section-pretitle" style={{ marginBottom: '6px', display: 'inline-block' }}>
                Official Links
              </span>
              <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#fff', margin: 0 }}>
                Find Me Online
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '6px' }}>
                Connect with RSR-Projects on GitHub and Reddit, browse the official website, or star the repository to follow updates.
              </p>
            </div>

            <a
              href="https://github.com/RSR-Projects/RSR-FDroid"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Star size={16} style={{ color: '#04101e' }} />
              <span>Star on GitHub</span>
            </a>
          </div>

          <div className="platform-download-grid" style={{ marginTop: 0 }}>
            {/* 1. GitHub */}
            <div className="platform-card">
              <div className="platform-card-header">
                <div className="platform-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </div>
                <div className="platform-meta">
                  <h5>GitHub</h5>
                  <p>github.com/RSR-Projects</p>
                </div>
              </div>
              <div className="platform-details">
                Source repositories for CastDrive, KnockDock, GlassDroid Basic, and RSR-FDroid.
              </div>
              <div className="platform-actions">
                <a
                  href="https://github.com/RSR-Projects"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <span>Visit GitHub</span>
                  <ExternalLink size={14} />
                </a>
                <a
                  href="https://github.com/RSR-Projects/RSR-FDroid"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm"
                >
                  <Star size={14} style={{ color: '#fbbf24' }} />
                  <span>Star RSR-FDroid</span>
                </a>
              </div>
            </div>

            {/* 2. Reddit */}
            <div className="platform-card">
              <div className="platform-card-header">
                <div
                  className="platform-icon"
                  aria-hidden="true"
                  style={{
                    color: '#fb923c',
                    background: 'rgba(251, 146, 60, 0.12)',
                    borderColor: 'rgba(251, 146, 60, 0.3)'
                  }}
                >
                  <Compass size={20} />
                </div>
                <div className="platform-meta">
                  <h5>Reddit</h5>
                  <p>u/RSR_Creator</p>
                </div>
              </div>
              <div className="platform-details">
                Technical community discussions, app release updates, Android customization, and project feedback.
              </div>
              <div className="platform-actions">
                <a
                  href="https://www.reddit.com/user/RSR_Creator/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <span>Open u/RSR_Creator</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* 3. RSR Projects Website */}
            <div className="platform-card">
              <div className="platform-card-header">
                <div className="platform-icon" aria-hidden="true">
                  <Globe size={20} />
                </div>
                <div className="platform-meta">
                  <h5>RSR-Projects Website</h5>
                  <p>rsr-projects.github.io/RSR-FDroid</p>
                </div>
              </div>
              <div className="platform-details">
                Official GitHub Pages home featuring CastDrive, KnockDock, GlassDroid Basic, screenshots, and creator notes.
              </div>
              <div className="platform-actions">
                <a
                  href="https://rsr-projects.github.io/RSR-FDroid/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <span>Open Website</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* 4. RSR-FDroid Repository */}
            <div className="platform-card">
              <div className="platform-card-header">
                <div
                  className="platform-icon"
                  aria-hidden="true"
                  style={{
                    color: '#34d399',
                    background: 'rgba(16, 185, 129, 0.12)',
                    borderColor: 'rgba(16, 185, 129, 0.3)'
                  }}
                >
                  <Sparkles size={20} />
                </div>
                <div className="platform-meta">
                  <h5>RSR-FDroid Repository</h5>
                  <p>fdroid/repo &bull; Signed Index</p>
                </div>
              </div>
              <div className="platform-details">
                F-Droid-compatible repository distributing verified signed APKs for CastDrive, KnockDock, and GlassDroid Basic.
              </div>
              <div className="platform-actions">
                <a
                  href="https://rsr-projects.github.io/RSR-FDroid/fdroid/repo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <span>Repository URL</span>
                  <ExternalLink size={14} />
                </a>
                <a
                  href="https://github.com/RSR-Projects/RSR-FDroid"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm"
                >
                  <span>Repo Source</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal for Lab Captures & Cyberdeck */}
      {lightboxMedia && (
        <div
          className="bts-modal active"
          role="dialog"
          aria-modal="true"
          aria-label="Creator Lab Image Lightbox"
          onClick={() => setLightboxMedia(null)}
        >
          <div className="bts-modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="bts-modal-close"
              aria-label="Close lightbox"
              onClick={() => setLightboxMedia(null)}
            >
              <X size={24} />
            </button>
            <img
              className="bts-modal-img"
              src={lightboxMedia.src}
              alt={lightboxMedia.alt}
              referrerPolicy="no-referrer"
            />
            <p className="bts-modal-caption">{lightboxMedia.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
};
