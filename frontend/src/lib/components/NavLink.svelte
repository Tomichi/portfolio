<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		href: string;
		/** Marks the link of the page being shown. */
		current?: boolean;
		children: Snippet;
	}

	let { href, current = false, children }: Props = $props();
</script>

<a
	{href}
	aria-current={current ? 'page' : undefined}
	class="text-foreground transition-colors duration-200 hover:text-muted-foreground aria-[current=page]:font-semibold"
>
	{@render children()}
</a>
