import React, { useState } from 'react';
import { Hero } from '../components/Hero';
import { KnockDockHero } from '../components/KnockDockHero';
import { GlassDroidHero } from '../components/GlassDroidHero';
import { StackedDeckSection } from '../components/StackedDeckSection';
import { KnockDockDeckSection } from '../components/KnockDockDeckSection';
import { GlassDroidDeckSection } from '../components/GlassDroidDeckSection';
import { CastDriveShowcase } from '../components/CastDriveShowcase';
import { KnockDockShowcase } from '../components/KnockDockShowcase';
import { GlassDroidShowcase } from '../components/GlassDroidShowcase';
import { ScreenshotGallery } from '../components/ScreenshotGallery';
import { FDroidSection } from '../components/FDroidSection';
import { ChangelogSection } from '../components/ChangelogSection';
import { EcosystemSection } from '../components/EcosystemSection';
import { CreatorProfile } from '../components/CreatorProfile';
import { CreatorMusicDeck } from '../components/CreatorMusicDeck';
import { AboutCreatorSection } from '../components/AboutCreatorSection';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface StandalonePageProps {
  onCopyText: (text: string, successLabel?: string) => void;
  onNavigateToSection: (hash: string) => void;
}

export const StandalonePage: React.FC<StandalonePageProps> = ({
  onCopyText,
  onNavigateToSection
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'castdrive' | 'knockdock' | 'glassdroid' | 'about' | 'creator'>('all');

  // Trigger scroll reveals whenever the tab switches
  useScrollAnimation(activeTab);

  return (
    <main id="main-content">
      {/* Top Banner */}
      <div className="standalone-top-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="standalone-badge">
            <span className="standalone-badge-dot"></span>
            Unified Suite
          </span>
          <span>CastDrive &bull; KnockDock &bull; GlassDroid Basic &bull; Creator &bull; RSR Spectrum Music</span>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            className={`btn btn-sm ${activeTab === 'all' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('all')}
          >
            All Sections
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'castdrive' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('castdrive')}
          >
            CastDrive
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'knockdock' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('knockdock')}
          >
            KnockDock
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'glassdroid' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('glassdroid')}
          >
            GlassDroid
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'about' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('about')}
          >
            About Creator
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'creator' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('creator')}
          >
            Music (RSR Spectrum)
          </button>
        </div>
      </div>

      {activeTab === 'castdrive' && (
        <>
          <Hero onNavigateToSection={onNavigateToSection} />
          <StackedDeckSection
            onNavigateToSection={onNavigateToSection}
            onNavigateToCreator={() => setActiveTab('creator')}
            onNavigateToKnockDock={() => setActiveTab('knockdock')}
          />
          <CastDriveShowcase />
          <ScreenshotGallery appMode="castdrive" />
          <FDroidSection onCopyText={onCopyText} appMode="castdrive" />
          <ChangelogSection appMode="castdrive" />
          <EcosystemSection
            onNavigateToCreator={() => setActiveTab('creator')}
            onNavigateToKnockDock={() => setActiveTab('knockdock')}
            onNavigateToGlassDroid={() => setActiveTab('glassdroid')}
          />
        </>
      )}

      {activeTab === 'knockdock' && (
        <>
          <KnockDockHero onNavigateToSection={onNavigateToSection} />
          <KnockDockDeckSection
            onNavigateToSection={onNavigateToSection}
            onNavigateToCastDrive={() => setActiveTab('castdrive')}
            onNavigateToCreator={() => setActiveTab('creator')}
          />
          <KnockDockShowcase />
          <ScreenshotGallery appMode="knockdock" />
          <FDroidSection onCopyText={onCopyText} appMode="knockdock" />
          <ChangelogSection appMode="knockdock" />
          <EcosystemSection
            onNavigateToCreator={() => setActiveTab('creator')}
            onNavigateToCastDrive={() => setActiveTab('castdrive')}
            onNavigateToGlassDroid={() => setActiveTab('glassdroid')}
          />
        </>
      )}

      {activeTab === 'glassdroid' && (
        <>
          <GlassDroidHero onNavigateToSection={onNavigateToSection} />
          <GlassDroidDeckSection
            onNavigateToSection={onNavigateToSection}
            onNavigateToCastDrive={() => setActiveTab('castdrive')}
            onNavigateToKnockDock={() => setActiveTab('knockdock')}
          />
          <GlassDroidShowcase />
          <ScreenshotGallery appMode="glassdroid" />
          <FDroidSection onCopyText={onCopyText} appMode="glassdroid" />
          <ChangelogSection appMode="glassdroid" />
          <EcosystemSection
            onNavigateToCreator={() => setActiveTab('creator')}
            onNavigateToCastDrive={() => setActiveTab('castdrive')}
            onNavigateToKnockDock={() => setActiveTab('knockdock')}
          />
        </>
      )}

      {activeTab === 'all' && (
        <>
          <Hero onNavigateToSection={onNavigateToSection} />
          <StackedDeckSection
            onNavigateToSection={onNavigateToSection}
            onNavigateToCreator={() => setActiveTab('creator')}
            onNavigateToKnockDock={() => setActiveTab('knockdock')}
          />
          <CastDriveShowcase />
          <KnockDockShowcase />
          <GlassDroidShowcase />
          <ScreenshotGallery appMode="all" />
          <FDroidSection onCopyText={onCopyText} appMode="all" />
          <ChangelogSection appMode="all" />
          <EcosystemSection
            onNavigateToCreator={() => setActiveTab('creator')}
            onNavigateToKnockDock={() => setActiveTab('knockdock')}
            onNavigateToGlassDroid={() => setActiveTab('glassdroid')}
          />
        </>
      )}

      {(activeTab === 'all' || activeTab === 'about') && (
        <AboutCreatorSection
          variant="full"
          onNavigateToCreator={() => setActiveTab('creator')}
          onNavigateToCastDrive={() => setActiveTab('castdrive')}
          onNavigateToKnockDock={() => setActiveTab('knockdock')}
          onNavigateToGlassDroid={() => setActiveTab('glassdroid')}
        />
      )}

      {(activeTab === 'all' || activeTab === 'creator') && (
        <section className="creator-section" style={{ borderTop: activeTab === 'all' ? '1px solid rgba(99, 102, 241, 0.2)' : 'none' }}>
          <div className="container">
            <CreatorProfile
              onNavigateHome={() => setActiveTab('castdrive')}
              onNavigateToAbout={() => setActiveTab('about')}
              onNavigateToSection={onNavigateToSection}
            />
            <CreatorMusicDeck />
          </div>
        </section>
      )}
    </main>
  );
};
