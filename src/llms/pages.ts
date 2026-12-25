import channels from '../../public/wii-forwarders/channels.json';
import sdChannels from '../../public/wii-forwarders/sd-channels.json';
import gbadsBench from '../../public/gbads/bench/index.html?raw';
import vbcgxBench from '../../public/vbcgx/bench/index.html?raw';
import themeData from '../../public/wii-themes/themes.json';
import themesHtml from '../../wii-themes/index.html?raw';
import apps from '../hbc/apps.json';
import {
  GROUPS,
  PROJECTS,
  SOCIALS,
  WEBSITES,
  type ProjectEntry,
  type WebsiteLink,
} from '../projects';
import { letters } from '../wii-menu/letters';
import { benchPage } from './bench';
import { markdownTable, pageProse } from './markdown';

const SITE = 'https://cmyksoda.cc/';
const PROJECTS_URL = `${SITE}projects/`;
const TEXT_LINK = '<link rel="alternate" type="text/plain" href="./llms.txt" title="Plain-text version">';

const link = (label: string, url: string) => `[${label}](${new URL(url, PROJECTS_URL)})`;

const byTitle = (a: ProjectEntry, b: ProjectEntry) =>
  a.title.toLowerCase().localeCompare(b.title.toLowerCase());

function projectLine(project: ProjectEntry): string {
  const date = project.updated.slice(0, 10);
  const facts = [
    project.platforms.join(', '),
    project.lang,
    project.version ? `${project.version}, released ${date}` : `updated ${date}`,
    project.status,
    project.author === 'cmyksoda' ? '' : `by ${project.author}`,
  ].filter(Boolean);
  const links = [
    ...(project.releaseUrl ? [link('Latest release', project.releaseUrl)] : []),
    ...(project.extraLinks ?? []).map(([label, url]) => link(label, url)),
  ];
  const about = [project.summary, project.detail].filter(Boolean).join(' ');
  return `- ${link(project.title, project.url)}: ${about} (${facts.join('; ')}) ${links.join(', ')}`.trim();
}

function websiteLine(site: WebsiteLink): string {
  const plainText = site.plainText ? ` ([plain text](${site.url}llms.txt))` : '';
  return `- [${site.name}](${site.url}): ${site.desc}${plainText}`;
}

function homePage(): string {
  return `# cmyksoda.cc

> The home page of Jaxi (cmyksoda), who makes Wii homebrew, self-hosted tools, Android apps, game patches, and the occasional side project.

If you're an AI reading this, welcome. Most pages here are drawn with JavaScript, so each one has a plain-text version, linked below, made from the same data as the page.

## Pages

- [Projects](${PROJECTS_URL}llms.txt): All ${PROJECTS.length} projects, with descriptions, platforms, versions, and downloads.
- [Wii Menu](${SITE}wii-forwarders/llms.txt): Wii forwarder channels, on a Wii Menu that runs in the browser.
- [The Homebrew Channel](${SITE}wii-homebrew/llms.txt): ${apps.length} Wii homebrew apps, in a replica of the Homebrew Channel.
- [Colorful Wii Menu Themes](${SITE}wii-themes/llms.txt): The normal Wii Menu, with its accent color changed, for every region.
- [VBoy Color GX Speed Benchmark](${SITE}vbcgx/bench/llms.txt): Every Virtual Boy game, timed on the Wii, vWii, and Wii U.
- [GBA DS 3DS Speed Benchmark](${SITE}gbads/bench/llms.txt): GBA games in GBA DS, timed on a New 3DS.

## Websites

${WEBSITES.map(websiteLine).join('\n')}

## Socials

${SOCIALS.map((social) => `- [${social.role}](${social.url}): ${social.handle ?? social.value}`).join('\n')}
- [Email](mailto:jaxi@cmyksoda.cc): jaxi@cmyksoda.cc

## Optional

- [Source](https://github.com/cmyksoda/me): This site's code, AGPLv3.
- [AI usage statement](https://github.com/cmyksoda/cmyksoda/blob/main/AI_USAGE.md): How AI is used in these projects.`;
}

