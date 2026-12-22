import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import preprocess from 'svelte-preprocess';
import checker from 'vite-plugin-checker';

// vite-plugin-checker spawns a worker that can hang in Nix sandbox during builds
// Only enable it in dev mode where it's actually useful
const checkerPlugin =
  process.env.NODE_ENV !== 'production' ? checker({ typescript: true }) : null;

/** @type {import('vite').UserConfig} */
const config = {
  plugins: [
    tailwindcss(),
    sveltekit({
      // Consult https://github.com/sveltejs/svelte-preprocess
      // for more information about preprocessors
      preprocess: preprocess({
        postcss: true,
      }),
      adapter: adapter({ out: '../../dist/packages/deep-heating-web' }),
    }),
    checkerPlugin,
  ].filter(Boolean),
  ssr: process.env.NODE_ENV === 'production' ? {} : undefined,
  server: { fs: { strict: process.env.NODE_ENV === 'production' } },
};

export default config;
