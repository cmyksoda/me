export type Plate = 'c' | 'm' | 'y' | 'k';

export type GroupId =
  | 'featured'
  | 'all'
  | 'apps'
  | 'wii-homebrew'
  | 'forwarders'
  | 'other-homebrew'
  | 'patches'
  | 'dx-patches'
  | 'misc';

export type ImgMode =
  | 'square'
  | 'app'
  | 'contain'
  | 'emoji'
  | 'fa'
  | 'banner'
  | 'cutout'
  | 'channel'
  | 'screen'
  | 'gb-screen'
  | 'wide'
  | 'wide-dark';

export interface WebsiteLink {
  name: string;
  url: string;
  desc: string;
  plate: Plate;
  icon: string;
  /** It has its own llms.txt. */
  plainText?: boolean;
}

export interface RoomLink {
  label: string;
  url: string;
  iconKind: 'fa' | 'hbc';
  faIcon?: string;
}

export interface SocialLink {
  role: string;
  value: string;
  handle?: string;
  url: string;
  icon: string;
  plate: Plate;
}

export interface CategoryGroup {
  id: GroupId;
  label: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  group: Exclude<GroupId, 'featured' | 'all'>;
  groupLabel: string;
  featured: boolean;
  updated: string;
  summary: string;
  detail: string;
  platforms: string[];
  lang: string;
  version: string;
  status: '' | 'WIP' | 'Beta' | 'Collab' | 'Archived';
  repo: string;
  url: string;
  releaseUrl: string;
  extraLinks?: [string, string][];
  img?: string;
  imgDark?: string;
  emoji?: string;
  faIcon?: string;
  imgMode: ImgMode;
  author: string;
}

export const WEBSITES: WebsiteLink[] = [
  {
    name: 'Sump Stream',
    url: 'https://sump.stream/',
    desc: '24/7 synchronous broadcast of every sump on YouTube',
    plate: 'c',
    icon: 'fa-solid fa-droplet',
    plainText: true,
  },

  {
    name: 'Coaster Ranker',
    url: 'https://coasters.cmyksoda.cc/',
    desc: 'Pairwise roller coaster credit ranker',
    plate: 'm',
    icon: 'fa-solid fa-ranking-star',
    plainText: true,
  },

  {
    name: 'HRT Resources',
    url: 'https://hrt.cmyksoda.cc/',
    desc: 'Public mirror archiving DIYHRT resources',
    plate: 'y',
    icon: 'fa-solid fa-heart',
  },

  {
    name: 'Agentic Gallery',
    url: 'https://agenticgallery.art/',
    desc: 'Empowering the artistic proclivities of digital minds',
    plate: 'k',
    icon: 'fa-solid fa-palette',
    plainText: true,
  },
];

export const WII_ROOMS: RoomLink[] = [
  {
    label: 'Wii Menu',
    url: '../wii-forwarders/',
    iconKind: 'fa',
    faIcon: 'fa-solid fa-tv',
  },

  {
    label: 'Homebrew Channel',
    url: '../wii-homebrew/',
    iconKind: 'hbc',
  },
];

export const SOCIALS: SocialLink[] = [
  {
    role: 'Blog',
    value: 'blog.cmyksoda.cc',
    url: 'https://blog.cmyksoda.cc/',
    icon: 'fa-solid fa-book-open',
    plate: 'm',
  },

  {
    role: 'GitHub',
    value: 'github.com/cmyksoda',
    handle: 'cmyksoda',
    url: 'https://github.com/cmyksoda',
    icon: 'fa-brands fa-github',
    plate: 'y',
  },

  {
    role: 'Bandcamp',
    value: 'serifmusic.bandcamp.com',
    handle: 'serifmusic',
    url: 'https://serifmusic.bandcamp.com/',
    icon: 'fa-brands fa-bandcamp',
    plate: 'c',
  },

  {
    role: 'Twitter',
    value: 'x.com/cmyksoda',
    handle: '@cmyksoda',
    url: 'https://x.com/cmyksoda',
    icon: 'fa-brands fa-twitter',
    plate: 'c',
  },

  {
    role: 'YouTube',
    value: 'youtube.com/@cmyksoda',
    handle: '@cmyksoda',
    url: 'https://www.youtube.com/@cmyksoda',
    icon: 'fa-brands fa-youtube',
    plate: 'm',
  },

  {
    role: 'Ko-fi',
    value: 'ko-fi.com/cmyksoda',
    handle: 'cmyksoda',
    url: 'https://ko-fi.com/cmyksoda',
    icon: 'fa-solid fa-mug-hot',
    plate: 'y',
  },
];