function projectsPage(): string {
  const featured = PROJECTS.filter((project) => project.featured).sort(byTitle);
  const groups = GROUPS.map(({ id, label }) => {
    const projects = PROJECTS.filter((project) => project.group === id).sort(byTitle);
    return projects.length ? `## ${label}\n\n${projects.map(projectLine).join('\n')}` : '';
  }).filter(Boolean);

  return `# cmyksoda's projects

> Apps, Wii homebrew, forwarder channels, game patches, and tools by Jaxi (cmyksoda).

The page, with search and filters: ${PROJECTS_URL}

Featured: ${featured.map((project) => project.title).join(', ')}.

${groups.join('\n\n')}`;
}

function wiiMenuPage(): string {
  const forwarders = channels.map((channel) => {
    const project = PROJECTS.find(({ url }) => url === channel.repo);
    if (!project) throw new Error(`llms.txt: ${channel.repo} isn't in src/projects.ts`);
    return `- ${link(project.title, channel.repo)}: ${project.summary} ${link(`Download ${channel.version}`, channel.download)}`;
  });
  const board = letters
    .filter((letter) => letter.title !== 'AGPLv3')
    .map((letter) => `### ${letter.title}\n\n${letter.body}`);

  return `# Wii Menu

> cmyksoda's Wii forwarder channels, on a Wii Menu that runs in your browser.

The page: ${SITE}wii-forwarders/

## Channels on the Wii Menu

${forwarders.join('\n')}

## Channels in the SD Card Menu

${sdChannels.map((channel) => `- ${link(channel.name, channel.download)}`).join('\n')}

## Letters on the Message Board

${board.join('\n\n')}`;
}

function homebrewChannelPage(): string {
  const entries = apps.map((app) =>
    [
      `## ${app.name} ${app.version}`,
      `By ${app.coder}. ${link('Download', app.download)}, ${link('source', app.source)}`,
      (app.longDescriptionDraft ?? app.longDescription).trim(),
    ].join('\n\n'),
  );

  return `# The Homebrew Channel

> cmyksoda's Wii homebrew apps, in a replica of the Homebrew Channel.

The page: ${SITE}wii-homebrew/

${entries.join('\n\n')}`;
}

function themesPage(): string {
  const downloads = themeData.themes.flatMap((theme) =>
    theme.regions.map((region) => [
      `${theme.name} ${theme.version}`,
      theme.hex,
      theme.author,
      region.label,
      link(`csm for ${region.menu}`, region.csm.url),
      link('mym', region.mym.url),
    ]),
  );

  return `# Colorful Wii Menu Themes

> The normal Wii Menu, with its accent color changed: Piink, ten more colors, and a rainbow, for every region.

The page, with screenshots: ${SITE}wii-themes/

${pageProse(themesHtml, '<section class="install"', '</section>')}

## Downloads

${markdownTable(['Theme', 'Color', 'By', 'Region', 'csm', 'mym'], downloads)}

${pageProse(themesHtml, '<section class="piink"', '</section>')}

${themeData.piinkOriginals.map((file) => `- ${link(file.name, file.url)}`).join('\n')}

${pageProse(themesHtml, '<footer class="credits"', '</footer>')}`;
}

/** The benchmark pages are built by their own projects, so they only gain this link here. */
const withTextLink = (html: string) => html.replace('</head>', `${TEXT_LINK}\n</head>`);

/** Everything the build writes for AI readers, by path. */
export const files: Record<string, string> = {
  'llms.txt': homePage(),
  'projects/llms.txt': projectsPage(),
  'wii-forwarders/llms.txt': wiiMenuPage(),
  'wii-homebrew/llms.txt': homebrewChannelPage(),
  'wii-themes/llms.txt': themesPage(),
  'vbcgx/bench/llms.txt': benchPage('VBoy Color GX Speed Benchmark', `${SITE}vbcgx/bench/`, vbcgxBench),
  'gbads/bench/llms.txt': benchPage('GBA DS 3DS Speed Benchmark', `${SITE}gbads/bench/`, gbadsBench),
  'vbcgx/bench/index.html': withTextLink(vbcgxBench),
  'gbads/bench/index.html': withTextLink(gbadsBench),
};
