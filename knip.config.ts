import type { KnipConfig } from 'knip';

const config: KnipConfig = {
  workspaces: {
    // Root workspace - the monorepo itself
    '.': {
      ignoreDependencies: [
        // DevDeps used by workspace packages or tooling
        '@testing-library/svelte',
        '@tsconfig/svelte',
        'daisyui',
        'prettier-plugin-svelte',
        'tailwindcss',
      ],
    },

    'packages/dictionary': {
      entry: ['src/index.ts'],
    },

    // WebSocket server application
    'packages/deep-heating-server': {
      entry: ['src/index.ts', 'src/environments/*.ts'],
      // Peer deps required by @effect/platform-bun but not directly imported
      ignoreDependencies: ['@effect/experimental', '@effect/workflow'],
    },

    // SvelteKit web application
    'packages/deep-heating-web': {
      entry: [
        'src/**/*.svelte',
        'src/routes/**/*.ts',
        'src/lib/**/*.ts',
        // knip finds SvelteKit's own entry files only through a svelte.config.js,
        // and this app configures SvelteKit in vite.config.js
        'src/hooks.server.ts',
      ],
    },

    // Combined deployment package
    'packages/deep-heating': {
      entry: ['scripts/*.ts'],
      ignore: [
        // Referenced by playwright.config.ts stylePath, not directly imported
        'e2e/screenshot.css',
      ],
      // These are workspace deps for deployment
      ignoreDependencies: [
        'deep-heating-server',
        '@home-automation/deep-heating-web',
      ],
    },
  },

  // Ignore binaries that are expected to be used via npx or in CI
  ignoreBinaries: ['only-allow'],

  // SvelteKit generates these types at build time
  ignoreUnresolved: [/^\.\/\$types$/],

  // Rules configuration
  rules: {
    // Package entry files (main/exports in package.json) point to dist/ which only exists after build
    // Don't fail on missing dist files - we analyze source, not built output
    unlisted: 'error',
    unresolved: 'error',
  },
};

export default config;
