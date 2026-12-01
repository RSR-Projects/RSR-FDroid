import React from 'react';
import { GlassDroidHero } from '../components/GlassDroidHero';
import { GlassDroidDeckSection } from '../components/GlassDroidDeckSection';
import { GlassDroidShowcase } from '../components/GlassDroidShowcase';
import { ScreenshotGallery } from '../components/ScreenshotGallery';
import { FDroidSection } from '../components/FDroidSection';
import { ChangelogSection } from '../components/ChangelogSection';
import { EcosystemSection } from '../components/EcosystemSection';
import { AboutCreatorSection } from '../components/AboutCreatorSection';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface GlassDroidPageProps {
  onCopyText: (text: string, successLabel?: string) => void;
  onNavigateToAbout: () => void;
  onNavigateToCreator: () => void;
  onNavigateToCastDrive: () => void;
  onNavigateToKnockDock: () => void;
  onNavigateToSection: (hash: string) => void;
}

export const GlassDroidPage: React.FC<GlassDroidPageProps> = ({
  onCopyText,
  onNavigateToAbout,
  onNavigateToCreator,
  onNavigateToCastDrive,
  onNavigateToKnockDock,
  onNavigateToSection
}) => {
  useScrollAnimation();

  return (
    <main id="main-content">
      <GlassDroidHero onNavigateToSection={onNavigateToSection} />
      <GlassDroidDeckSection
        onNavigateToSection={onNavigateToSection}
        onNavigateToCastDrive={onNavigateToCastDrive}
        onNavigateToKnockDock={onNavigateToKnockDock}
      />
      <GlassDroidShowcase />
      <ScreenshotGallery appMode="glassdroid" />
      <FDroidSection onCopyText={onCopyText} appMode="glassdroid" />
      <ChangelogSection appMode="glassdroid" />
      <EcosystemSection
        onNavigateToCreator={onNavigateToCreator}
        onNavigateToCastDrive={onNavigateToCastDrive}
        onNavigateToKnockDock={onNavigateToKnockDock}
      />
      <AboutCreatorSection
        variant="compact"
        onNavigateToAbout={onNavigateToAbout}
        onNavigateToCreator={onNavigateToCreator}
        onNavigateToCastDrive={onNavigateToCastDrive}
        onNavigateToKnockDock={onNavigateToKnockDock}
      />
    </main>
  );
};
