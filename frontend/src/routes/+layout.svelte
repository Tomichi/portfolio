<script lang="ts">
	import Navigation from '$lib/components/Navigation.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import fontLatin from '$lib/assets/fonts/roboto-flex-latin.woff2?url';
	import fontLatinExt from '$lib/assets/fonts/roboto-flex-latin-ext.woff2?url';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<!-- Both subsets are needed right away (latin-ext covers Czech letters like "š" in the name) -->
	<link rel="preload" href={fontLatin} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preload" href={fontLatinExt} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<div class="min-h-screen bg-background">
	<Navigation />
	{@render children()}
</div>

<Footer />
