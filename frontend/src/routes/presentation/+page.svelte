<script lang="ts">
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import { prefersReducedMotion } from 'svelte/motion';
	import { replaceState } from '$app/navigation';
	import { ChevronLeft, ChevronRight, Maximize, Minimize, X } from '@lucide/svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { deck, slides } from '#lib/presentations/alpy-2026/index.ts';
	import '#lib/presentations/alpy-2026/deck.css';

	const WIDTH = 1920;
	const HEIGHT = 1080;
	const last = slides.length - 1;

	let index = $state(0);
	let innerWidth = $state<number>();
	let innerHeight = $state<number>();
	let isFullscreen = $state(false);
	let root: HTMLDivElement;

	// The slides are drawn at 1920×1080 and scaled to fit the window. Until the window is
	// measured (the prerendered page) the stage stays hidden instead of showing at full size.
	const scale = $derived(
		innerWidth && innerHeight ? Math.min(innerWidth / WIDTH, innerHeight / HEIGHT) : undefined
	);
	const fadeMs = $derived(prefersReducedMotion.current ? 0 : 400);

	function go(to: number) {
		const next = Math.max(0, Math.min(last, to));
		if (next === index) return;
		index = next;
		// The slide number in the address keeps the place on reload and makes it linkable.
		// eslint-disable-next-line svelte/no-navigation-without-resolve -- only the hash changes
		replaceState(`#${next + 1}`, {});
	}

	function toggleFullscreen() {
		if (document.fullscreenElement) document.exitFullscreen();
		else root.requestFullscreen?.();
	}

	function onKeydown(e: KeyboardEvent) {
		if (e.altKey || e.ctrlKey || e.metaKey) return;
		// Let Enter and Space press a focused control instead of turning the slide.
		const onControl = (e.target as HTMLElement).closest('button, a');
		switch (e.key) {
			case 'ArrowRight':
			case 'ArrowDown':
			case 'PageDown':
				go(index + 1);
				break;
			case ' ':
			case 'Enter':
				if (onControl) return;
				go(e.shiftKey ? index - 1 : index + 1);
				break;
			case 'ArrowLeft':
			case 'ArrowUp':
			case 'PageUp':
			case 'Backspace':
				go(index - 1);
				break;
			case 'Home':
				go(0);
				break;
			case 'End':
				go(last);
				break;
			case 'f':
				toggleFullscreen();
				break;
			default:
				return;
		}
		e.preventDefault();
	}

	// A click on the left third goes back, anywhere else forward; a swipe turns the slide too.
	let pointerStart: { x: number; y: number } | undefined;

	function onPointerdown(e: PointerEvent) {
		pointerStart = { x: e.clientX, y: e.clientY };
	}

	function onPointerup(e: PointerEvent) {
		if (!pointerStart) return;
		const dx = e.clientX - pointerStart.x;
		const dy = e.clientY - pointerStart.y;
		pointerStart = undefined;
		if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? index + 1 : index - 1);
		else if (Math.abs(dx) < 10 && Math.abs(dy) < 10)
			go(e.clientX < window.innerWidth / 3 ? index - 1 : index + 1);
	}

	onMount(() => {
		const fromHash = Number.parseInt(location.hash.slice(1), 10);
		if (fromHash >= 1 && fromHash <= slides.length) index = fromHash - 1;

		const onFullscreenChange = () => (isFullscreen = document.fullscreenElement !== null);
		document.addEventListener('fullscreenchange', onFullscreenChange);
		return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
	});

	// Fetch the next slide's photos while this one is shown, so it doesn't fade in half-loaded.
	$effect(() => {
		for (const src of slides[index + 1]?.images ?? []) new Image().src = src;
	});
</script>

<svelte:window bind:innerWidth bind:innerHeight onkeydown={onKeydown} />

<Seo title={deck.title} description={deck.description} path="/presentation" image={deck.cover} />

<div bind:this={root} class="deck fixed inset-0 overflow-hidden bg-black" lang="cs">
	<div
		class="absolute top-1/2 left-1/2 h-[1080px] w-[1920px] touch-pan-y select-none"
		class:invisible={!scale}
		style:transform="translate(-50%, -50%) scale({scale ?? 1})"
		role="presentation"
		onpointerdown={onPointerdown}
		onpointerup={onPointerup}
	>
		{#key index}
			<div class="absolute inset-0" transition:fade={{ duration: fadeMs }}>
				<!-- eslint-disable-next-line svelte/no-at-html-tags -- the deck's own slides, from the repository -->
				{@html slides[index].html}
			</div>
		{/key}
	</div>

	<nav
		class="absolute right-4 bottom-4 flex items-center gap-1 rounded-full bg-black/50 p-1 text-sm text-white/90 opacity-60 backdrop-blur-sm transition-opacity focus-within:opacity-100 hover:opacity-100"
		aria-label="Presentation"
	>
		<button
			type="button"
			class="rounded-full p-2 hover:bg-white/15 disabled:opacity-40"
			aria-label="Previous slide"
			disabled={index === 0}
			onclick={() => go(index - 1)}
		>
			<ChevronLeft class="h-5 w-5" />
		</button>
		<span class="min-w-14 text-center tabular-nums" aria-live="polite">
			{index + 1} / {slides.length}
		</span>
		<button
			type="button"
			class="rounded-full p-2 hover:bg-white/15 disabled:opacity-40"
			aria-label="Next slide"
			disabled={index === last}
			onclick={() => go(index + 1)}
		>
			<ChevronRight class="h-5 w-5" />
		</button>
		<button
			type="button"
			class="rounded-full p-2 hover:bg-white/15"
			aria-label={isFullscreen ? 'Exit full screen' : 'Full screen'}
			onclick={toggleFullscreen}
		>
			{#if isFullscreen}
				<Minimize class="h-5 w-5" />
			{:else}
				<Maximize class="h-5 w-5" />
			{/if}
		</button>
		<a href="/" class="rounded-full p-2 hover:bg-white/15" aria-label="Back to the website">
			<X class="h-5 w-5" />
		</a>
	</nav>
</div>
