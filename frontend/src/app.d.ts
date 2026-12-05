/// <reference types="mdsvex/globals" />
// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

// Markdown blog posts compiled by mdsvex (?metadata and ?text imports are typed by mdsvex/globals).
declare module '*.md' {
	import type { Component } from 'svelte';
	const component: Component;
	export default component;
}

export {};
