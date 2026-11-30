<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		href: string;
		external?: boolean;
		children?: Snippet;
		onClick?: (e: MouseEvent) => void;
	}

	let { href, external = false, children, onClick }: Props = $props();

	function handleClick(e: MouseEvent) {
		if (onClick) onClick(e);
	}
</script>

<a
	{href}
	target={external ? '_blank' : undefined}
	rel={external ? 'noopener noreferrer' : undefined}
	class="text-foreground transition-colors duration-200 hover:text-muted-foreground"
	onclick={handleClick}
>
	{@render children?.()}
</a>
