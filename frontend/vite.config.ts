import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vitest/config';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { mdsvex } from 'mdsvex';

// SvelteKit hashes its own inline scripts for the CSP; the theme script in app.html is ours,
// so hash it here (from the file itself, so the CSP can't go stale when the script changes).
const appHtml = readFileSync(new URL('./src/app.html', import.meta.url), 'utf8');
const themeScript = appHtml.match(/<script>([\s\S]*?)<\/script>/)?.[1];
if (!themeScript) throw new Error('Theme init script not found in src/app.html');
const themeScriptHash: `sha256-${string}` = `sha256-${createHash('sha256').update(themeScript).digest('base64')}`;

export default defineConfig({
	plugins: [
		tailwindcss(),
		// Blog posts (src/lib/posts/*.md); they are plain prose, so no code highlighting or math.
		mdsvex({ extensions: ['.md'], highlight: false, math: false }),
		sveltekit({
			preprocess: vitePreprocess(),
			adapter: adapter(),
			csp: {
				// Hashes work for both prerendered pages (sent as <meta>) and server-rendered ones.
				mode: 'hash',

				directives: {
					'default-src': ['self'],
					'script-src': ['self', themeScriptHash],
					// app.html uses a style attribute (display: contents)
					'style-src': ['self', 'unsafe-inline'],
					'img-src': ['self', 'data:'],
					'font-src': ['self'],
					'connect-src': ['self'],
					'object-src': ['none'],
					'base-uri': ['self'],
					'form-action': ['self']
				}
			}
		})
	],
	server: {
		port: 3000,
		strictPort: true /* Throw if port is already in use */
	},
	// Only localhost by default; Dockerfile.dev passes --host to expose it inside Docker
	test: { include: ['src/**/*.{test,spec}.{js,ts}'] }
});
