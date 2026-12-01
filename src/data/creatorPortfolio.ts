import cyberdeckIsolatedImg from '../assets/images/cyberdeck_isolated_1796107622451.jpg';
import creatorHeroBenchImg from '../assets/images/creator_hero_bench_1796107619079.jpg';

export const CREATOR_HERO_VISUAL = creatorHeroBenchImg;
export const CYBERDECK_ISOLATED_VISUAL = cyberdeckIsolatedImg;

export interface InterestCardData {
  id: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  details: string[];
  linkLabel?: string;
  linkAction?: 'castdrive' | 'knockdock' | 'glassdroid' | 'creator' | 'github' | 'cyberdeck';
}

export const interestCards: InterestCardData[] = [
  {
    id: 'software-dev',
    title: 'Software Development',
    category: 'Android · Companion Tools',
    summary:
      'Builds Android applications and system utilities including CastDrive, KnockDock, GlassDroid, RSR FileLab, and the Termux-based RSR OS.',
    image: './assets/creator/rsr-filelab.jpg',
    imageAlt: 'RSR FileLab Android workstation interface showing universal file tools',
    details: [
      'CastDrive: Android screen mirroring with browser & app receivers, audio, touch interaction, performance modes, USB tethering & Android Auto experiments.',
      'CastDrive Windows: Explored a companion Windows client for desktop display workflows.',
      'KnockDock: Knock-based Android automation app with customizable actions.',
      'GlassDroid: Redesigned F-Droid Basic fork with Liquid Glass pill UI, Fastlane metadata, documentation, and signed release build.',
      'RSR FileLab & RSR OS: Explored developer-oriented file inspection (RSR FileLab) and reached v1.0 on a cyber-terminal Termux environment (RSR OS).'
    ]
  },
  {
    id: 'open-source-ecosystem',
    title: 'Open-Source Ecosystem',
    category: 'RSR-Projects · F-Droid',
    summary:
      'Maintains RSR-Projects on GitHub alongside an independent F-Droid-compatible repository, APK distribution, Fastlane assets, and GitHub Pages.',
    image: './assets/glassdroid-screenshots/1.png',
    imageAlt: 'GlassDroid Basic browsing the RSR-Projects F-Droid ecosystem',
    details: [
      'Established RSR-Projects as a dedicated software and technology identity on GitHub.',
      'Built an independent F-Droid-compatible repository supporting signed APK distribution and direct installation.',
      'Prepared Fastlane metadata, phone screenshots, README documentation, release notes, and open-source licensing.',
      'Active in Reddit technical communities (u/RSR_Creator), iterating on apps using contributor feedback and discussions.'
    ],
    linkLabel: 'Open RSR-FDroid on GitHub',
    linkAction: 'github'
  },
  {
    id: 'cyberdeck-electronics',
    title: 'Cyberdeck & Electronics',
    category: 'Ongoing Experimental Prototype',
    summary:
      'Developing an experimental ESP32-S3 cyberdeck with ST7789 display, KY-040 rotary encoder, tactile keypad, and custom terminal UI.',
    image: cyberdeckIsolatedImg,
    imageAlt: 'Experimental ESP32-S3 cyberdeck hardware running RSRDECK OS v1.0.0',
    details: [
      'Hardware stack: ESP32-S3 microcontroller, YD-ESP32-23 development board, ST7789 SPI display, and KY-040 rotary encoder.',
      'Software interface: Cyberdeck-inspired custom terminal UI with Linux-like interaction and experimental system utilities.',
      'Also exploring Retro-Go and ESP32-based retro-gaming hardware/software integration (non-commercial experimental prototype).'
    ],
    linkLabel: 'Jump to Cyberdeck Spotlight',
    linkAction: 'cyberdeck'
  },
  {
    id: 'linux-os',
    title: 'Linux & Operating Systems',
    category: 'Fedora KDE · Debian · Termux',
    summary:
      'Explores Fedora KDE Plasma (macOS-style customization), Ubuntu, Windows 10/11, Debian KDE Plasma on Android via Termux & Termux:X11, and OS debugging.',
    image: './assets/aistudio/1000024042_9184195d.png',
    imageAlt: 'Fedora KDE Plasma desktop customized like macOS with top menu bar, app dock, and analog clock widget',
    details: [
      'Fedora KDE Plasma & Ubuntu: OS installation, disk partitions, storage management, macOS-style KDE docks & themes, desktop animations, and Linux troubleshooting.',
      'Cross-platform & VMs: Windows 10/11 setups plus virtual machine experiments including macOS Tahoe.',
      'Debian KDE Plasma on Android: Running Debian GNU/Linux with KDE Plasma inside Android using Termux and Termux:X11 alongside root-access exploration and ADB/network debugging.'
    ]
  },
  {
    id: 'creative-tech',
    title: 'Creative Technology',
    category: 'Blender 3D · UI Design',
    summary:
      'Combines Blender 3D house & environment modelling and Minecraft architectural builds with Liquid Glass, Cyberpunk, and Neo-Brutalist UI craft.',
    image: './assets/aistudio/file-4c6WHMdZCuY2c2bahaNegD_c3568080.png',
    imageAlt: 'Blender 4.1 3D waterfront city environment with buildings, sailboat, hot air balloons, and animation timeline',
    details: [
      '3D & Architecture: Blender 3D modelling, house & environment design, camera animation, and architectural builds in Minecraft.',
      'Interface Craft: Custom app icons, Android wallpapers, Linux desktop customization, and UI exploration across Liquid Glass, Cyberpunk, Neo-Brutalism, and Neo-Skeuomorphism.',
      'Tooling Workflows: Git/GitHub CI, Gradle builds, APK inspection, release signing, and visual metadata polish.'
    ]
  },
  {
    id: 'music-production',
    title: 'Music Production',
    category: 'Separate Identity: RSR Spectrum',
    summary:
      'Maintains RSR Spectrum as a separate music identity focused on original human-composed electronic music without AI in FL Studio.',
    image: './assets/aistudio/1000028116_3dd6657b.png',
    imageAlt: 'FL Studio session arranging Tabla, Tumbi, Dhol, Sitar, 808 Bass, and Wave Candy',
    details: [
      'Separate Identity: RSR Spectrum is strictly music-focused and kept independent from RSR-Projects software branding.',
      'Composition & Genres: Original music without AI across electronic music, Italo Disco, GTA-inspired tracks, and Desi Fusion experimentation.',
      'DAWs & MIDI: FL Studio 25, FL Studio Mobile, Casio MT-35 keyboard experiments, DIY MIDI controller exploration, Dodo MIDI 2, Patcher, loopMIDI, and FL Studio Remote.'
    ],
    linkLabel: 'Visit RSR Spectrum (Music)',
    linkAction: 'creator'
  }
];

