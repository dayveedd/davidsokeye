import { DeveloperProfile, Project } from '../types/portfolio';

export const developerProfile: DeveloperProfile = {
  name: 'David Sokeye',
  role: 'Mobile Software Engineer',
  subRole: 'WWDC26 Distinguished Winner',
  availability: 'Open for Remote Roles & High-Impact Contracts',
  bio: 'Mobile Software Engineer and WWDC26 Distinguished Winner. I build high-performance iOS and Android applications with offline-first architectures, autonomous AI integrations, and local-first cryptography—shipping cross-platform apps with zero performance compromises.',
  contactEmail: 'oladimejidavid91@gmail.com',
  githubUrl: 'https://github.com/dayveedd',
  linkedinUrl: 'https://www.linkedin.com/in/david-sokeye-7935a2250/',
  location: 'Lagos, Nigeria',
};

export const projects: Project[] = [
  {
    id: 'gada',
    number: '01',
    title: 'GADA',
    displayHeadline: 'Events, ticketing & live networking in one flow.',
    category: 'events & ticketing · iOS & Android',
    tagline: 'All-in-One Event Discovery, Contactless QR Ticketing & Live Community Chat',
    shortSummary: 'Launched on iOS & Android. Full-stack event management with smart ticketing, contactless QR check-in, Google Calendar sync, and real-time voice-enabled event chat.',
    context: 'Cross-platform event ticketing, hosting analytics, and attendee networking ecosystem',
    highlight: 'Contactless QR-code entry, real-time ticket analytics dashboards, calendar sync, and live event chat with voice notes',
    architectureDetails: [
      'Dual-sided mobile experience serving both event hosts (sales analytics, paid/pending ticket tracking, CSV attendee export) and attendees (event discovery, instant digital QR passes).',
      'Contactless entry scanner engineered for rapid door check-ins with low-latency QR verification and access-code fallback.',
      'Real-time group event chat supporting voice waveforms, pinned organizer announcements, and rich media sharing among verified attendees.',
      'Seamless event creation workflow with Google Calendar synchronization, public/private visibility controls, and venue mapping.'
    ],
    techStack: ['Flutter', 'Dart', 'iOS & Android', 'QR Contactless Entry', 'Real-Time Chat', 'Google Calendar API', 'Analytics'],
    badges: [
      { label: 'App Store Live', type: 'app-store', url: 'https://apps.apple.com/ng/app/gada-events/id6792566324' },
      { label: 'Play Store Live', type: 'play-store', url: 'https://play.google.com/store/apps/details?id=app.isce.gada.gada' }
    ],
    metrics: [
      { label: 'platforms', value: 'iOS + Android' },
      { label: 'check-in', value: 'Contactless QR' },
      { label: 'community', value: 'Live Event Chat' }
    ],
    appStoreUrl: 'https://apps.apple.com/ng/app/gada-events/id6792566324',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=app.isce.gada.gada',
    images: [
      '/assets/images/gada1.png',
      '/assets/images/gada2.png',
      '/assets/images/gada3.png',
      '/assets/images/gada4.png',
      '/assets/images/gada5.png',
      '/assets/images/gada6.png'
    ],
    featured: true,
    cardTheme: {
      bg: '#5B1EE6',
      bgEnd: '#3B10A8',
      accent: '#C4B5FD',
      surfaceTint: 'rgba(255, 255, 255, 0.12)',
      textMode: 'light',
      trustedBg: '#EFE9FE',
      trustedText: 'dark'
    }
  },
  {
    id: 'plix',
    number: '02',
    title: 'Plix',
    displayHeadline: 'Course notes, lectures & offline study built for campus.',
    category: 'campus study & notes · iOS',
    tagline: 'Peer-to-Peer University Course Notes, Video Lectures & Offline Library',
    shortSummary: 'Live on the App Store. Built for students to discover exact course notes & past questions, watch distraction-free lectures, download PDFs offline, share in one tap, and top campus leaderboards.',
    context: 'Student-powered course library combining offline PDFs, lecture playlists, and 1-tap note sharing',
    highlight: 'Course-indexed discovery, tactile bookshelf library with offline caching, distraction-free lecture playlists, and campus contributor leaderboards',
    architectureDetails: [
      'Course-indexed discovery engine letting students search exact course codes (past questions, lecture notes, and videos) with personalized weekly recommendations.',
      'Download-once offline study architecture caching large multi-page PDF decks and lecture modules locally with instant page previews and exam-week bookmarking.',
      'Distraction-free course lecture video player with structured playlist queueing, file size telemetry, and 1-tap peer-to-peer note sharing.',
      'Gamified campus contributor leaderboard ("This month" & "All time" podium) recognizing top students who share verified study materials.'
    ],
    techStack: ['Flutter', 'Dart', 'Native iOS (Swift · Liquid Glass)', 'Offline PDF Caching', 'Video Playlists', '1-Tap P2P Sharing'],
    badges: [
      { label: 'App Store Live', type: 'app-store', url: 'https://apps.apple.com/us/app/plix-notes/id6834827908' },
      { label: 'Offline Study', type: 'live' }
    ],
    metrics: [
      { label: 'platform', value: 'App Store Live' },
      { label: 'study mode', value: '100% Offline' },
      { label: 'sharing', value: '1-Tap P2P' }
    ],
    appStoreUrl: 'https://apps.apple.com/us/app/plix-notes/id6834827908',
    images: [
      '/assets/images/plix1.png',
      '/assets/images/plix2.png',
      '/assets/images/plix3.png',
      '/assets/images/plix4.png',
      '/assets/images/plix5.png',
      '/assets/images/plix6.png'
    ],
    featured: true,
    cardTheme: {
      bg: '#D42A85',
      bgEnd: '#841358',
      accent: '#FBCFE8',
      surfaceTint: 'rgba(255, 255, 255, 0.14)',
      textMode: 'light',
      trustedBg: '#FCEBF4',
      trustedText: 'dark'
    }
  },
  {
    id: 'hinc',
    number: '03',
    title: 'Hinc',
    displayHeadline: 'Property operations without the stairwell chaos.',
    category: 'property ops · React Native & Expo',
    tagline: 'Multi-Sided Property Management & Real-Time Tenant Triage',
    shortSummary: 'Live on the App Store. Built with Expo & Supabase—connects tenants, Hausverwaltungen, and field technicians with sub-60s damage reporting and 1-tap dispatch.',
    context: 'Home Information & Notification Center (Hinc) connecting tenants, property managers, and field technicians',
    highlight: 'Built with React Native, Expo, and Supabase featuring sub-60s damage triage, 1-tap contractor dispatch, and digital building notice boards',
    architectureDetails: [
      'Multi-sided role-based mobile architecture (Tenants, Hausverwaltungen, and Contractors) built with React Native and Expo, enforcing granular Row-Level Security (RLS) on Supabase PostgreSQL.',
      'Sub-60s damage reporting pipeline with in-app camera capture and hardware-accelerated image manipulation (Expo Image Manipulator) for rapid multi-photo defect triage.',
      'Real-time incident lifecycle state machine (received → in review → technician dispatched → resolved) with instant bi-directional status synchronization across all parties.',
      'Digital notice board (Schwarzes Brett) and encrypted document vault providing instant access to building bylaws and announcements, replacing paper flyers and fragmented emails.',
      '1-tap technician dispatch engine matching specialized trade contractors with incident locations, tenant contact cards, and turn-by-turn route navigation.',
      'Privacy-first foundation with zero advertising SDKs, zero user tracking, and sub-100ms local cache reads.'
    ],
    techStack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL RLS', 'React Navigation', 'Reanimated'],
    badges: [
      { label: 'App Store Live', type: 'app-store', url: 'https://apps.apple.com/us/app/hinc-hausverwaltung/id6819059731' },
      { label: 'Expo & Supabase', type: 'live' }
    ],
    metrics: [
      { label: 'reporting time', value: '< 60s' },
      { label: 'stakeholder loop', value: '3-Sided Ops' },
      { label: 'privacy rating', value: '0 Tracking' }
    ],
    appStoreUrl: 'https://apps.apple.com/us/app/hinc-hausverwaltung/id6819059731',
    images: [
      '/assets/images/hinc1.png',
      '/assets/images/hinc2.png',
      '/assets/images/hinc3.png',
      '/assets/images/hinc4.png',
      '/assets/images/hinc5.png',
      '/assets/images/hinc6.png',
      '/assets/images/hinc7.png'
    ],
    featured: true,
    cardTheme: {
      bg: '#1D57E8',
      bgEnd: '#123CA8',
      accent: '#BFDBFE',
      surfaceTint: 'rgba(255, 255, 255, 0.13)',
      textMode: 'light',
      trustedBg: '#EBF2FF',
      trustedText: 'dark'
    }
  },
  {
    id: 'pyfides',
    number: '04',
    title: 'pyFides',
    displayHeadline: 'Agents buy from agents. The money waits for proof.',
    category: 'a2a fiduciary escrow · Google AP2 & PayPal',
    tagline: 'Autonomous A2A Fiduciary Escrow for Agentic Commerce on AP2 & PayPal',
    shortSummary: 'Autonomous agent-to-agent fiduciary escrow built on Google’s AP2 protocol and PayPal—placing agent funds on a PayPal hold and releasing settlement only on SHA-256 delivery proof.',
    context: 'Four-agent fiduciary commerce layer (Principal, Buyer, Oracle, Seller) built on Google AP2 and PayPal Orders v2 / PYUSD',
    highlight: 'Signed 24-hour AP2 spending mandates, PayPal Orders v2 authorization holds, SHA-256 verification oracle, and dual-rail PYUSD settlement',
    architectureDetails: [
      'Four-agent fiduciary hold architecture (Principal, Buyer, Oracle, Seller) enforcing cryptographically signed Google AP2 checkout and payment mandates with 24-hour spending caps.',
      'Places autonomous buyer funds on a PayPal Orders v2 authorization hold and triggers capture only after the deliverable SHA-256 verification oracle confirms cryptographic proof of delivery.',
      'Dual-rail settlement engine supporting PayPal Orders v2 and PYUSD stablecoin micro-settlement with real-time pipeline latency telemetry and SLA timeout auto-refund protection.',
      'Full Treasury & Settlement Ledger dashboard featuring AG Charts volume analytics, live audit streams, downloadable mandate JSON proofs, and official PayPal settlement receipts.'
    ],
    techStack: ['Google AP2 Protocol', 'PayPal Orders v2', 'PYUSD', 'Python', 'SHA-256 Oracle', 'A2A Commerce', 'React', 'AG Charts'],
    badges: [
      { label: 'Live Console', type: 'live', url: 'https://py-fides.onrender.com/' },
      { label: 'Google AP2 + PayPal', type: 'agent' }
    ],
    metrics: [
      { label: 'settlement', value: '100% AP2 Verified' },
      { label: 'rails', value: 'PayPal + PYUSD' },
      { label: 'verification', value: 'SHA-256 Oracle' }
    ],
    liveUrl: 'https://py-fides.onrender.com/',
    githubUrl: 'https://github.com/dayveedd/py-fides',
    images: [
      '/assets/images/pyfides1.png',
      '/assets/images/pyfides2.png',
      '/assets/images/pyfides3.png',
      '/assets/images/pyfides4.png'
    ],
    featured: true,
    cardTheme: {
      bg: '#002473',
      bgEnd: '#00123D',
      accent: '#FDE68A',
      surfaceTint: 'rgba(255, 255, 255, 0.12)',
      textMode: 'light',
      trustedBg: '#EDF3FF',
      trustedText: 'dark'
    }
  },
  {
    id: 'papyr',
    number: '05',
    title: 'Papyr',
    displayHeadline: 'Subscription clarity parsed on-device in 420ms.',
    category: 'ai receipt tracking · SwiftUI',
    tagline: 'Intelligent Subscription & Recurring Spend Intelligence',
    shortSummary: 'App Store live (4.9 ★). On-device VisionKit OCR & CoreML pipeline with SQLite + CRDT offline-first sync and tactile Neo-editorial spend cards.',
    context: 'Subscription tracking application with AI receipt scanning',
    highlight: 'AI receipt processing with on-device VisionKit and zero-latency parsing under 420ms',
    architectureDetails: [
      'Multi-modal pipeline pairing CoreML OCR on-device parsing with serverless LLM token-extraction to process physical & digital receipts in under 420ms.',
      'Offline-first synchronization layer using SQLite + CRDTs ensuring real-time budget forecasting across multiple iOS devices without conflict.',
      'SwiftUI declarative UI architecture with custom Metal shaders for subtle interactive card fluid dynamics and Apple Wallet pass exports.'
    ],
    techStack: ['Swift', 'SwiftUI', 'VisionKit', 'CoreML', 'StoreKit 2', 'CloudKit', 'FastAPI'],
    badges: [
      { label: 'App Store Live', type: 'app-store', url: 'https://apps.apple.com/app/papyr-subscription-tracker/id6797100760' },
      { label: '4.9 ★ Rating', type: 'award' }
    ],
    metrics: [
      { label: 'downloads', value: '< 1000' },
      { label: 'app store rating', value: '4.9 ★' },
      { label: 'ocr accuracy', value: '99.4%' }
    ],
    appStoreUrl: 'https://apps.apple.com/app/papyr-subscription-tracker/id6797100760',
    githubUrl: 'https://github.com/dayveedd/papyr',
    images: [
      '/assets/images/papyr1.png',
      '/assets/images/papyr2.png',
      '/assets/images/papyr3.png',
      '/assets/images/papyr4.png'
    ],
    featured: true,
    cardTheme: {
      bg: '#D95F45',
      bgEnd: '#B2412A',
      accent: '#FDE68A',
      surfaceTint: 'rgba(255, 255, 255, 0.14)',
      textMode: 'light',
      trustedBg: '#FAF3E3',
      trustedText: 'dark'
    }
  },
  {
    id: 'outside',
    number: '06',
    title: 'Outside',
    displayHeadline: 'Daily curiosity rendered at an unthrottled 120 FPS.',
    category: 'habit education · Flutter & Skia',
    tagline: 'Adaptive Micro-Learning & Habit Formation Engine',
    shortSummary: 'App Store live. Multidisciplinary daily micro-lessons powered by spaced-repetition state machines and custom 120 FPS Flutter Skia animations.',
    context: 'Educational mobile app for daily micro-learning',
    highlight: 'Multidisciplinary daily lessons and habit-tracking architecture at 120 FPS',
    architectureDetails: [
      'Spaced repetition memory algorithms built on an ephemeral state machine that dynamically calculates lesson difficulty curves based on user retention velocity.',
      'Custom habit completion ring animations rendered with Flutter Skia engine at an unthrottled 120 FPS on ProMotion screens.',
      'Local-first encrypted persistence with background app refresh tasks that ingest daily micro-curriculums seamlessly without network wait times.'
    ],
    techStack: ['Flutter', 'Dart', 'BLoC Pattern', 'SQLite', 'RevenueCat', 'PushKit'],
    badges: [
      { label: 'App Store Live', type: 'app-store', url: 'https://apple.co/4j0khob' },
      { label: '120 FPS Skia', type: 'live' }
    ],
    metrics: [
      { label: 'downloads', value: '< 1000' },
      { label: 'd30 retention', value: '46%' },
      { label: 'frame rate', value: '120 FPS' }
    ],
    appStoreUrl: 'https://apple.co/4j0khob',
    githubUrl: 'https://github.com/dayveedd/outside',
    images: [
      '/assets/images/outside1.png',
      '/assets/images/outside2.png',
      '/assets/images/outside3.png',
      '/assets/images/outside4.png',
      '/assets/images/outside5.png'
    ],
    featured: true,
    cardTheme: {
      bg: '#1E3578',
      bgEnd: '#122252',
      accent: '#FCD34D',
      surfaceTint: 'rgba(255, 255, 255, 0.12)',
      textMode: 'light',
      trustedBg: '#EDF1FC',
      trustedText: 'dark'
    }
  },
  {
    id: 'vido-vault',
    number: '07',
    title: 'Vido Vault',
    displayHeadline: 'Non-custodial cryptography sealed by hardware biometrics.',
    category: 'web3 vault · Flutter & Web3Auth',
    tagline: 'Non-Custodial Web3 Vault with MFA & Hardware Biometrics',
    shortSummary: 'Engineered with Dart, Web3Auth, Google Authenticator TOTP MFA, BIP-39 seed phrases, and native FaceID/Fingerprint biometric isolation.',
    context: 'Non-custodial cryptographic key vault & Web3 wallet',
    highlight: 'Engineered with Dart, Web3Auth, Google Authenticator MFA, and hardware biometrics (FaceID/Fingerprint)',
    architectureDetails: [
      'Hardware biometric isolation (FaceID & Fingerprint) backed by native iOS LocalAuthentication and Android BiometricPrompt for zero-knowledge transaction signing.',
      'Multi-factor authentication (MFA) layer pairing RFC 6238 TOTP Google Authenticator tokens with on-device cryptographic key fragment derivation.',
      'Web3Auth non-custodial threshold architecture combining social logins with client-side BIP-39 mnemonic seed phrase reconstruction without central custody.'
    ],
    techStack: ['Flutter', 'Dart', 'Web3Auth', 'Google Authenticator MFA', 'Biometrics (FaceID / Fingerprint)', 'BIP-39 Seed Phrases', 'LocalAuthentication'],
    badges: [
      { label: 'Biometrics + MFA', type: 'live' },
      { label: 'Web3Auth Non-Custodial', type: 'award' }
    ],
    metrics: [
      { label: 'mfa layer', value: 'Google Auth' },
      { label: 'biometrics', value: 'FaceID / Touch' },
      { label: 'key protocol', value: 'Web3Auth + BIP-39' }
    ],
    githubUrl: 'https://github.com/dayveedd/vido-vault',
    images: [
      '/assets/images/vido1.png',
      '/assets/images/vido2.png',
      '/assets/images/vido3.png',
      '/assets/images/vido4.png'
    ],
    featured: true,
    cardTheme: {
      bg: '#2A1454',
      bgEnd: '#14082C',
      accent: '#C084FC',
      surfaceTint: 'rgba(255, 255, 255, 0.10)',
      textMode: 'light',
      trustedBg: '#1C142B',
      trustedText: 'light'
    }
  },
  {
    id: 'trailwire',
    number: '08',
    title: 'Trailwire',
    displayHeadline: 'Sub-meter wilderness GPS with 64% less battery drain.',
    category: 'topographic gps · Swift & CoreLocation',
    tagline: 'Sub-Meter Topographic GPS Tracker & Offline BLE Mesh',
    shortSummary: 'Sensor-fused CoreLocation & barometer engine throttling GPS dynamically to cut battery drain by 64%, paired with 100% offline vector MBTiles.',
    context: 'Hiking & wilderness GPS tracking app',
    highlight: 'CoreLocation and real-time mapping constraints with 64% battery reduction',
    architectureDetails: [
      'Intelligent sensor fusion coordinating CoreLocation, barometer, and accelerometer to throttle GPS polling dynamically from 1Hz to 0.1Hz based on user motion state, cutting battery consumption by 64%.',
      'Vector tile rendering pipeline with offline MBTiles caching, allowing fluid topographic contours and altitude profiles in zero-connectivity wilderness.',
      'Peer-to-peer Bluetooth Low Energy (BLE) peripheral/central mesh relay for broadcasting SOS pings and beacon coordinates.'
    ],
    techStack: ['Swift', 'CoreLocation', 'MapLibre GL', 'CoreMotion', 'BLE Multipeer', 'Combine'],
    badges: [
      { label: 'CoreLocation Engine', type: 'live' },
      { label: '-64% Battery', type: 'award' }
    ],
    metrics: [
      { label: 'battery saved', value: '-64%' },
      { label: 'offline maps', value: '100% Local' },
      { label: 'location jitter', value: '< 0.8m' }
    ],
    githubUrl: 'https://github.com/dayveedd/trailwire',
    images: [
      '/assets/images/trailwire1.png',
      '/assets/images/trailwire2.png',
      '/assets/images/trailwire3.png'
    ],
    cardTheme: {
      bg: '#134E3A',
      bgEnd: '#0A2F23',
      accent: '#34D399',
      surfaceTint: 'rgba(255, 255, 255, 0.11)',
      textMode: 'light',
      trustedBg: '#E6F6EF',
      trustedText: 'dark'
    }
  },
  {
    id: 'digital-ocean-uploader',
    number: '09',
    title: 'digital_ocean_uploader',
    displayHeadline: 'Pure-Dart S3 & Spaces uploads without the 14MB SDK bloat.',
    category: 'open-source sdk · pub.dev',
    tagline: 'Lightweight Pure-Dart DigitalOcean Spaces REST SDK for Flutter',
    shortSummary: 'Published on pub.dev (up to 78 weekly downloads). Pure-Dart HMAC-SHA256 AWS V4 signer running across all 6 Flutter platforms.',
    context: 'Open-source Flutter package authored by David Sokeye',
    highlight: 'Pure-Dart AWS V4 request signer and direct Spaces uploader eliminating bloated AWS dependencies',
    architectureDetails: [
      'Authored pure Dart cryptographic AWS V4 signature generator (HMAC-SHA256) running seamlessly across iOS, Android, macOS, Linux, Windows, and Web.',
      'Completely eliminates heavy AWS SDK binaries, reducing final Flutter bundle size by up to 14MB while enabling zero-latency chunked uploads.',
      'Designed with dependency-injected mockable http.Client primitives, guaranteeing 100% test coverage and isolated unit testing.'
    ],
    techStack: ['Dart', 'Flutter', 'HMAC-SHA256', 'REST API', 'pub.dev', 'DigitalOcean Spaces'],
    badges: [
      { label: 'pub.dev Verified', type: 'pub', url: 'https://pub.dev/packages/digital_ocean_uploader' },
      { label: 'Pure Dart', type: 'live' }
    ],
    metrics: [
      { label: 'peak weekly downloads', value: '78' },
      { label: 'low weekly downloads', value: '8' },
      { label: 'platforms supported', value: '6 / 6' }
    ],
    liveUrl: 'https://pub.dev/packages/digital_ocean_uploader',
    githubUrl: 'https://github.com/dayveedd',
    images: [
      '/assets/images/pubdev.png'
    ],
    cardTheme: {
      bg: '#0069FF',
      bgEnd: '#0047B3',
      accent: '#BAE6FD',
      surfaceTint: 'rgba(255, 255, 255, 0.14)',
      textMode: 'light',
      trustedBg: '#E8F2FF',
      trustedText: 'dark'
    }
  },
  {
    id: 'auraops',
    number: '10',
    title: 'AuraOps',
    displayHeadline: 'Headless Slack agent with Auth0 human-in-the-loop.',
    category: 'headless slack agent · Auth0 & Supabase',
    tagline: 'Autonomous Headless Slack Agent with Paystack, Supabase & Auth0',
    shortSummary: 'Zero-UI agent living inside Slack—executes Paystack payments, books Google Calendar events, logs to Supabase, and gates approvals via Auth0 HITL.',
    context: 'Autonomous operational agent that lives inside Slack with no UI',
    highlight: 'Makes payments via Paystack, schedules events in Calendar, writes to Supabase, and gets authorization from Auth0 for human-in-the-loop operations',
    architectureDetails: [
      'Zero-UI autonomous agent living entirely inside Slack channels using the Slack Bolt Socket Mode API for conversational triggers and interactive Block Kit modals.',
      'Executes verified payment orders directly via the Paystack API with idempotency keys and multi-currency exchange handling.',
      'Automates appointment scheduling and resource reservation by interfacing with Google Calendar API and computing conflict-free calendar windows.',
      'Persists stateful audit logs, operation transcripts, and multi-tenant metadata in Supabase PostgreSQL with real-time row-level change streams.',
      'Enforces strict Human-in-the-Loop (HITL) guardrails: whenever a payment exceeds safety thresholds, the agent requests cryptographic authorization from Auth0 before proceeding.'
    ],
    techStack: ['Slack Bolt API', 'Paystack API', 'Google Calendar API', 'Supabase', 'Auth0 HITL', 'TypeScript', 'Node.js'],
    badges: [
      { label: 'Lives in Slack', type: 'agent' },
      { label: 'No UI / Headless', type: 'live' },
      { label: 'Auth0 HITL', type: 'award' }
    ],
    metrics: [
      { label: 'slack execution', value: '< 200ms' },
      { label: 'supabase logs', value: '100% Audited' },
      { label: 'hitl auth rate', value: '99.9%' }
    ],
    githubUrl: 'https://github.com/dayveedd/auraOps-ai-agent',
    images: [],
    hasNoUi: true,
    cardTheme: {
      bg: '#4A154B',
      bgEnd: '#2B0A2C',
      accent: '#34D399',
      surfaceTint: 'rgba(255, 255, 255, 0.10)',
      textMode: 'light',
      trustedBg: '#241425',
      trustedText: 'light'
    }
  }
];

