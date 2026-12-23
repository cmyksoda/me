import { markdownTable, pageProse } from './markdown';

interface Timing {
  worst: number;
}

interface Scene {
  /** VBoy Color GX times each scene per version and device; GBA DS times it per program. */
  rv?: Record<string, Record<string, Timing | undefined>>;
  r?: Record<string, Timing | undefined>;
}

interface Column {
  id: string;
  name: string;
}

interface BenchData {
  budget: number;
  versions: { id: string; devices?: Column[]; programs?: Column[] }[];
  games: { title: string; scenes: Scene[] }[];
}

export function benchPage(title: string, url: string, html: string): string {
  const json = html.match(/<script[^>]*id="data"[^>]*>(.*?)<\/script>/s)?.[1];
  if (!json) throw new Error(`llms.txt: no benchmark data in ${url}`);

  const { budget, versions, games } = JSON.parse(json) as BenchData;
  const [version] = versions;
  const columns = version.devices ?? version.programs ?? [];
  const slowest = (scenes: Scene[], id: string) => {
    const times = scenes.map((scene) => (scene.rv?.[version.id] ?? scene.r)?.[id]?.worst ?? 0);
    return Math.max(...times).toFixed(1);
  };

  return [
    `# ${title}`,
    `> ${html.match(/<meta name="description" content="([^"]+)"/)?.[1]}`,
    `The page, with a chart for every scene: ${url}`,
    pageProse(html, '<div class="lead">', '<nav class="links"'),
    '## Slowest stretch of each game',
    `In milliseconds a frame. Up to ${budget} ms is full speed.`,
    markdownTable(
      ['Game', 'Scenes', ...columns.map((column) => column.name)],
      games.map(({ title: game, scenes }) => [
        game,
        String(scenes.length),
        ...columns.map((column) => slowest(scenes, column.id)),
      ]),
    ),
    pageProse(html, '<footer>', '</footer>'),
  ].join('\n\n');
}
