const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#x27': "'", nbsp: ' ' };

function tableToMarkdown(table: string): string {
  const rows = [...table.matchAll(/<tr>(.*?)<\/tr>/gs)].map(([, row]) =>
    [...row.matchAll(/<t[hd][^>]*>(.*?)<\/t[hd]>/gs)].map(([, cell]) => cell),
  );
  return markdownTable(rows[0], rows.slice(1));
}

export function markdownTable(head: string[], rows: string[][]): string {
  const line = (cells: string[]) => `| ${cells.join(' | ')} |`;
  return [line(head), line(head.map(() => '---')), ...rows.map(line)].join('\n');
}

/** Converts the part of a page between two markers. It knows only the tags this site's own prose uses. */
export function pageProse(html: string, start: string, end: string): string {
  const from = html.indexOf(start);
  const to = html.indexOf(end, from);
  if (from < 0 || to < 0) throw new Error(`llms.txt: no "${start}" … "${end}" in the page`);

  return html
    .slice(from, to)
    .replace(/\s+/g, ' ')
    .replace(/<table.*?<\/table>/g, (table) => `\n\n${tableToMarkdown(table)}\n\n`)
    .replace(/<a\s[^>]*?href="([^"]+)"[^>]*>(.*?)<\/a>/g, '[$2]($1)')
    .replace(/<\/?code>/g, '`')
    .replace(/<\/?b>/g, '**')
    .replace(/<h2[^>]*>/g, '\n\n## ')
    .replace(/<ol>.*?<\/ol>/g, (list) => {
      let step = 0;
      return list.replace(/<li>/g, () => `\n${++step}. `);
    })
    .replace(/<li>/g, '\n- ')
    .replace(/<(p|ol|ul|summary|\/h2|\/ol|\/ul|\/summary)\b[^>]*>/g, '\n\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&(#?\w+);/g, (entity, name: string) => ENTITIES[name] ?? entity)
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
