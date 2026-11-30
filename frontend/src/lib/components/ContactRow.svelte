<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		value: string;
		href?: string;
		children: Snippet;
	}
	let { href, value, children }: Props = $props();

	const external = $derived(href?.startsWith('http') ?? false);
	// Mobile: label above value. From `sm` up: label left, value right.
	const rowClass =
		'group flex flex-col gap-1 rounded-md border border-transparent p-2.5 transition-colors duration-200 hover:border-primary/20 hover:bg-primary/5 sm:flex-row sm:items-center sm:justify-between sm:gap-4';
	// Long values (URLs, addresses) wrap instead of overflowing the card on narrow screens.
	const valueClass = 'min-w-0 text-base [overflow-wrap:anywhere] sm:text-right';
</script>

{#if href}
	<a
		{href}
		class={rowClass}
		target={external ? '_blank' : undefined}
		rel={external ? 'noopener noreferrer' : undefined}
	>
		<div class="flex shrink-0 items-center gap-3">
			{@render children()}
		</div>
		<span class="{valueClass} text-primary group-hover:underline">{value}</span>
	</a>
{:else}
	<div class={rowClass}>
		<div class="flex shrink-0 items-center gap-3">
			{@render children()}
		</div>
		<span class="{valueClass} text-muted-foreground">{value}</span>
	</div>
{/if}
