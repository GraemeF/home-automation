import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import preprocess from 'svelte-preprocess';
import checker from 'vite-plugin-checker';

/** @type {import('vite').UserConfigFnObject} */
const config = ({ command }) => ({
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
    // vite-plugin-checker cannot load in the workers SvelteKit starts during a build
    command === 'serve' && checker({ typescript: true }),
  ],
  ssr: process.env.NODE_ENV === 'production' ? {} : undefined,
  server: { fs: { strict: process.env.NODE_ENV === 'production' } },
});

export default config;
