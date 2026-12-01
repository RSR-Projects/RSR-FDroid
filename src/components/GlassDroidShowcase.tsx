import React, { useState } from 'react';
import {
  Sparkles,
  Sliders,
  Layers,
  Shield,
  Download,
  ExternalLink,
  Search,
  Star
} from 'lucide-react';
import { PeelingDeck, PeelingCardItem } from './PeelingDeck';

export const GlassDroidShowcase: React.FC = () => {
  const [glassPreset, setGlassPreset] = useState<'adaptive' | 'clear' | 'frosted' | 'deep'>('adaptive');
  const [motionProfile, setMotionProfile] = useState<'normal' | 'performance' | 'bouncy'>('normal');

  const deckCards: PeelingCardItem[] = [
    // Card 1: Optical Liquid Glass Customizer Engine
    {
      id: 'glassdroid-liquid-optics',
      tag: 'OPTICAL LIQUID GLASS',
      badge: 'Kyant0 Backdrop 2.0.1',
      title: 'Real-Time Glass Optics & Preset Engine',
      subtitle: 'Inspect how GlassDroid renders translucent surfaces, backdrop blur, corner refraction, chromatic dispersion, and adaptive tinting.',
      icon: <Sparkles className="w-5 h-5 text-cyan-400" />,
      content: (
        <div className="topology-card-content">
          <div className="topology-header-pills">
            <button
              type="button"
              className={`topology-tab-btn ${glassPreset === 'adaptive' ? 'active' : ''}`}
              onClick={() => setGlassPreset('adaptive')}
            >
              Adaptive
            </button>
            <button
              type="button"
              className={`topology-tab-btn ${glassPreset === 'clear' ? 'active' : ''}`}
              onClick={() => setGlassPreset('clear')}
            >
              Clear
            </button>
            <button
              type="button"
              className={`topology-tab-btn ${glassPreset === 'frosted' ? 'active' : ''}`}
              onClick={() => setGlassPreset('frosted')}
            >
              Frosted
            </button>
            <button
              type="button"
              className={`topology-tab-btn ${glassPreset === 'deep' ? 'active' : ''}`}
              onClick={() => setGlassPreset('deep')}
            >
              Deep
            </button>
          </div>

          <div className="p-4 bg-slate-900/90 border border-slate-700/70 rounded-xl mt-4">
            <div className="space-y-1.5 text-xs text-slate-200">
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-slate-400">Active Glass Preset:</span>
                <span className="font-mono font-bold text-cyan-400 uppercase">{glassPreset} + Custom Mode</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-slate-400">Optical Stack:</span>
                <span className="font-mono">
                  {glassPreset === 'adaptive' && 'Balanced Blur • Corner Lens Refraction • Adaptive Tint'}
                  {glassPreset === 'clear' && 'Low Blur • High Transparency • Crisp Specular Rim'}
                  {glassPreset === 'frosted' && 'Dense Backdrop Blur • Soft Light Scattering'}
                  {glassPreset === 'deep' && 'Rich Contrast Backdrop • Chromatic Dispersion'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Tint Swatches &amp; Accessibility:</span>
                <span className="font-semibold text-indigo-300">7 Tints &bull; Reduced Visual Effects Mode</span>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Card 2: Hold-and-Swipe Jelly Dock & Motion Customizer
    {
      id: 'glassdroid-jelly-motion',
      tag: 'FLUID MOTION & DOCK',
      badge: 'Kyant0 Capsule 2.1.3',
      title: 'Hold-and-Swipe Jelly Dock & Spring Motion Profiles',
      subtitle: 'Dual-backdrop floating bottom dock across Discover, Search, and My Apps paired with velocity-reactive elastic squish physics.',
      icon: <Sliders className="w-5 h-5 text-violet-400" />,
      content: (
        <div className="encoder-card-content">
          <div className="mb-3">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block mb-2">
              Motion Profile Selector:
            </span>
            <div className="flex gap-2 flex-wrap">
              <button
                type="button"
                className={`btn btn-sm ${motionProfile === 'normal' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setMotionProfile('normal')}
              >
                Normal
              </button>
              <button
                type="button"
                className={`btn btn-sm ${motionProfile === 'performance' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setMotionProfile('performance')}
              >
                Performance
              </button>
              <button
                type="button"
                className={`btn btn-sm ${motionProfile === 'bouncy' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setMotionProfile('bouncy')}
              >
                Bouncy
              </button>
            </div>
          </div>

          <div className="p-4 bg-slate-900/90 border border-slate-700/70 rounded-xl">
            <div className="space-y-1.5 text-xs text-slate-200">
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-slate-400">Physics Behaviour:</span>
                <span className="font-mono font-bold text-violet-400">
                  {motionProfile === 'normal' && 'Balanced Spring Physics & Portal Transitions'}
                  {motionProfile === 'performance' && 'Snappy Zero-Lag Transitions & Reduced Overshoot'}
                  {motionProfile === 'bouncy' && 'Expressive liquidSquish, Release Jiggle & Drag Stretch'}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-slate-400">Navigation Controls:</span>
                <span className="font-mono">Hold-and-Swipe Jelly Droplet • Adaptive NavigationRail</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Tunable Sliders:</span>
                <span className="font-semibold text-cyan-300">Intensity, Bounce, Speed, Press Depth &amp; Long-Press Bloom</span>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Card 3: F-Droid Basic Repository & Store Core
    {
      id: 'glassdroid-store-architecture',
      tag: 'F-DROID STORE CORE',
      badge: 'Verified Index & SessionInstaller',
      title: 'F-Droid Basic Discovery, Search & Security Controls',
      subtitle: 'Retains the complete repository security and unattended update stack from upstream F-Droid Basic (2.0.3).',
      icon: <Search className="w-5 h-5 text-emerald-400" />,
      content: (
        <div className="touch-card-content">
          <p className="deck-card-description">
            Browse categorised feeds, run global searches with persistent history, inspect permissions and version lists, and manage custom third-party F-Droid repositories via URL or QR scan.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-3">
            <div className="p-3 bg-slate-900/80 border border-slate-700/60 rounded-xl text-center">
              <span className="font-mono font-bold text-sm text-cyan-400 block mb-1">REPOSITORIES</span>
              <p className="text-xs text-slate-300">URL &amp; QR code management, mirror selection, and fingerprint verification.</p>
            </div>
            <div className="p-3 bg-slate-900/80 border border-slate-700/60 rounded-xl text-center">
              <span className="font-mono font-bold text-sm text-indigo-400 block mb-1">PRIVACY &amp; NET</span>
              <p className="text-xs text-slate-300">HTTP/SOCKS proxy support, DNS cache toggle, and screenshot protection.</p>
            </div>
            <div className="p-3 bg-slate-900/80 border border-slate-700/60 rounded-xl text-center">
              <span className="font-mono font-bold text-sm text-violet-400 block mb-1">CUSTOM ICON</span>
              <p className="text-xs text-slate-300">Light/Dark/System themes, 104 app locales, and alternate calculator icon.</p>
            </div>
          </div>
        </div>
      )
    },

    // Card 4: Official Release & Repository Integration
    {
      id: 'glassdroid-release-architecture',
      tag: 'RELEASE & METADATA',
      badge: 'v2.0.4 Stable',
      title: 'Official Signed Release v2.0.4 & Fastlane Metadata',
      subtitle: 'Verified release build (com.rsrprojects.glassdroid), upstream credits, and open-source licensing.',
      icon: <Layers className="w-5 h-5 text-cyan-400" />,
      content: (
        <div className="architecture-card-content">
          <div className="flex items-center gap-3.5 mb-3">
            <img
              src="./assets/glassdroid-icon.png"
              alt="GlassDroid Basic App Icon"
              className="w-12 h-12 rounded-xl border border-white/15 shadow-lg"
            />
            <div>
              <h5 className="text-white font-bold text-sm">GlassDroid Basic &bull; Optical Liquid Glass F-Droid Client</h5>
              <p className="text-xs text-slate-400 font-mono">Package ID: com.rsrprojects.glassdroid &bull; Signed Release APK</p>
            </div>
          </div>

          <p className="deck-card-description">
            Forked from upstream <strong>F-Droid Basic / F-Droid Client</strong> with Jetpack Compose, Material 3, Navigation 3, Dagger Hilt, Coil 3, Ktor, OkHttp, and Kyant0 AndroidLiquidGlass. Application licensed under GNU GPL v3.0 or later; reusable libraries under <code>libs/</code> retain Apache-2.0.
          </p>

          <div className="flex flex-wrap gap-2 my-3">
            <span className="badge badge-stable">Version 2.0.4 (versionCode 2000054)</span>
            <span className="badge badge-license">GPL-3.0-or-later</span>
            <span className="badge badge-license">Android 7.0+ (Min SDK 24 / Target SDK 36)</span>
            <span className="badge badge-license">104 App Locales</span>
          </div>

          <div className="flex gap-3 mt-4 flex-wrap">
            <a
              href="./fdroid/repo/GlassDroid.apk"
              download
              className="btn btn-primary btn-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download GlassDroid.apk (v2.0.4)</span>
            </a>
            <a
              href="https://github.com/RSR-Projects/GlassDroid"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <span>GitHub Source</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/RSR-Projects/GlassDroid"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Star className="w-4 h-4 text-amber-400" />
              <span>Star on GitHub</span>
            </a>
            <a
              href="https://github.com/RSR-Projects/GlassDroid/releases/tag/v2.0.4"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
            >
              <span>Release Notes (v2.0.4)</span>
            </a>
            <a
              href="#fdroid-repo"
              className="btn btn-ghost btn-sm"
            >
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Install via RSR F-Droid</span>
            </a>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="glassdroid" className="castdrive-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header text-center" data-reveal>
          <span className="section-pretitle">Optical Liquid Glass F-Droid Client</span>
          <h2 className="section-title">GlassDroid Basic &bull; Architecture &amp; Deep-Dive</h2>
          <p className="section-desc">
            Explore the Kyant0 Liquid Glass optics engine, hold-and-swipe jelly navigation dock, Glass &amp; Motion Customizer, and F-Droid Basic repository core.
          </p>
        </div>

        {/* Master Peeling Card Deck */}
        <PeelingDeck
          id="glassdroid-details-deck"
          deckTitle="GlassDroid Architecture &amp; Customizer Deck"
          deckSubtitle="Scroll naturally down the page to peel cards and inspect GlassDroid's Liquid Glass engine, physics profiles, and v2.0.4 release"
          cards={deckCards}
        />
      </div>
    </section>
  );
};