export interface FeaturedProjectData {
  id: string;
  name: string;
  status: 'Completed' | 'Released' | 'Experimental';
  statusLabel: string;
  shortDesc: string;
  techLine: string;
  image: string;
  imageAlt: string;
  imagePosition?: 'center' | 'top';
  icon?: string;
  githubUrl?: string;
  pageAction?: 'castdrive' | 'knockdock' | 'glassdroid' | 'cyberdeck';
  isWide?: boolean;
}

export const featuredProjects: FeaturedProjectData[] = [
  {
    id: 'proj-castdrive',
    name: 'CastDrive',
    status: 'Released',
    statusLabel: 'Released · v2.0.0',
    shortDesc:
      'Android screen-mirroring application with browser and app receivers, audio routing, reverse touchscreen control, performance modes, plus USB tethering, Android Auto, and Windows companion exploration.',
    techLine: 'Android · Browser/App Receivers · Windows Companion',
    image: './assets/screenshots/1.png',
    imageAlt: 'CastDrive Android screen mirroring control hub interface',
    icon: './assets/castdrive-icon.png',
    githubUrl: 'https://github.com/RSR-Projects/CastDrive',
    pageAction: 'castdrive',
    isWide: true
  },
  {
    id: 'proj-cyberdeck',
    name: 'Cyberdeck Project',
    status: 'Experimental',
    statusLabel: 'Ongoing Experiment',
    shortDesc:
      'Experimental handheld hardware & software unit combining ESP32-S3, YD-ESP32-23, ST7789 display, KY-040 rotary encoder, tactile matrix, and a custom Linux-like terminal UI.',
    techLine: 'ESP32-S3 · ST7789 · KY-040 · Retro-Go Exploration',
    image: cyberdeckIsolatedImg,
    imageAlt: 'Experimental DIY cyberdeck hardware running RSRDECK OS v1.0.0',
    pageAction: 'cyberdeck',
    isWide: true
  },
  {
    id: 'proj-knockdock',
    name: 'KnockDock',
    status: 'Released',
    statusLabel: 'Released · v1.0',
    shortDesc:
      'Knock-based Android desk automation app featuring acoustic vibration detection and customizable multi-action gesture workflows.',
    techLine: 'Android · Acoustic Gesture Engine · Custom Actions',
    image: './assets/knockdock-screenshots/1.png',
    imageAlt: 'KnockDock Android desk macro controller interface',
    icon: './assets/knockdock-icon.png',
    githubUrl: 'https://github.com/RSR-Projects/KnockDock',
    pageAction: 'knockdock'
  },
  {
    id: 'proj-glassdroid',
    name: 'GlassDroid',
    status: 'Released',
    statusLabel: 'Released · v2.0.4',
    shortDesc:
      'Redesigned F-Droid Basic fork introducing Liquid Glass pill navigation, fluid motion tuning, complete Fastlane documentation, and a signed release APK.',
    techLine: 'Android · F-Droid Fork · Liquid Glass UI · Signed APK',
    image: './assets/glassdroid-screenshots/1.png',
    imageAlt: 'GlassDroid Basic F-Droid client with Liquid Glass navigation bar',
    icon: './assets/glassdroid-icon.png',
    githubUrl: 'https://github.com/RSR-Projects/GlassDroid',
    pageAction: 'glassdroid'
  },
  {
    id: 'proj-rsros',
    name: 'RSR OS',
    status: 'Experimental',
    statusLabel: 'Experimental · v1.0',
    shortDesc:
      'Cyber-terminal-style Termux workspace project reaching v1.0, pairing shell utilities and developer command workflows on Android.',
    techLine: 'Termux · Cyber-Terminal UI · Shell Utilities',
    image: './assets/aistudio/Screenshot_20261201_165342_Termux_19b95e5a.jpg',
    imageAlt: 'RSR OS v1.0 Android Terminal System running inside Termux',
    imagePosition: 'top'
  }
];