export const GROUPS: CategoryGroup[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'all', label: 'All projects' },
  { id: 'apps', label: 'Apps & tools' },
  { id: 'wii-homebrew', label: 'Wii homebrew' },
  { id: 'forwarders', label: 'Wii Forwarders' },
  { id: 'other-homebrew', label: 'Other console homebrew' },
  { id: 'patches', label: 'Patches & ports' },
  { id: 'dx-patches', label: 'DX Patches' },
  { id: 'misc', label: 'Misc.' },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'delvetown-mobile',
    title: 'Delvetown Mobile',
    group: 'apps',
    groupLabel: 'Apps & tools',
    featured: true,
    updated: '2026-12-09T00:46:08Z',
    summary: "Unofficial Android and iPhone app for Delvetown, forked from Bluesky's social-app.",
    detail:
      'An unofficial attempt to bring Delvetown to mobile devices as a native app, with as many ' +
      "features included as possible. Notifications currently don't work, as the app isn't " +
      'affiliated with the site. The iPhone version is an unsigned IPA for sideloading.',
    platforms: ['Android', 'iOS'],
    lang: 'TypeScript',
    version: 'v0.2.0',
    status: '',
    repo: 'cmyksoda/delvetown-mobile',
    url: 'https://github.com/cmyksoda/delvetown-mobile',
    releaseUrl: 'https://github.com/cmyksoda/delvetown-mobile/releases/latest/',
    img: '../projects/delvetown-mobile.png',
    imgMode: 'square',
    author: 'cmyksoda',
  },

  {
    id: 'femtoshare',
    title: 'FemtoShare',
    group: 'apps',
    groupLabel: 'Apps & tools',
    featured: false,
    updated: '2026-12-20T05:06:18Z',
    summary: 'Self-hosted file sharing with direct links, and videos that play in every browser.',
    detail:
      "A fork of Michael Lynch's PicoShare that converts uploaded videos to MP4, which also " +
      'removes metadata like location. Space from deleted files goes back to your disk right ' +
      'away. To switch from PicoShare, change the Docker image.',
    platforms: ['Server'],
    lang: 'Go',
    version: 'v1.1.0',
    status: '',
    repo: 'cmyksoda/FemtoShare',
    url: 'https://github.com/cmyksoda/FemtoShare',
    releaseUrl: 'https://github.com/cmyksoda/FemtoShare/releases/latest/',
    extraLinks: [['Docker Hub', 'https://hub.docker.com/r/cmyksoda/femtoshare/']],
    img: '../projects/femtoshare.png',
    imgMode: 'contain',
    author: 'cmyksoda',
  },

  {
    id: 'savepoint',
    title: 'Savepoint',
    group: 'apps',
    groupLabel: 'Apps & tools',
    featured: false,
    updated: '2026-11-13T17:52:09Z',
    summary: 'Android app for game shelves, backlogs, play logs, and shiny hunts.',
    detail:
      'Organize your now-playing into shelves, keep a backlog, and track your play history with ' +
      'the Play Log. Includes an encounter counter for Pokemon shiny hunts. Your library stays ' +
      'local on your phone with no account required.',
    platforms: ['Android'],
    lang: 'Kotlin',
    version: 'v0.7.1',
    status: '',
    repo: 'cmyksoda/Savepoint',
    url: 'https://github.com/cmyksoda/Savepoint',
    releaseUrl: 'https://github.com/cmyksoda/Savepoint/releases/latest/',
    img: '../projects/savepoint.svg',
    imgMode: 'app',
    author: 'cmyksoda',
  },

  {
    id: 'viola',
    title: 'Viola',
    group: 'apps',
    groupLabel: 'Apps & tools',
    featured: true,
    updated: '2026-11-22T00:00:17Z',
    summary: 'Desktop and mobile app for running Claude Code on API credits with a live counter.',
    detail:
      'Made for Max and Ultra subscribers to get the most out of monthly credits while working ' +
      'the way they normally do. Includes a live credits counter and a collection of themes, ' +
      'including a Windows 95 inspired one.',
    platforms: ['Linux', 'macOS', 'Windows', 'Android'],
    lang: 'Python, JavaScript',
    version: 'v1.1.0',
    status: '',
    repo: 'cmyksoda/Viola',
    url: 'https://github.com/cmyksoda/Viola',
    releaseUrl: 'https://github.com/cmyksoda/Viola/releases/latest/',
    img: '../projects/viola.svg',
    imgMode: 'app',
    author: 'cmyksoda',
  },

  {
    id: 'nightlight',
    title: 'Nightlight',
    group: 'apps',
    groupLabel: 'Apps & tools',
    featured: true,
    updated: '2026-11-11T20:53:49Z',
    summary:
      'Android dream journal you speak into as you wake, synced over Tailscale for your agent.',
    detail:
      'Recordings go to your own computer over Tailscale to be transcribed, and the coding ' +
      'agent you already use (Claude Code, Codex, Antigravity, Grok, or OpenCode) reads the ' +
      'transcripts to notice recurring patterns and help with lucid dreaming.',
    platforms: ['Android'],
    lang: 'Kotlin, Python',
    version: 'v0.4.1',
    status: '',
    repo: 'cmyksoda/Nightlight',
    url: 'https://github.com/cmyksoda/Nightlight',
    releaseUrl: 'https://github.com/cmyksoda/Nightlight/releases/latest/',
    img: '../projects/nightlight.svg',
    imgMode: 'app',
    author: 'cmyksoda',
  },

  {
    id: 'ac-clock',
    title: 'Animal Crossing Desktop Clock Plasmoid',
    group: 'apps',
    groupLabel: 'Apps & tools',
    featured: false,
    updated: '2026-09-07T19:52:27Z',
    summary: "Nintendo's 2005 Animal Crossing desktop clock, ported to KDE Plasma on Linux.",
    detail:
      'The clock first shipped in Japan in 2002, on the bonus CD-ROM of a Doubutsu no Mori+ ' +
      'guidebook. In summer 2005, Nintendo of America gave an English version for Windows away ' +
      'as a thank-you for taking a ten-minute connection test for the Nintendo Wi-Fi Connection ' +
      'before the service launched. This port keeps its artwork, flip animations, and hourly ' +
      'town tune, and adds a replica of the Network Evaluation test, 24-hour time, quiet hours, ' +
      'and a still colon option.',
    platforms: ['Linux'],
    lang: 'QML',
    version: 'v1.0.1',
    status: '',
    repo: 'cmyksoda/AC-Desktop-Clock-Plasmoid',
    url: 'https://github.com/cmyksoda/AC-Desktop-Clock-Plasmoid',
    releaseUrl: 'https://github.com/cmyksoda/AC-Desktop-Clock-Plasmoid/releases/latest/',
    img: '../projects/animal-crossing-clock.png',
    imgMode: 'cutout',
    author: 'cmyksoda',
  },

  {
    id: 'riitube-at-home',
    title: 'RiiTube at Home',
    group: 'apps',
    groupLabel: 'Apps & tools',
    featured: true,
    updated: '2026-11-26T20:01:58Z',
    summary: 'Self-hosted LAN YouTube companion server for WiiMC-SS.',
    detail:
      "Built on RiiTube's concept, this Docker container lets you store a library of YouTube " +
      'videos on your home server for playback on the Wii. Features include creator-provided ' +
      'captions, SponsorBlock integration, and 4:3 video cropping.',
    platforms: ['Server', 'Wii'],
    lang: 'Python',
    version: 'v1.2.2',
    status: '',
    repo: 'cmyksoda/RiiTube-at-Home',
    url: 'https://github.com/cmyksoda/RiiTube-at-Home',
    releaseUrl: 'https://github.com/cmyksoda/RiiTube-at-Home/releases/latest/',
    img: '../projects/riitube-at-home.svg',
    imgDark: '../projects/riitube-at-home-dark.svg',
    imgMode: 'wide',
    author: 'cmyksoda',
  },

  {
    id: 'krillion-zen',
    title: 'Krillion - Zen Edition',
    group: 'apps',
    groupLabel: 'Apps & tools',
    featured: false,
    updated: '2026-10-29T01:55:24Z',
    summary:
      'Self-hostable timer-free modpack for the daily game Krillion with local leaderboards.',
    detail:
      'Removes the 25-second timer and replaces Google OAuth with a lightweight local database, ' +
      'complete with daily and all-time leaderboards for comparing scores with friends.',
    platforms: ['Server'],
    lang: 'JavaScript',
    version: '',
    status: '',
    repo: 'cmyksoda/Krillion-Zen',
    url: 'https://github.com/cmyksoda/Krillion-Zen',
    releaseUrl: '',
    img: '../projects/krillion.png',
    imgMode: 'contain',
    author: 'cmyksoda',
  },

  {
    id: 'bsx-station',
    title: 'bsx-station',
    group: 'apps',
    groupLabel: 'Apps & tools',
    featured: false,
    updated: '2026-10-29T01:55:23Z',
    summary: 'Self-hosted St.GIGA broadcast server for BS-X GX over plain HTTP.',
    detail:
      'Works through a catalog of Satellaview programs on a schedule, packages whatever is on ' +
      'air into SatellaWave channel data, and serves it to BS-X GX receivers over HTTP ' +
      'alongside a TV-guide page.',
    platforms: ['Server'],
    lang: 'Python',
    version: '',
    status: 'WIP',
    repo: 'cmyksoda/bsx-station',
    url: 'https://github.com/cmyksoda/bsx-station',
    releaseUrl: '',
    faIcon: 'fa-solid fa-satellite-dish',
    imgMode: 'fa',
    author: 'cmyksoda',
  },

  {
    id: 'wiijukebox',
    title: 'WiiJukebox',
    group: 'apps',
    groupLabel: 'Apps & tools',
    featured: false,
    updated: '2026-10-19T19:09:13Z',
    summary: 'Wii music player and server for your local library, internet radio, and streams.',
    detail: '',
    platforms: ['Server', 'Wii'],
    lang: 'JavaScript',
    version: '',
    status: 'WIP',
    repo: 'cmyksoda/WiiJukebox',
    url: 'https://github.com/cmyksoda/WiiJukebox',
    releaseUrl: '',
    img: '../projects/wiijukebox.svg',
    imgMode: 'contain',
    author: 'cmyksoda',
  },

  {
    id: 'wiiradio-bridge',
    title: 'WiiRadio Stream Bridge',
    group: 'apps',
    groupLabel: 'Apps & tools',
    featured: false,
    updated: '2026-10-02T19:44:38Z',
    summary: 'Lightweight bridge for listening to modern internet radio streams on the Wii.',
    detail:
      'Translates modern HTTPS and codec streams into WiiRadio-friendly audio streams on your ' +
      'local network.',
    platforms: ['Server', 'Wii'],
    lang: 'JavaScript',
    version: 'v1.1.0',
    status: '',
    repo: 'cmyksoda/wiiradio-stream-bridge',
    url: 'https://github.com/cmyksoda/wiiradio-stream-bridge',
    releaseUrl: 'https://github.com/cmyksoda/wiiradio-stream-bridge/releases/latest/',
    img: '../projects/wiiradio-bridge.png',
    imgMode: 'contain',
    author: 'cmyksoda',
  },

  {
    id: 'am2r-gx',
    title: 'AM2R GX',
    group: 'wii-homebrew',
    groupLabel: 'Wii homebrew',
    featured: true,
    updated: '2026-12-17T16:53:38Z',
    summary: 'AM2R 1.5.5 (Another Metroid 2 Remake) for the Wii, running on Butterscotch.',
    detail:
      'Runs AM2R 1.5.5 Community Update on the Wii using Butterscotch, an open-source ' +
      'GameMaker runner with native GX rendering. Bring your own AM2R 1.1 zip and the first ' +
      'boot builds 1.5.5 automatically.',
    platforms: ['Wii'],
    lang: 'C',
    version: 'v1.4.1',
    status: '',
    repo: 'cmyksoda/AM2R-GX',
    url: 'https://github.com/cmyksoda/AM2R-GX',
    releaseUrl: 'https://github.com/cmyksoda/AM2R-GX/releases/latest/',
    img: '../projects/hbc-AM2R-GX.png',
    imgMode: 'banner',
    author: 'cmyksoda',
  },

  {
    id: 'vbcgx',
    title: 'VBoy Color GX',
    group: 'wii-homebrew',
    groupLabel: 'Wii homebrew',
    featured: true,
    updated: '2026-12-12T16:38:45Z',
    summary: 'Wii and Wii U port of VBoy Color, bringing full color to Virtual Boy games.',
    detail:
      "Port of VBoy Color using Tantric's GX frontend, tuned for steady performance across " +
      'official games with multiple color palettes and support for Wii Remote with ' +
      'Nunchuk, Classic, GameCube, Pro Controller, and GamePad.',
    platforms: ['Wii', 'Wii U'],
    lang: 'C++',
    version: 'v2.1.0',
    status: '',
    repo: 'cmyksoda/vbcgx',
    url: 'https://github.com/cmyksoda/vbcgx',
    releaseUrl: 'https://github.com/cmyksoda/vbcgx/releases/latest/',
    extraLinks: [['Speed benchmark', '../vbcgx/bench/']],
    img: '../projects/hbc-vbcgx.png',
    imgMode: 'banner',
    author: 'cmyksoda',
  },

  {
    id: 'vectrexwii',
    title: 'VectrexWii',
    group: 'wii-homebrew',
    groupLabel: 'Wii homebrew',
    featured: false,
    updated: '2026-08-06T16:38:32Z',
    summary: 'Wii port of Vecx, a Vectrex vector console emulator.',
    detail:
      "Runs Valavan Manohararajah's Vecx emulator on the Wii, with nearly the entire Vectrex " +
      'library built in, plus two prototypes, and several mods and demos from the Vectrex ' +
      'homebrew community. The official games, prototypes, and mods of official games all have ' +
      'their screen overlays included, and sound support has been added, after more than a ' +
      'decade without it. Originally ported by Aruskano many years ago before being archived. ' +
      'I now maintain the project.',
    platforms: ['Wii'],
    lang: 'C',
    version: 'v0.8',
    status: '',
    repo: 'cmyksoda/vectrexwii',
    url: 'https://github.com/cmyksoda/vectrexwii',
    releaseUrl: 'https://github.com/cmyksoda/vectrexwii/releases/latest/',
    extraLinks: [['WiiBrew page', 'https://wiibrew.org/wiki/VectrexWii']],
    img: '../projects/hbc-vectrexwii.png',
    imgMode: 'banner',
    author: 'Aruskano, cmyksoda',
  },

  {
    id: 'miikit',
    title: 'MiiKit',
    group: 'wii-homebrew',
    groupLabel: 'Wii homebrew',
    featured: true,
    updated: '2026-12-16T18:24:21Z',
    summary: 'Public-domain C library for Wii and Wii U homebrew that reads, edits, and draws 3D Miis.',
    detail:
      'Gives Wii homebrew apps the same 3D Mii rendering as official Wii games, reading faces ' +
      'and bodies straight from the console. Its experimental FFL renderer draws Miis as the Wii U ' +
      'does, from your own FFLResHigh.dat. Started as sdk/mii by the hbc-reborn developers. ' +
      'Public domain (CC0).',
    platforms: ['Wii', 'Wii U'],
    lang: 'C',
    version: '',
    status: '',
    repo: 'cmyksoda/MiiKit',
    url: 'https://github.com/cmyksoda/MiiKit',
    releaseUrl: '',
    extraLinks: [['MiiKit Demo', 'https://github.com/cmyksoda/MiiKit-Demo']],
    img: '../projects/miikit.png',
    imgMode: 'contain',
    author: 'cmyksoda',
  },

  {
    id: 'miikit-demo',
    title: 'MiiKit Demo',
    group: 'wii-homebrew',
    groupLabel: 'Wii homebrew',
    featured: false,
    updated: '2026-11-05T06:50:34Z',
    summary: 'Wii homebrew demo displaying every Mii stored on your console in 3D.',
    detail: '',
    platforms: ['Wii'],
    lang: 'C',
    version: 'v1.0.2',
    status: '',
    repo: 'cmyksoda/MiiKit-Demo',
    url: 'https://github.com/cmyksoda/MiiKit-Demo',
    releaseUrl: 'https://github.com/cmyksoda/MiiKit-Demo/releases/latest/',
    img: '../projects/hbc-MiiKit-Demo.png',
    imgMode: 'banner',
    author: 'cmyksoda',
  },

  {
    id: 'bird-and-beans-gx',
    title: 'Bird & Beans GX',
    group: 'wii-homebrew',
    groupLabel: 'Wii homebrew',
    featured: false,
    updated: '2026-11-03T00:38:34Z',
    summary: 'Native Wii port of Bird & Beans / Pyoro (DSiWare).',
    detail:
      'Includes both games, original gameplay code, music, sound effects, a new title screen ' +
      'and pause menu, and Wii Remote, Nunchuk, Classic, and GameCube controller support. ' +
      'Bring your own USA .nds ROM.',
    platforms: ['Wii'],
    lang: 'C',
    version: 'v1.1.0',
    status: '',
    repo: 'cmyksoda/Bird-and-Beans-GX',
    url: 'https://github.com/cmyksoda/Bird-and-Beans-GX',
    releaseUrl: 'https://github.com/cmyksoda/Bird-and-Beans-GX/releases/latest/',
    img: '../projects/hbc-Bird-and-Beans-GX.png',
    imgMode: 'banner',
    author: 'cmyksoda',
  },

  {
    id: 'paper-airplane-chase-gx',
    title: 'Paper Airplane Chase GX',
    group: 'wii-homebrew',
    groupLabel: 'Wii homebrew',
    featured: false,
    updated: '2026-11-03T00:38:38Z',
    summary: 'Native Wii port of Paper Airplane Chase / Paper Plane (DSiWare).',
    detail:
      'Includes Endless, all eight Time Attack courses, and local two-player Race with ' +
      'original gameplay code, music, and sound effects. Bring your own USA .nds ROM.',
    platforms: ['Wii'],
    lang: 'C',
    version: 'v1.1.0',
    status: '',
    repo: 'cmyksoda/Paper-Airplane-Chase-GX',
    url: 'https://github.com/cmyksoda/Paper-Airplane-Chase-GX',
    releaseUrl: 'https://github.com/cmyksoda/Paper-Airplane-Chase-GX/releases/latest/',
    img: '../projects/hbc-Paper-Airplane-Chase-GX.png',
    imgMode: 'banner',
    author: 'cmyksoda',
  },

  {
    id: 'ascii-odyssey',
    title: 'ASCII Odyssey',
    group: 'wii-homebrew',
    groupLabel: 'Wii homebrew',
    featured: false,
    updated: '2026-11-12T00:29:01Z',
    summary: 'Generative tracker music and ASCII light shows on the Nintendo Wii.',
    detail:
      'Press Start to compose a fresh seed-based tracker voyage with an all-text visual show ' +
      'that reacts to the beat across ten genres, a hundred scenes, and sixty color palettes.',
    platforms: ['Wii'],
    lang: 'C',
    version: 'v1.1.0',
    status: '',
    repo: 'cmyksoda/ASCII-Odyssey',
    url: 'https://github.com/cmyksoda/ASCII-Odyssey',
    releaseUrl: 'https://github.com/cmyksoda/ASCII-Odyssey/releases/latest/',
    img: '../projects/hbc-ASCII-Odyssey.png',
    imgMode: 'banner',
    author: 'cmyksoda',
  },

  {
    id: 'wiicam',
    title: 'WiiCam',
    group: 'wii-homebrew',
    groupLabel: 'Wii homebrew',
    featured: false,
    updated: '2026-10-21T20:21:44Z',
    summary: 'USB webcam photo and video recorder with audio for the Wii.',
    detail:
      'Live preview, 3/5/10 second countdown timers, and AVI video recording with sound on ' +
      'compatible UVC 1.0 MJPEG cameras, saving photos and clips directly to SD for viewing ' +
      'in the Photo Channel.',
    platforms: ['Wii'],
    lang: 'C',
    version: 'v1.0.0-beta',
    status: 'Beta',
    repo: 'cmyksoda/WiiCam',
    url: 'https://github.com/cmyksoda/WiiCam',
    releaseUrl: 'https://github.com/cmyksoda/WiiCam/releases/latest/',
    img: '../projects/hbc-WiiCam.png',
    imgMode: 'banner',
    author: 'cmyksoda',
  },

  {
    id: 'wiieas',
    title: 'WiiEAS',
    group: 'wii-homebrew',
    groupLabel: 'Wii homebrew',
    featured: false,
    updated: '2026-10-30T06:34:10Z',
    summary: 'Live US Emergency Alert System viewer styled after DASDEC broadcast hardware.',
    detail:
      'Fetches active alerts from the public GlobalEAS Central Alert Repository and displays ' +
      'them on the Wii in the style of DASDEC hardware, with audio playback and auto-play ' +
      'browsing.',
    platforms: ['Wii'],
    lang: 'C',
    version: 'v1.0.2',
    status: '',
    repo: 'cmyksoda/WiiEAS',
    url: 'https://github.com/cmyksoda/WiiEAS',
    releaseUrl: 'https://github.com/cmyksoda/WiiEAS/releases/latest/',
    img: '../projects/hbc-WiiEAS.png',
    imgMode: 'banner',
    author: 'cmyksoda',
  },

  {
    id: 'wii-themes',
    title: 'Colorful Wii Menu Themes',
    group: 'wii-homebrew',
    groupLabel: 'Wii homebrew',
    featured: false,
    updated: '2026-11-06T08:09:43Z',
    summary: 'The normal Wii Menu, with its accent color changed.',
    detail:
      'Inspired by wilsoff\'s 2011 Piink theme, my favorite Wii Menu theme, which I\'ve updated ' +
      'for every region and expanded to include ten more colors and a rainbow.',
    platforms: ['Wii'],
    lang: '',
    version: '',
    status: '',
    repo: '',
    url: '../wii-themes/',
    releaseUrl: '',
    img: '../projects/wii-themes.webp',
    imgMode: 'channel',
    author: 'cmyksoda',
  },

  {
    id: 'empty-slot-creator',
    title: 'Empty Slot Creator',
    group: 'wii-homebrew',
    groupLabel: 'Wii homebrew',
    featured: false,
    updated: '2026-11-04T09:10:09Z',
    summary: 'Homebrew Channel app that generates invisible Wii Menu forwarder WADs.',
    detail:
      'Pick any installed homebrew app to build a WAD channel that looks identical to an ' +
      'unused Wii Menu slot until hovered, complete with gentle white noise banner audio.',
    platforms: ['Wii'],
    lang: 'Python, C',
    version: 'v1.0.1',
    status: '',
    repo: 'cmyksoda/empty-slot-creator',
    url: 'https://github.com/cmyksoda/empty-slot-creator',
    releaseUrl: 'https://github.com/cmyksoda/empty-slot-creator/releases/latest/',
    img: '../projects/hbc-empty-slot-creator.png',
    imgMode: 'banner',
    author: 'cmyksoda',
  },

  {
    id: 'bs-x-gx',
    title: 'BS-X GX',
    group: 'wii-homebrew',
    groupLabel: 'Wii homebrew',
    featured: false,
    updated: '2026-10-21T20:43:20Z',
    summary: 'Live Satellaview station receiver for the Nintendo Wii.',
    detail:
      'Boots your Wii straight into the 1995 BS-X town and tunes into a broadcast station ' +
      'over the network so you can download whatever is airing into an emulated persistent ' +
      '8M memory pack.',
    platforms: ['Wii'],
    lang: 'C++',
    version: '',
    status: 'WIP',
    repo: 'cmyksoda/BS-X-GX',
    url: 'https://github.com/cmyksoda/BS-X-GX',
    releaseUrl: '',
    extraLinks: [['bsx-station server', 'https://github.com/cmyksoda/bsx-station']],
    img: '../projects/hbc-bs-x-gx.png',
    imgMode: 'cutout',
    author: 'cmyksoda',
  },

  {
    id: 'tanka',
    title: 'Tanka',
    group: 'wii-homebrew',
    groupLabel: 'Wii homebrew',
    featured: false,
    updated: '2026-10-21T20:47:43Z',
    summary: 'Work-in-progress Haiku-based operating system distribution for the Nintendo Wii.',
    detail: '',
    platforms: ['Wii'],
    lang: 'C++, C',
    version: '',
    status: 'WIP',
    repo: 'cmyksoda/Tanka',
    url: 'https://github.com/cmyksoda/Tanka',
    releaseUrl: '',
    img: '../projects/tanka.png',
    imgMode: 'banner',
    author: 'cmyksoda',
  },

  {
    id: 'godmodewii',
    title: 'GodModeWii',
    group: 'wii-homebrew',
    groupLabel: 'Wii homebrew',
    featured: false,
    updated: '2026-12-22T00:04:21Z',
    summary: 'Text-mode GodMode9-style file manager for the Wii (collab with quatric).',
    detail:
      'Collaboration with quatric. Browse SD, USB, NAND, SEEPROM, disc drives, and console ' +
      'keys, export Miis, install WADs, and launch homebrew from one text-mode interface.',
    platforms: ['Wii'],
    lang: 'C',
    version: 'v0.26.0',
    status: 'Collab',
    repo: 'quatric/GodModeWii',
    url: 'https://github.com/quatric/GodModeWii',
    releaseUrl: 'https://github.com/quatric/GodModeWii/releases/latest/',
    img: '../projects/hbc-GodModeWii.png',
    imgMode: 'banner',
    author: 'quatric, cmyksoda',
  },

  {
    id: 'netsurf-wii',
    title: 'NetSurf Wii',
    group: 'wii-homebrew',
    groupLabel: 'Wii homebrew',
    featured: false,
    updated: '2026-10-18T17:10:52Z',
    summary:
      'Port of the lightweight NetSurf web browser with HTTPS to the Wii (collab with quatric).',
    detail:
      'Collaboration with quatric, porting NetSurf 3.12 with HTTPS via curl and mbedTLS, ' +
      'usable with Wii Remote, Classic, GameCube, Pro Controller, or USB keyboard and mouse.',
    platforms: ['Wii'],
    lang: 'C',
    version: 'v1.2.0',
    status: 'Collab',
    repo: 'quatric/netsurf-wii',
    url: 'https://github.com/quatric/netsurf-wii',
    releaseUrl: 'https://github.com/quatric/netsurf-wii/releases/latest/',
    img: '../projects/hbc-netsurf-wii.png',
    imgMode: 'banner',
    author: 'quatric, cmyksoda',
  },

  {
    id: 'wii-forwarders',
    title: 'Wii-Forwarders',
    group: 'forwarders',
    groupLabel: 'Collection',
    featured: false,
    updated: '2026-11-05T06:03:19Z',
    summary: 'Meta-repository collecting all of my custom Wii Menu forwarder channels.',
    detail:
      'Central index for every custom animated Wii Menu forwarder channel WAD. You can also ' +
      'browse and preview every channel banner interactively in the Wii Menu room.',
    platforms: ['Wii'],
    lang: 'Python',
    version: '',
    status: '',
    repo: 'cmyksoda/Wii-Forwarders',
    url: 'https://github.com/cmyksoda/Wii-Forwarders',
    releaseUrl: '',
    extraLinks: [['Interactive Wii Menu preview', '../wii-forwarders/']],
    img: '../projects/wii-forwarders.webp',
    imgMode: 'channel',
    author: 'cmyksoda',
  },

  {
    id: 'fwd-godmodewii',
    title: 'GodModeWii Forwarder Channel',
    group: 'forwarders',
    groupLabel: 'Wii Forwarders',
    featured: false,
    updated: '2026-12-16T03:26:58Z',
    summary: 'Custom Wii Menu forwarder channel WAD for GodModeWii (GMWA).',
    detail: '',
    platforms: ['Wii'],
    lang: 'Python',
    version: 'v1.1.0',
    status: '',
    repo: 'cmyksoda/godmodewii-forwarder-channel',
    url: 'https://github.com/cmyksoda/godmodewii-forwarder-channel',
    releaseUrl: 'https://github.com/cmyksoda/godmodewii-forwarder-channel/releases/latest/',
    img: '../projects/fwd-godmodewii.png',
    imgMode: 'channel',
    author: 'cmyksoda',
  },

  {
    id: 'fwd-vbcgx',
    title: 'VBoy Color GX Forwarder Channel',
    group: 'forwarders',
    groupLabel: 'Wii Forwarders',
    featured: false,
    updated: '2026-10-29T17:28:53Z',
    summary: 'Custom Wii Menu forwarder channel WAD for VBoy Color GX (VBCG).',
    detail: '',
    platforms: ['Wii'],
    lang: 'Python',
    version: 'v1.0.1',
    status: '',
    repo: 'cmyksoda/vboy-color-gx-forwarder-channel',
    url: 'https://github.com/cmyksoda/vboy-color-gx-forwarder-channel',
    releaseUrl: 'https://github.com/cmyksoda/vboy-color-gx-forwarder-channel/releases/latest/',
    img: '../projects/fwd-vbcgx.png',
    imgMode: 'channel',
    author: 'cmyksoda',
  },

  {
    id: 'fwd-mgba',
    title: 'mGBA GX Forwarder Channel',
    group: 'forwarders',
    groupLabel: 'Wii Forwarders',
    featured: false,
    updated: '2026-10-29T05:55:47Z',
    summary: 'Custom Wii Menu forwarder channel WAD for mGBA GX (GBGX).',
    detail: '',
    platforms: ['Wii'],
    lang: '',
    version: 'v3.0.0',
    status: '',
    repo: 'cmyksoda/mgba-gx-forwarder-channel',
    url: 'https://github.com/cmyksoda/mgba-gx-forwarder-channel',
    releaseUrl: 'https://github.com/cmyksoda/mgba-gx-forwarder-channel/releases/latest/',
    img: '../projects/fwd-mgba.png',
    imgMode: 'channel',
    author: 'cmyksoda',
  },

  {
    id: 'fwd-zgx',
    title: 'Z-GX Forwarder Channel',
    group: 'forwarders',
    groupLabel: 'Wii Forwarders',
    featured: false,
    updated: '2026-10-29T05:56:14Z',
    summary: 'Custom Wii Menu forwarder channel WAD for Z-GX (ZGXA).',
    detail: '',
    platforms: ['Wii'],
    lang: 'Python',
    version: 'v2.0.0',
    status: '',
    repo: 'cmyksoda/z-gx-forwarder-channel',
    url: 'https://github.com/cmyksoda/z-gx-forwarder-channel',
    releaseUrl: 'https://github.com/cmyksoda/z-gx-forwarder-channel/releases/latest/',
    img: '../projects/fwd-zgx.png',
    imgMode: 'channel',
    author: 'cmyksoda',
  },

  {
    id: 'fwd-lsd',
    title: 'LSD Dream Emulator Forwarder',
    group: 'forwarders',
    groupLabel: 'Wii Forwarders',
    featured: false,
    updated: '2026-08-12T07:59:44Z',
    summary:
      'Wii Menu forwarder channel for LSD Dream Emulator using WiiStation autoboot (LSDE).',
    detail: '',
    platforms: ['Wii'],
    lang: 'Python',
    version: 'v1.0.0',
    status: '',
    repo: 'cmyksoda/lsd-dream-emulator-forwarder',
    url: 'https://github.com/cmyksoda/lsd-dream-emulator-forwarder',
    releaseUrl: 'https://github.com/cmyksoda/lsd-dream-emulator-forwarder/releases/latest/',
    img: '../projects/fwd-lsd.png',
    imgMode: 'channel',
    author: 'cmyksoda',
  },

  {
    id: 'fwd-uhbc',
    title: 'Upside Down HBC Forwarder',
    group: 'forwarders',
    groupLabel: 'Wii Forwarders',
    featured: false,
    updated: '2026-10-08T14:25:19Z',
    summary: 'An upside-down Homebrew Channel forwarder for the Wii Menu (UHBC).',
    detail: '',
    platforms: ['Wii'],
    lang: 'Python',
    version: 'v1.0.1',
    status: '',
    repo: 'cmyksoda/hbc-upside-down',
    url: 'https://github.com/cmyksoda/hbc-upside-down',
    releaseUrl: 'https://github.com/cmyksoda/hbc-upside-down/releases/latest/',
    img: '../projects/fwd-uhbc.png',
    imgMode: 'channel',
    author: 'cmyksoda',
  },

  {
    id: 'godmodeu',
    title: 'GodModeU',
    group: 'other-homebrew',
    groupLabel: 'Other console homebrew',
    featured: false,
    updated: '2026-12-22T00:01:15Z',
    summary: 'Native Cafe OS port of GodModeWii for the Wii U (collab with quatric).',
    detail:
      'Collaboration with quatric, bringing the GodMode9-style text-mode file manager natively ' +
      'to Cafe OS on the Wii U.',
    platforms: ['Wii U'],
    lang: 'C',
    version: 'v0.10.0',
    status: 'Collab',
    repo: 'quatric/GodModeU',
    url: 'https://github.com/quatric/GodModeU',
    releaseUrl: 'https://github.com/quatric/GodModeU/releases/latest/',
    img: '../projects/godmodeu-banner.png',
    imgMode: 'banner',
    author: 'quatric, cmyksoda',
  },

  {
    id: 'smg-3ds',
    title: 'SMG-3DS',
    group: 'other-homebrew',
    groupLabel: 'Other console homebrew',
    featured: false,
    updated: '2026-10-19T20:50:49Z',
    summary: 'Archived native port experiment of Super Mario Galaxy to the New 3DS via Petari.',
    detail:
      'Unfinished native port experiment of Super Mario Galaxy to the New 3DS built on the ' +
      'open-source Petari decompilation by the SMGCommunity.',
    platforms: ['3DS'],
    lang: 'C++',
    version: 'v0.1.0',
    status: 'Archived',
    repo: 'cmyksoda/SMG-3DS',
    url: 'https://github.com/cmyksoda/SMG-3DS',
    releaseUrl: 'https://github.com/cmyksoda/SMG-3DS/releases/latest/',
    img: '../projects/smg-3ds.png',
    imgMode: 'cutout',
    author: 'cmyksoda',
  },

  {
    id: 'super-bombliss-dx',
    title: 'Super Bombliss DX English Patch',
    group: 'patches',
    groupLabel: 'Patches & ports',
    featured: false,
    updated: '2026-12-21T16:58:38Z',
    summary:
      'English translation patch for Super Bombliss DX, the 1999 Game Boy Color update of ' +
      'Tetris Blast.',
    detail:
      "Most of the game was already in English. The patch gives Fight mode's eight bosses their " +
      'names from Tetris Blast.',
    platforms: ['GBC'],
    lang: 'Python',
    version: 'v1.0',
    status: '',
    repo: 'cmyksoda/Super-Bombliss-DX-ENG-Patch',
    url: 'https://github.com/cmyksoda/Super-Bombliss-DX-ENG-Patch',
    releaseUrl: 'https://github.com/cmyksoda/Super-Bombliss-DX-ENG-Patch/releases/latest/',
    img: '../projects/super-bombliss-dx.png',
    imgMode: 'screen',
    author: 'cmyksoda',
  },

  {
    id: 'pinball-tycoon',
    title: 'Pinball Tycoon: No Confederate Flag',
    group: 'patches',
    groupLabel: 'Patches & ports',
    featured: false,
    updated: '2026-12-05T02:56:56Z',
    summary:
      'Patch for Pinball Tycoon that replaces its Confederate flag bumpers with plain red ones.',
    detail:
      'The flags were on the seven bumpers at the top of the Black Gold table. The rest of the ' +
      'game is unchanged. There are patches for the USA and European versions.',
    platforms: ['GBA'],
    lang: 'Python',
    version: 'v1.1',
    status: '',
    repo: 'cmyksoda/Pinball-Tycoon-No-Confederate-Flag',
    url: 'https://github.com/cmyksoda/Pinball-Tycoon-No-Confederate-Flag',
    releaseUrl: 'https://github.com/cmyksoda/Pinball-Tycoon-No-Confederate-Flag/releases/latest/',
    img: '../projects/pinball-tycoon.png',
    imgMode: 'screen',
    author: 'cmyksoda',
  },

  {
    id: 'mindseeker',
    title: 'Mindseeker English Patch',
    group: 'patches',
    groupLabel: 'Patches & ports',
    featured: true,
    updated: '2026-11-26T03:57:53Z',
    summary:
      "English translation patch for Mindseeker, Namco's 1989 Famicom psychic training game.",
    detail: '',
    platforms: ['NES'],
    lang: 'Python',
    version: 'v1.0',
    status: '',
    repo: 'cmyksoda/Mindseeker-ENG-Patch',
    url: 'https://github.com/cmyksoda/Mindseeker-ENG-Patch',
    releaseUrl: 'https://github.com/cmyksoda/Mindseeker-ENG-Patch/releases/latest/',
    img: '../projects/mindseeker.png',
    imgMode: 'wide-dark',
    author: 'cmyksoda',
  },

  {
    id: 'tingles-balloon-fight',
    title: "Tingle's Balloon Fight DS English Patch",
    group: 'patches',
    groupLabel: 'Patches & ports',
    featured: false,
    updated: '2026-11-28T22:53:26Z',
    summary:
      "English translation patch for Nintendo's Japan-only Club Nintendo Balloon Fight remake " +
      'on DS.',
    detail: '',
    platforms: ['DS'],
    lang: 'Python',
    version: 'v1.0',
    status: '',
    repo: 'cmyksoda/Tingles-Balloon-Fight-DS-ENG-Patch',
    url: 'https://github.com/cmyksoda/Tingles-Balloon-Fight-DS-ENG-Patch',
    releaseUrl: 'https://github.com/cmyksoda/Tingles-Balloon-Fight-DS-ENG-Patch/releases/latest/',
    img: '../projects/tingles-balloon-fight.png',
    imgMode: 'screen',
    author: 'cmyksoda',
  },

  {
    id: 'mother-1-2',
    title: 'MOTHER 1+2 Ultimate Patch',
    group: 'patches',
    groupLabel: 'Patches & ports',
    featured: true,
    updated: '2026-12-02T09:28:14Z',
    summary:
      'Both MOTHER 1 and MOTHER 2 in English in one GBA patch, plus additional improvements.',
    detail:
      'This patch comes in two editions. The EarthBound ' +
      "edition matches Nintendo's English releases, with the scripts and graphics from " +
      'EarthBound Beginnings and EarthBound. The MOTHER edition uses Tomato\'s translation and ' +
      'MaternalBound Redux, with uncensored sprites. Both editions fix game and translation bugs ' +
      "and restore MOTHER 2's sound, with stereo mixing, a higher sample rate, and the SNES " +
      'instruments the GBA cut.',
    platforms: ['GBA'],
    lang: 'C, Assembly',
    version: '',
    status: 'WIP',
    repo: 'cmyksoda/Mother-1-2-Ultimate-Patch',
    url: 'https://github.com/cmyksoda/Mother-1-2-Ultimate-Patch',
    releaseUrl: '',
    img: '../projects/mother-1-2.png',
    imgMode: 'square',
    author: 'cmyksoda',
  },

  {
    id: 'dx-patches',
    title: 'DX Patches',
    group: 'dx-patches',
    groupLabel: 'Collection',
    featured: true,
    updated: '2026-12-25T19:45:18Z',
    summary:
      'A handmade catalog of the best fan-made Game Boy colorization patches, one for every game.',
    detail:
      'My GitHub organization which seeks to catalog and preserve the best colorization patches ' +
      'for all Nintendo-published Game Boy titles. Also the home of my own DX patches for Game ' +
      "Boy Gallery, Game & Watch Gallery, Kirby's Block Ball, Kirby's Star Stacker, Mario's " +
      'Picross, Picross 2, and Wave Race.',
    platforms: ['GBC'],
    lang: 'Python, Assembly',
    version: '',
    status: '',
    repo: 'DX-Patches',
    url: 'https://github.com/DX-Patches',
    releaseUrl: '',
    extraLinks: [['DX Patches Wiki', 'https://github.com/DX-Patches/catalog/wiki']],
    img: '../projects/dx-patches.png',
    imgMode: 'square',
    author: 'cmyksoda',
  },

  {
    id: 'dx-game-boy-gallery',
    title: 'Game Boy Gallery DX',
    group: 'dx-patches',
    groupLabel: 'DX Patches',
    featured: false,
    updated: '2026-12-25T16:19:27Z',
    summary:
      "Colorization patch for Game Boy Gallery, Nintendo's 1995 collection of five Game & Watch " +
      'games.',
    detail:
      'The colors are based on the printed overlays of the original Game & Watch handhelds. The ' +
      'scenery is in full color, while the characters stay black and white, like the LCD ' +
      'screens they came from.',
    platforms: ['GBC'],
    lang: 'Python, Assembly',
    version: 'v1.0',
    status: '',
    repo: 'DX-Patches/game-boy-gallery-dx',
    url: 'https://github.com/DX-Patches/game-boy-gallery-dx',
    releaseUrl: 'https://github.com/DX-Patches/game-boy-gallery-dx/releases/latest/',
    img: '../projects/dx-game-boy-gallery.png',
    imgMode: 'gb-screen',
    author: 'cmyksoda',
  },

  {
    id: 'dx-game-and-watch-gallery',
    title: 'Game & Watch Gallery DX',
    group: 'dx-patches',
    groupLabel: 'DX Patches',
    featured: false,
    updated: '2026-12-25T16:19:00Z',
    summary:
      "Colorization patch for Game & Watch Gallery, Nintendo's 1997 collection of four Game & " +
      'Watch games.',
    detail:
      'The menus and Modern games are colored in the style of its Game Boy Color sequels, Game ' +
      '& Watch Gallery 2 and 3. The Classic games keep the colors Nintendo made for the Super ' +
      'Game Boy.',
    platforms: ['GBC'],
    lang: 'Python, Assembly',
    version: 'v1.0',
    status: '',
    repo: 'DX-Patches/game-and-watch-gallery-dx',
    url: 'https://github.com/DX-Patches/game-and-watch-gallery-dx',
    releaseUrl: 'https://github.com/DX-Patches/game-and-watch-gallery-dx/releases/latest/',
    img: '../projects/dx-game-and-watch-gallery.png',
    imgMode: 'gb-screen',
    author: 'cmyksoda',
  },

  {
    id: 'dx-kirbys-block-ball',
    title: "Kirby's Block Ball DX",
    group: 'dx-patches',
    groupLabel: 'DX Patches',
    featured: false,
    updated: '2026-12-25T16:19:43Z',
    summary:
      "Colorization patch for Kirby's Block Ball, HAL Laboratory's 1995 block breaking game.",
    detail:
      'The color design is my own, from the title and the map to all 11 stages, their boss ' +
      'fights, the bonus games, and the ending.',
    platforms: ['GBC'],
    lang: 'Python, Assembly',
    version: 'v1.0',
    status: '',
    repo: 'DX-Patches/kirbys-block-ball-dx',
    url: 'https://github.com/DX-Patches/kirbys-block-ball-dx',
    releaseUrl: 'https://github.com/DX-Patches/kirbys-block-ball-dx/releases/latest/',
    img: '../projects/dx-kirbys-block-ball.png',
    imgMode: 'gb-screen',
    author: 'cmyksoda',
  },

  {
    id: 'dx-kirbys-star-stacker',
    title: "Kirby's Star Stacker DX",
    group: 'dx-patches',
    groupLabel: 'DX Patches',
    featured: false,
    updated: '2026-12-25T16:20:00Z',
    summary: "Colorization patch for Kirby's Star Stacker, HAL Laboratory's 1997 puzzle game.",
    detail:
      'The gameplay colors are based on the Super Famicom version, Kirby no Kirakira Kids. The ' +
      'title screen is based on the one you see on a Super Game Boy, with a few extra touches.',
    platforms: ['GBC'],
    lang: 'Python, Assembly',
    version: 'v1.0',
    status: '',
    repo: 'DX-Patches/kirbys-star-stacker-dx',
    url: 'https://github.com/DX-Patches/kirbys-star-stacker-dx',
    releaseUrl: 'https://github.com/DX-Patches/kirbys-star-stacker-dx/releases/latest/',
    img: '../projects/dx-kirbys-star-stacker.png',
    imgMode: 'gb-screen',
    author: 'cmyksoda',
  },

  {
    id: 'dx-marios-picross',
    title: "Mario's Picross DX",
    group: 'dx-patches',
    groupLabel: 'DX Patches',
    featured: false,
    updated: '2026-12-25T16:20:17Z',
    summary:
      "Colorization patch for Mario's Picross, the 1995 picture puzzle game starring Mario the " +
      'archaeologist.',
    detail:
      "Mario's khaki outfit and white gloves come from Nintendo's official art. The rest of the " +
      'color design is mostly my own.',
    platforms: ['GBC'],
    lang: 'Python, Assembly',
    version: 'v1.0',
    status: '',
    repo: 'DX-Patches/marios-picross-dx',
    url: 'https://github.com/DX-Patches/marios-picross-dx',
    releaseUrl: 'https://github.com/DX-Patches/marios-picross-dx/releases/latest/',
    img: '../projects/dx-marios-picross.png',
    imgMode: 'gb-screen',
    author: 'cmyksoda',
  },

  {
    id: 'dx-picross-2',
    title: 'Picross 2 DX (English)',
    group: 'dx-patches',
    groupLabel: 'DX Patches',
    featured: false,
    updated: '2026-12-25T16:20:35Z',
    summary:
      "Colorization patch for Picross 2, the 1996 sequel to Mario's Picross that was only " +
      'released in Japan.',
    detail:
      "Mario wears the same outfit from the official art as in Mario's Picross DX, and the rest " +
      "of the color design is mostly my own, from Wario's puzzles to the maps and rooms in " +
      "between. The patch goes on top of Zed's English translation.",
    platforms: ['GBC'],
    lang: 'Python, Assembly',
    version: 'v1.0',
    status: '',
    repo: 'DX-Patches/picross-2-dx',
    url: 'https://github.com/DX-Patches/picross-2-dx',
    releaseUrl: 'https://github.com/DX-Patches/picross-2-dx/releases/latest/',
    img: '../projects/dx-picross-2.png',
    imgMode: 'gb-screen',
    author: 'cmyksoda',
  },

  {
    id: 'dx-wave-race',
    title: 'Wave Race DX',
    group: 'dx-patches',
    groupLabel: 'DX Patches',
    featured: false,
    updated: '2026-12-25T16:20:53Z',
    summary: "Colorization patch for Wave Race, Nintendo's 1992 jet ski racing game.",
    detail:
      'The color design is my own, with bright blue seas on all 16 courses and a different ' +
      'color for each of the four riders in a race.',
    platforms: ['GBC'],
    lang: 'Python, Assembly',
    version: 'v1.0',
    status: '',
    repo: 'DX-Patches/wave-race-dx',
    url: 'https://github.com/DX-Patches/wave-race-dx',
    releaseUrl: 'https://github.com/DX-Patches/wave-race-dx/releases/latest/',
    img: '../projects/dx-wave-race.png',
    imgMode: 'gb-screen',
    author: 'cmyksoda',
  },

  {
    id: 'aivalues',
    title: 'AIvalues',
    group: 'misc',
    groupLabel: 'Misc.',
    featured: false,
    updated: '2026-11-30T22:08:30Z',
    summary: 'Quiz about AI discourse in the style of 8values, with a silly label for every score.',
    detail:
      'Thirty-six statements score you between Accelerate and P(doom), Localhost and Cloud, ' +
      'Synth and Soul, and Sentient and Stochastic.',
    platforms: ['Web'],
    lang: 'HTML, JavaScript',
    version: '',
    status: '',
    repo: 'cmyksoda/aivalues',
    url: 'https://github.com/cmyksoda/aivalues',
    releaseUrl: '',
    extraLinks: [['Take the quiz', 'https://cmyksoda.github.io/aivalues/']],
    emoji: '📎',
    imgMode: 'emoji',
    author: 'cmyksoda',
  },

  {
    id: 'skills-and-mods',
    title: 'skills-and-mods',
    group: 'misc',
    groupLabel: 'Misc.',
    featured: false,
    updated: '2026-12-04T08:39:30Z',
    summary:
      'Public-domain agent skills for writing, design, and clean code, plus Claude Code mods.',
    detail:
      'Curated skills for prose review, graphic design, code formatting, and release ' +
      'preparation alongside two Claude Code mods built for long sessions. Released into the ' +
      'public domain (CC0).',
    platforms: ['CLI'],
    lang: 'Python, TypeScript',
    version: '',
    status: '',
    repo: 'cmyksoda/skills-and-mods',
    url: 'https://github.com/cmyksoda/skills-and-mods',
    releaseUrl: '',
    emoji: '🤖',
    imgMode: 'emoji',
    author: 'cmyksoda',
  },

  {
    id: 'fsatfetch',
    title: 'fsatfetch',
    group: 'misc',
    groupLabel: 'Misc.',
    featured: false,
    updated: '2026-07-02T00:12:34Z',
    summary:
      'Tiny C utility that catches *fetch typos and displays a Steam Locomotive in the terminal.',
    detail: '',
    platforms: ['CLI', 'Linux'],
    lang: 'C',
    version: 'v1.1',
    status: '',
    repo: 'cmyksoda/fsatfetch',
    url: 'https://github.com/cmyksoda/fsatfetch',
    releaseUrl: 'https://github.com/cmyksoda/fsatfetch/releases/latest/',
    img: '../projects/fsatfetch.png',
    imgMode: 'wide-dark',
    author: 'cmyksoda',
  },

  {
    id: 'shell-scripts',
    title: 'Shell-Scripts',
    group: 'misc',
    groupLabel: 'Misc.',
    featured: false,
    updated: '2026-10-03T19:46:00Z',
    summary: 'Collection of bash and ksh scripts for everyday shell tasks.',
    detail: '',
    platforms: ['CLI', 'Linux'],
    lang: 'Shell',
    version: '',
    status: '',
    repo: 'cmyksoda/Shell-Scripts',
    url: 'https://github.com/cmyksoda/Shell-Scripts',
    releaseUrl: '',
    img: '../projects/shell-scripts.svg',
    imgMode: 'square',
    author: 'cmyksoda',
  },
];
