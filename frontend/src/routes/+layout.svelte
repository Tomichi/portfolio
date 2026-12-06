<script lang="ts">
	import Navigation from '#lib/components/Navigation.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import { page } from '$app/state';
	import '../app.css';

	let { children } = $props();

	// A deck (/presentation/<slug>) fills the whole window, without the site's navigation and
	// footer; the list at /presentation is an ordinary page.
	const isDeck = $derived(page.route.id?.startsWith('/presentation/') ?? false);
</script>

<!--
	No <link rel="preload"> for the fonts: measured on slow 4G it delayed first paint by ~100 ms
	(it competes with the CSS) without making the font arrive any sooner.
-->

{#if isDeck}
	{@render children()}
{:else}
	<div class="min-h-screen bg-background">
		<Navigation />
		{@render children()}
	</div>

	<Footer />
{/if}