export interface LabCaptureItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  imagePosition?: 'center' | 'top';
}

export const labCaptures: LabCaptureItem[] = [
  {
    id: 'cap-fedora',
    title: 'Fedora KDE Plasma (macOS Style)',
    caption: 'Fedora KDE Plasma customized like macOS with top menu bar, dock, and desktop clock widget',
    image: './assets/aistudio/1000024042_9184195d.png',
    alt: 'Fedora KDE Plasma desktop customized like macOS with Discover, Dolphin, Konsole, System Settings, and dock'
  },
  {
    id: 'cap-x11',
    title: 'Debian KDE Plasma on Android',
    caption: 'Debian KDE Plasma running on Android via Termux & Termux:X11 with Blender, Konsole, Dolphin, and LMMS',
    image: './assets/creator/linux-desktop.jpg',
    alt: 'Debian KDE Plasma desktop on Android using Termux and Termux:X11 running Blender, Konsole, Dolphin, and LMMS'
  },
  {
    id: 'cap-flstudio',
    title: 'FL Studio — Desi Fusion Session',
    caption: 'FL Studio arrangement featuring Tabla, Tumbi, Dhol, Sitar, 808 Bass, Mixer, and Wave Candy',
    image: './assets/aistudio/1000028116_3dd6657b.png',
    alt: 'FL Studio session showing Channel Rack, Mixer, Playlist arrangement, and Wave Candy'
  },
  {
    id: 'cap-rsros',
    title: 'RSR OS v1.0 in Termux',
    caption: 'Custom cyber-terminal Android Terminal System banner & workspace running in Termux',
    image: './assets/aistudio/Screenshot_20261201_165342_Termux_19b95e5a.jpg',
    alt: 'RSR OS v1.0 Android Terminal System running inside Termux',
    imagePosition: 'top'
  },
  {
    id: 'cap-filelab',
    title: 'RSR FileLab',
    caption: 'Exploratory Android file inspector for developer & unusual formats',
    image: './assets/creator/rsr-filelab.jpg',
    alt: 'RSR FileLab Workstation home screen showing format search and quick actions'
  },
  {
    id: 'cap-debian',
    title: 'Debian PRoot CLI in Termux',
    caption: 'Debian GNU/Linux 13 running inside Termux PRoot-Distro alongside Android shell',
    image: './assets/creator/debian-termux.jpg',
    alt: 'Debian GNU/Linux 13 fastfetch terminal output inside Termux'
  },
  {
    id: 'cap-android',
    title: 'Android Setup & Widgets',
    caption: 'Custom Android home screen featuring GlassDroid, Magisk, and Termux',
    image: './assets/creator/android-setup.jpg',
    alt: 'Customized Android home screen showing GlassDroid, Magisk, and Termux'
  },
  {
    id: 'cap-blender',
    title: 'Blender 4.1 — 3D Environment',
    caption: '3D city waterfront scene with multi-camera timeline, ocean shading, sailboat, and hot air balloons',
    image: './assets/aistudio/file-4c6WHMdZCuY2c2bahaNegD_c3568080.png',
    alt: 'Blender 4.1 viewport showing 3D waterfront buildings, ocean surface, sailboat, and animation timeline'
  },
  {
    id: 'cap-minecraft',
    title: 'Architectural Builds',
    caption: 'Structural & spatial exploration in Minecraft',
    image: './assets/creator/minecraft-build.jpg',
    alt: 'Minecraft architectural structure build in the End dimension'
  }
];

