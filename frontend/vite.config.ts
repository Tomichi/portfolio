import { defineConfig } from 'vitest/config';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
	plugins: [tailwindcss(), sveltekit()],
	server: {
		port: 3000,
		strictPort: true // Throw if port is already in use
		// Only localhost by default; Dockerfile.dev passes --host to expose it inside Docker
	},
	test: {
		include: ['src/**/*.{test,spec}.{js,ts}']
	}
	// Build output (chunking, file names, minification) is left to Vite and SvelteKit defaults.
});
