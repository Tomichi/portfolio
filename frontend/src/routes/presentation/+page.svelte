<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { ArrowRight } from '@lucide/svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { presentations } from '#lib/presentation/index.ts';

	// The Alps deck was first published here, so links like /presentation#7 open its slide.
	onMount(() => {
		if (/^#\d+$/.test(location.hash)) {
			// eslint-disable-next-line svelte/no-navigation-without-resolve -- no base path; keeps the hash
			goto(`/presentation/alps-2026${location.hash}`, { replaceState: true });
		}
	});
</script>

<Seo
	title="Presentations - Tomáš Michna"
	description="Slides from my talks."
	path="/presentation"
	noindex
/>

<section class="container mx-auto min-h-screen px-4 py-20">
	<div class="mx-auto mb-16 max-w-3xl text-center">
		<h1 class="mb-4 text-4xl font-bold text-foreground md:text-6xl">Presentations</h1>
		<div class="mx-auto mb-8 h-1 w-24 rounded-full bg-linear-to-r from-primary to-primary/50"></div>
		<p class="text-xl text-muted-foreground">Slides from my talks.</p>
	</div>

	<div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
		{#each presentations as presentation (presentation.slug)}
			<article
				class="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xs transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
			>
				<a href={`/presentation/${presentation.slug}`} class="flex h-full flex-col">
					<div class="relative aspect-video w-full overflow-hidden">
						<img
							src={presentation.cover}
							alt=""
							class="h-full w-full object-cover transition-transform duration-500 will-change-transform group-hover:scale-105"
							decoding="async"
						/>
					</div>

					<div class="flex flex-1 flex-col p-6">
						<h2
							lang={presentation.lang}
							class="mb-3 text-2xl font-bold text-foreground transition-colors group-hover:text-primary"
						>
							{presentation.title}
						</h2>
						<p lang={presentation.lang} class="mb-4 flex-1 text-muted-foreground">
							{presentation.description}
						</p>
						<div class="mt-auto flex items-center text-sm font-medium text-primary">
							View slides
							<ArrowRight
								class="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
								aria-hidden="true"
							/>
						</div>
					</div>
				</a>
			</article>
		{/each}
	</div>
</section>