export interface TimelineStep {
  step: string;
  title: string;
  summary: string;
  status: 'Milestone' | 'Release' | 'Ongoing';
}

export const journeyMilestones: TimelineStep[] = [
  {
    step: '01',
    title: 'Establishment of RSR-Projects',
    summary: 'Created RSR-Projects as an independent open-source software and hardware exploration identity.',
    status: 'Milestone'
  },
  {
    step: '02',
    title: 'Development of CastDrive',
    summary: 'Built CastDrive screen mirroring with browser & app receivers, audio, touch interaction, and Windows companion exploration.',
    status: 'Release'
  },
  {
    step: '03',
    title: 'Creation of RSR-FDroid Repository',
    summary: 'Launched an independent F-Droid-compatible repository with signed APK builds and Fastlane metadata.',
    status: 'Milestone'
  },
  {
    step: '04',
    title: 'Publication of RSR-Projects Website',
    summary: 'Published the official GitHub Pages portal documenting apps, screenshots, changelogs, and installation guides.',
    status: 'Milestone'
  },
  {
    step: '05',
    title: 'Development & Release of KnockDock',
    summary: 'Released KnockDock v1.0 for acoustic desk-knock automation with customizable Android and PC actions.',
    status: 'Release'
  },
  {
    step: '06',
    title: 'GlassDroid Release',
    summary: 'Shipped GlassDroid Basic v2.0.4 with Liquid Glass pill navigation, documentation, Fastlane assets, and signed APK.',
    status: 'Release'
  },
  {
    step: '07',
    title: 'Cyberdeck Experimentation',
    summary: 'Ongoing ESP32-S3, ST7789, KY-040, custom terminal UI, and Retro-Go hardware/software prototyping.',
    status: 'Ongoing'
  }
];

export interface TechToolItem {
  id: string;
  name: string;
  role: string;
}

export const techTools: TechToolItem[] = [
  { id: 'android', name: 'Android', role: 'Apps & APK Builds' },
  { id: 'github', name: 'GitHub', role: 'Repos & Pages' },
  { id: 'linux', name: 'Linux', role: 'OS & Shell Systems' },
  { id: 'fedora', name: 'Fedora', role: 'KDE Plasma Desktop' },
  { id: 'termux', name: 'Termux', role: 'Debian & RSR OS' },
  { id: 'esp32', name: 'ESP32', role: 'ESP32-S3 Cyberdeck' },
  { id: 'blender', name: 'Blender', role: '3D & House Models' },
  { id: 'flstudio', name: 'FL Studio', role: 'RSR Spectrum Music' },
  { id: 'windows', name: 'Windows', role: 'Win 10/11 & CastDrive' }
];

export interface PhilosophyItem {
  num: string;
  title: string;
  desc: string;
}

export const philosophyPrinciples: PhilosophyItem[] = [
  {
    num: '01',
    title: 'Learn by building',
    desc: 'Hands-on implementation turns curiosity into real technical understanding.'
  },
  {
    num: '02',
    title: 'Experiment with unfamiliar tech',
    desc: 'Explore new toolchains, embedded boards, and OS environments directly.'
  },
  {
    num: '03',
    title: 'Explore open-source software',
    desc: 'Study libre ecosystems, packaging pipelines, and transparent licensing.'
  },
  {
    num: '04',
    title: 'Turn ideas into working projects',
    desc: 'Move concepts from quick prototypes into usable builds and repositories.'
  },
  {
    num: '05',
    title: 'Improve through testing & feedback',
    desc: 'Debug edge cases on real hardware and refine based on community discussions.'
  },
  {
    num: '06',
    title: 'Document projects properly',
    desc: 'Write clear READMEs, Fastlane listings, screenshots, and release notes.'
  }
];
