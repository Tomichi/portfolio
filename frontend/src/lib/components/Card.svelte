<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/** Optional heading of the card. */
		title?: string;
		children: Snippet;
	}

	let { title, children }: Props = $props();
</script>

<div class="rounded-lg border border-border bg-card p-6 shadow-xs">
	{#if title}
		<h3 class="mb-4 text-xl font-semibold">{title}</h3>
	{/if}
	{@render children()}
</div>
