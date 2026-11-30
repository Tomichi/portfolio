<script lang="ts">
	import Navigation from '#lib/components/Navigation.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import '../app.css';

	let { children } = $props();
</script>

<!--
	No <link rel="preload"> for the fonts: measured on slow 4G it delayed first paint by ~100 ms
	(it competes with the CSS) without making the font arrive any sooner.
-->

<div class="min-h-screen bg-background">
	<Navigation />
	{@render children()}
</div>

<Footer />
