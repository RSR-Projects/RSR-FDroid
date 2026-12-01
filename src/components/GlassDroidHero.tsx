import React from 'react';
import {
  Sparkles,
  ArrowRight,
  Shield,
  Sliders,
  CheckCircle2,
  Download,
  Layers
} from 'lucide-react';

interface GlassDroidHeroProps {
  onNavigateToSection: (hash: string) => void;
}

export const GlassDroidHero: React.FC<GlassDroidHeroProps> = ({ onNavigateToSection }) => {
  return (
    <section id="hero" className="hero-cinematic">
      {/* Dynamic Ambient Background Illumination */}
      <div className="hero-atmospheric-bloom" aria-hidden="true">
        <div className="bloom-circle bloom-primary"></div>
        <div className="bloom-circle bloom-secondary"></div>
      </div>

      <div className="container hero-content-grid">
        {/* Left Column: Editorial Headline & Actions */}
        <div className="hero-intro-col">
          <div className="hero-pill-badge" data-reveal>
            <span className="hero-pill-dot"></span>
            <span className="hero-pill-text">GlassDroid Basic v2.0.4 &bull; Optical Liquid Glass Edition</span>
          </div>

          <h1 className="hero-headline" data-reveal data-reveal-delay="1">
            Next-Generation <br />
            <span className="text-gradient-hero">Glass Client.</span>
          </h1>

          <p className="hero-description" data-reveal data-reveal-delay="2">
            An independent fork of <strong>F-Droid Basic</strong> by RSR Projects pairing F-Droid&apos;s libre Android app catalogue and repository verification with an optical <strong>Kyant0 Liquid Glass</strong> interface, hold-and-swipe jelly bottom dock, and real-time Glass &amp; Motion Customizer.
          </p>

          <div className="hero-actions-row" data-reveal data-reveal-delay="3">
            <a
              href="#ecosystem-deck"
              className="btn btn-primary btn-hero-primary"
              onClick={(e) => {
                e.preventDefault();
                onNavigateToSection('#ecosystem-deck');
              }}
            >
              <span>Explore GlassDroid Stack</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="./fdroid/repo/GlassDroid.apk"
              download
              className="btn btn-secondary btn-hero-secondary"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              <span>Download APK (v2.0.4)</span>
            </a>

            <a
              href="#fdroid-repo"
              className="btn btn-secondary btn-hero-secondary"
              onClick={(e) => {
                e.preventDefault();
                onNavigateToSection('#fdroid-repo');
              }}
            >
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Add F-Droid Repo</span>
            </a>
          </div>

          {/* Quick Credibility Checklist */}
          <div className="hero-checklist" data-reveal data-reveal-delay="4">
            <div className="hero-check-item">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Kyant0 Optical Refraction</span>
            </div>
            <div className="hero-check-item">
              <CheckCircle2 className="w-4 h-4 text-indigo-400" />
              <span>SessionInstaller Updates</span>
            </div>
            <div className="hero-check-item">
              <CheckCircle2 className="w-4 h-4 text-violet-400" />
              <span>GPL-3.0-or-later &bull; 104 Locales</span>
            </div>
          </div>
        </div>

        {/* Right Column: Layered 3D Software Showcase Centerpiece */}
        <div className="hero-centerpiece-col" data-reveal data-reveal-delay="2">
          <div className="hero-3d-stage">
            {/* Background Customizer & Discover Showcase Console Frame */}
            <div className="hero-device-pc">
              <div className="pc-screen-header">
                <div className="pc-window-controls">
                  <span className="win-dot dot-red"></span>
                  <span className="win-dot dot-yellow"></span>
                  <span className="win-dot dot-green"></span>
                </div>
                <span className="pc-window-title">GlassDroid Basic &bull; Glass &amp; Motion Customizer</span>
              </div>
              <div
                className="pc-screen-canvas"
                style={{
                  background: 'linear-gradient(145deg, #070d19 0%, #0d1b2e 55%, #091322 100%)',
                  padding: '14px 16px 46px',
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                  alignItems: 'center'
                }}
              >
                <div
                  style={{
                    borderRadius: '10px',
                    overflow: 'hidden',
                    border: '1px solid rgba(6, 182, 212, 0.35)',
                    maxHeight: '195px',
                    background: '#050912'
                  }}
                >
                  <img
                    src="./assets/glassdroid-screenshots/6.png"
                    alt="GlassDroid Basic Glass Customizer Presets"
                    style={{ width: '100%', height: '195px', objectFit: 'cover', objectPosition: 'top center' }}
                    loading="eager"
                  />
                </div>
                <div
                  style={{
                    borderRadius: '10px',
                    overflow: 'hidden',
                    border: '1px solid rgba(139, 92, 246, 0.35)',
                    maxHeight: '195px',
                    background: '#050912'
                  }}
                >
                  <img
                    src="./assets/glassdroid-screenshots/7.png"
                    alt="GlassDroid Basic Motion Customizer Profiles"
                    style={{ width: '100%', height: '195px', objectFit: 'cover', objectPosition: 'top center' }}
                    loading="eager"
                  />
                </div>
                <div className="pc-screen-overlay">
                  <div className="pc-overlay-chip">
                    <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                    <span>5 Glass Presets &bull; Hold-and-Swipe Jelly Dock</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Foreground Android Mobile GlassDroid Discover Frame */}
            <div className="hero-device-phone">
              <div className="phone-notch"></div>
              <div className="phone-screen-canvas">
                <img
                  src="./assets/glassdroid-screenshots/1.png"
                  alt="GlassDroid Basic Android Discover Feed"
                  className="phone-screen-img"
                  loading="eager"
                />
                <div className="phone-live-indicator">
                  <span className="phone-live-dot"></span>
                  <span>v2.0.4 &bull; LIQUID GLASS</span>
                </div>
              </div>
            </div>

            {/* Floating Telemetry Glass Chip 1 (Top Left) */}
            <div className="hero-floating-chip chip-left">
              <div className="chip-icon-box bg-cyan-glow">
                <Sparkles className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="chip-text">
                <span className="chip-label">Optical Engine</span>
                <span className="chip-val">Backdrop Blur &amp; Refraction</span>
              </div>
            </div>

            {/* Floating Telemetry Glass Chip 2 (Bottom Right) */}
            <div className="hero-floating-chip chip-right">
              <div className="chip-icon-box bg-violet-glow">
                <Layers className="w-4 h-4 text-violet-400" />
              </div>
              <div className="chip-text">
                <span className="chip-label">Verified Client</span>
                <span className="chip-val">com.rsrprojects.glassdroid</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