export const craftPillars = [
  {
    number: '01',
    title: '120 FPS Fluidity & Tactile Physics',
    tagline: 'Zero-lag gestures on ProMotion displays',
    description: 'A mobile experience should feel like physical glass and paper. Whether engineering custom Metal shaders in SwiftUI, Reanimated worklets in Expo, or tuning Flutter Skia/Impeller pipelines, every transition runs decoupled from business logic.',
    details: ['Impeller / Skia custom rendering', 'Metal & Reanimated fluid physics', 'Sub-millisecond touch tracking']
  },
  {
    number: '02',
    title: 'Local-First & Offline Sovereignty',
    tagline: 'Network is an enhancement, not a dependency',
    description: 'Transient networks should never stall user intent. Systems are built local-first using SQLite, conflict-free CRDT data types, and on-device CoreML/VisionKit extraction—allowing apps to respond instantaneously offline.',
    details: ['Conflict-Free Replicated Data Types', 'Sub-420ms on-device VisionKit OCR', 'Background task queue persistence']
  },
  {
    number: '03',
    title: 'Bare-Metal Security & Sensor Throttling',
    tagline: 'Hardware isolation meets battery conservation',
    description: 'Bridging high-level mobile frameworks directly to native hardware. From Apple Secure Enclave biometric isolation (FaceID/Fingerprint) and Google Authenticator TOTP to sensor-fusion algorithms that cut CoreLocation battery drain by 64%.',
    details: ['Secure Enclave key isolation', 'Google Authenticator MFA', 'Dynamic sensor throttling (-64% battery)']
  },
  {
    number: '04',
    title: 'Zero-Bloat Open-Source Foundations',
    tagline: 'Lightweight pure-Dart architectural primitives',
    description: 'Respecting device memory, download sizes, and compilation speed. Authored digital_ocean_uploader to eliminate heavy multi-megabyte AWS SDKs, implementing pure-Dart HMAC-SHA256 AWS V4 signatures with 100% mockable test harnesses.',
    details: ['14MB+ app bundle size shaved', 'Pure Dart across 6 platforms', '100% mockable client testing']
  }
];
