import React, { useState } from 'react';
import { AboutCreatorSection } from '../components/AboutCreatorSection';
import { CREATOR_HERO_VISUAL } from '../data/creatorPortfolio';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Star, Layers, Music, Cpu, Terminal } from 'lucide-react';

interface AboutCreatorPageProps {
  onNavigateToCastDrive: () => void;
  onNavigateToKnockDock: () => void;
  onNavigateToGlassDroid: () => void;
  onNavigateToMusic: () => void;
  onNavigateToSection: (hash: string) => void;
}

export const AboutCreatorPage: React.FC<AboutCreatorPageProps> = ({
  onNavigateToCastDrive,
  onNavigateToKnockDock,
  onNavigateToGlassDroid,
  onNavigateToMusic,
  onNavigateToSection
}) => {
  useScrollAnimation();
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <main id="main-content">
      {/* Visual Split Hero Introduction */}
      <section id="about-hero" className="hero" style={{ paddingBottom: '36px' }}>
        <div className="hero-glow" aria-hidden="true"></div>
        <div className="container">
          <div className="creator-hero-split">
            <div className="creator-hero-copy">
              <div className="hero-badge-wrap" data-reveal style={{ marginBottom: '18px' }}>
                <div className="hero-badge">
                  <span>Independent Developer &bull; RSR-Projects &bull; Open Source</span>
                </div>
              </div>

              <h1 className="hero-title" data-reveal data-reveal-delay="1">
                About the Creator.<br />
                <span className="hero-title-gradient">Built by Experimenting.</span>
              </h1>

              <p className="hero-lead" data-reveal data-reveal-delay="2">
                Independent developer and technology enthusiast behind <strong>RSR-Projects</strong>, focused on open-source Android apps, Linux &amp; Termux workflows, embedded ESP32-S3 hardware experiments, and creative computing—kept intentionally separate from the <strong>RSR Spectrum</strong> music identity.
              </p>

              <div className="hero-cta" data-reveal data-reveal-delay="3">
                <a
                  href="#featured-projects"
                  className="btn btn-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToSection('#featured-projects');
                  }}
                >
                  <Cpu size={16} />
                  <span>Explore Projects</span>
                </a>

                <a
                  href="#cyberdeck-lab"
                  className="btn btn-secondary"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToSection('#cyberdeck-lab');
                  }}
                >
                  <Terminal size={16} />
                  <span>Cyberdeck Lab</span>
                </a>

                <a
                  href="https://github.com/RSR-Projects/RSR-FDroid"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <Star size={16} style={{ color: '#fbbf24' }} />
                  <span>Star on GitHub</span>
                </a>

                <a
                  href="./creator.html"
                  className="btn btn-ghost"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToMusic();
                  }}
                >
                  <Music size={16} style={{ color: '#c084fc' }} />
                  <span>RSR Spectrum (Music) &rarr;</span>
                </a>
              </div>

              {/* Clean Typographic Interest Labels */}
              <div className="creator-interest-strip" data-reveal data-reveal-delay="3">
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

              {/* Quick Jump Buttons to Released Apps */}
              <div
                data-reveal
                data-reveal-delay="3"
                style={{
                  display: 'flex',
                  gap: '10px',
                  flexWrap: 'wrap',
                  marginTop: '18px'
                }}
              >
                <button type="button" className="btn btn-ghost btn-sm" onClick={onNavigateToCastDrive}>
                  <Layers size={14} style={{ color: '#22d3ee' }} />
                  <span>CastDrive</span>
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={onNavigateToKnockDock}>
                  <Layers size={14} style={{ color: '#34d399' }} />
                  <span>KnockDock</span>
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={onNavigateToGlassDroid}>
                  <Layers size={14} style={{ color: '#38bdf8' }} />
                  <span>GlassDroid Basic</span>
                </button>
              </div>
            </div>

            <div className="creator-hero-visual-card" data-reveal data-reveal-delay="2">
              <div className="creator-hero-visual-media">
                {heroImgFailed ? (
                  <div className="creator-img-fallback" role="img" aria-label="Android and ESP32-S3 hardware workbench">
                    <Cpu size={28} style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
                    <span>Android &amp; Embedded Hardware Workbench</span>
                  </div>
                ) : (
                  <img
                    src={CREATOR_HERO_VISUAL}
                    alt="Android device alongside ESP32-S3 board, display screen, and rotary encoder on a dark engineering bench"
                    loading="eager"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                  />
                )}
              </div>
              <div className="creator-hero-visual-caption">
                <strong>RSR-Projects Workbench</strong>
                <span>Android Apps &middot; ESP32-S3 &middot; Linux</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AboutCreatorSection
        variant="full"
        onNavigateToCreator={onNavigateToMusic}
        onNavigateToCastDrive={onNavigateToCastDrive}
        onNavigateToKnockDock={onNavigateToKnockDock}
        onNavigateToGlassDroid={onNavigateToGlassDroid}
      />
    </main>
  );
};
