import { FeatureItem, ChangelogRelease } from '../types';

export const glassDroidFeatures: FeatureItem[] = [
  {
    iconType: 'glass',
    title: 'Optical Liquid Glass Surfaces',
    description:
      'Real-time translucent glass surfaces powered by Kyant0 AndroidLiquidGlass (backdrop 2.0.1 & capsule 2.1.3) with bounded backdrop blur, corner lens refraction, optional chromatic dispersion, specular rim highlights, and adaptive tinting.',
    tags: ['Liquid Glass UI', 'Lens Refraction', 'Chromatic Dispersion']
  },
  {
    iconType: 'display',
    title: 'Hold-and-Swipe Jelly Bottom Dock',
    description:
      'Dual-backdrop floating bottom navigation capsule across Discover, Search, and My Apps with hold-and-swipe jelly droplet lens blur over crisp icons/labels, hold-to-open Search shortcut, and adaptive NavigationRail on wide screens.',
    tags: ['Floating Dock', 'Jelly Droplet', 'NavigationRail']
  },
  {
    iconType: 'modes',
    title: 'Fluid Spring Physics & Motion',
    description:
      'Velocity-reactive elastic squish (liquidSquish), radial touch ripples, staggered card entrances, icon pop animations, scroll parallax depth, glass shimmer sweeps, and refractive app-opening portal transitions.',
    tags: ['Elastic Squish', 'Spring Physics', 'Portal Transitions']
  },
  {
    iconType: 'studio',
    title: 'Built-In Glass & Motion Customizer',
    description:
      'Configure Adaptive, Clear, Frosted, Deep, and Custom glass presets with 7 tint swatches, blur/transparency/refraction sliders, Reduced Visual Effects mode, and Normal, Performance, Bouncy, or Custom motion profiles.',
    tags: ['5 Glass Presets', 'Motion Profiles', 'Live Preview Pill']
  },
  {
    iconType: 'receiver',
    title: 'F-Droid Basic App Store Core',
    description:
      'Preserves F-Droid Basic repository verification, APK hash checks, categorised Discover feed, global search with persistent search history, version selector, SessionInstaller unattended updates, and mirror/HTTP/SOCKS proxy controls.',
    tags: ['SessionInstaller', 'SHA-256 Verified', '104 Locales']
  },
  {
    iconType: 'profiles',
    title: 'Privacy, Security & Alternate Icon',
    description:
      'Includes repository URL & QR code management, DNS cache toggle, screenshot protection, Light/Dark/System themes, alternate calculator launcher icon, and debug log export. Excludes Nearby Share and panic-button features.',
    tags: ['GPL-3.0-or-later', 'Android 7.0–16+', 'Open Source']
  }
];

export const glassDroidChangelogData: ChangelogRelease[] = [
  {
    version: 'v2.0.4',
    versionCodeBadge: 'versionCode 2000054 • Latest Release',
    dateLabel: 'GlassDroid Basic (app-release.apk / GlassDroid.apk)',
    isLatest: true,
    items: [
      {
        title: 'Optical Liquid Glass UI:',
        description:
          'Integrated Kyant0 backdrop (2.0.1) and capsule (2.1.3) across floating top bars, cards, switches, sliders, dialogs, menus, toasts, and overlays.'
      },
      {
        title: 'Hold-and-Swipe Bottom Dock:',
        description:
          'Dual-backdrop floating navigation capsule with draggable jelly droplet refraction over Discover, Search, and My Apps, plus hold-to-open Search and adaptive tablet NavigationRail.'
      },
      {
        title: 'Fluid Motion & Transitions:',
        description:
          'Elastic squish physics (liquidSquish), touch ripples, staggered card entrances, icon pop animations, scroll parallax depth, shimmer sweeps, and refractive app-opening portal transitions.'
      },
      {
        title: 'Glass & Motion Customizer:',
        description:
          'Added Adaptive, Clear, Frosted, Deep, and Custom glass presets, tint swatches, transparency, highlight intensity, Reduced Visual Effects mode, global animation toggle, animation intensity, motion profiles, and per-tab reset actions.'
      },
      {
        title: 'RSR-Projects Identity & About Screen:',
        description:
          'Configured package ID com.rsrprojects.glassdroid, app name GlassDroid Basic, forked from F-Droid Basic 2.0.3 with signed public release APK (minSdk 24 / targetSdk 36).'
      }
    ]
  }
];
