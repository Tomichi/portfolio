<script lang="ts">
	import { ArrowLeft } from '@lucide/svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { formatDate } from '#lib/utils/date.ts';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();
</script>

<Seo
	title="{data.post.title} - Tomáš Michna Blog"
	description={data.post.excerpt}
	path="/blog/{data.post.slug}"
	image={data.post.coverImage}
	type="article"
	publishedTime={data.post.date}
/>

<article class="container mx-auto min-h-screen px-4 py-20" lang="en">
	<!-- Header -->
	<header class="mx-auto mb-16 max-w-4xl text-center">
		<h1
			class="mb-6 bg-linear-to-r from-foreground to-foreground/80 bg-clip-text text-4xl font-bold text-transparent md:text-6xl"
		>
			{data.post.title}
		</h1>
		<div class="mb-8 flex items-center justify-center gap-6 text-base text-muted-foreground">
			<time datetime={data.post.date} class="font-medium">
				{formatDate(data.post.date)}
			</time>
			<span class="h-1.5 w-1.5 rounded-full bg-primary/50"></span>
			<span>{data.post.readingTime} min read</span>
		</div>
		{#if data.post.coverImage}
			<div class="relative mb-12 aspect-21/9 w-full overflow-hidden rounded-xl shadow-xl">
				<div class="absolute inset-0 bg-linear-to-t from-background/20 to-transparent"></div>
				<img
					src={data.post.coverImage}
					alt={`Cover image for ${data.post.title}`}
					class="h-full w-full object-cover"
					fetchpriority="high"
				/>
			</div>
		{/if}
	</header>

	<!-- Content -->
	<div
		class="mx-auto prose prose-lg max-w-3xl dark:prose-invert prose-headings:font-bold prose-a:text-primary prose-a:no-underline prose-a:transition-colors hover:prose-a:text-primary/80 prose-pre:rounded-lg prose-img:rounded-lg"
	>
		<data.Body />
	</div>

	<!-- Footer -->
	<footer class="mx-auto mt-20 max-w-3xl">
		<div
			class="flex flex-col items-center gap-8 rounded-xl border border-border bg-card p-8 text-center"
		>
			<div class="space-y-2">
				<h2 class="text-xl font-semibold text-foreground">Thanks for reading!</h2>
				<p class="text-muted-foreground">Feel free to share this post with others.</p>
			</div>

			{#if data.post.tags?.length}
				<div class="flex flex-wrap justify-center gap-2">
					{#each data.post.tags as tag (tag)}
						<span class="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
							{tag}
						</span>
					{/each}
				</div>
			{/if}

			<a
				href="/blog"
				class="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
			>
				<ArrowLeft class="h-4 w-4" aria-hidden="true" />
				Back to all posts
			</a>
		</div>
	</footer>
</article>
