import { defineConfig, runnerImport, type Plugin } from 'vite';

/** Gives every page a plain-text llms.txt beside it, for AI readers that don't run JavaScript. */
function llmsTxt(): Plugin {
  return {
    name: 'llms-txt',
    apply: 'build',

    async generateBundle() {
      const { module } = await runnerImport<typeof import('./src/llms/pages')>('./src/llms/pages.ts');
      for (const [fileName, source] of Object.entries(module.files)) {
        this.emitFile({ type: 'asset', fileName, source });
      }
    },

    transformIndexHtml() {
      return [
        {
          tag: 'link',
          attrs: { rel: 'alternate', type: 'text/plain', href: './llms.txt', title: 'Plain-text version' },
          injectTo: 'head',
        },
      ];
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [llmsTxt()],
  build: {
    rolldownOptions: {
      input: {
        main: 'index.html',
        projects: 'projects/index.html',
        wiiForwarders: 'wii-forwarders/index.html',
        wiiHomebrew: 'wii-homebrew/index.html',
        wiiThemes: 'wii-themes/index.html',
      },
    },
  },
});
