<script lang="ts">
	import { SITE_URL } from '#lib/site.ts';

	interface Props {
		title: string;
		description: string;
		/** Path of the page, e.g. "/blog"; used for the canonical URL. */
		path: string;
		/** Image path or URL for link previews; defaults to the site card. */
		image?: string;
		type?: 'website' | 'article';
		/** ISO date for articles. */
		publishedTime?: string;
		/** Keep the page out of search results (it is reachable by link only). */
		noindex?: boolean;
	}

	let {
		title,
		description,
		path,
		image = '/og-image.jpg',
		type = 'website',
		publishedTime,
		noindex = false
	}: Props = $props();

	// Social networks need absolute URLs.
	const url = $derived(new URL(path, SITE_URL).href);
	const imageUrl = $derived(new URL(image, SITE_URL).href);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	{#if noindex}
		<meta name="robots" content="noindex" />
	{/if}

	<meta property="og:type" content={type} />
	<meta property="og:site_name" content="Tomáš Michna" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={imageUrl} />
	{#if publishedTime}
		<meta property="article:published_time" content={publishedTime} />
	{/if}

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />
</svelte:head>
