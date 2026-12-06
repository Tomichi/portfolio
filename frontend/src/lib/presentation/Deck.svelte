<!--
	Full-window viewer for a Claude Slides deck at /presentation/<slug>: it scales the 1920×1080
	slides to the window and turns them by keyboard, click, swipe or the control bar.
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import { prefersReducedMotion } from 'svelte/motion';
	import { goto } from '$app/navigation';
	import { ChevronLeft, ChevronRight, Maximize, Minimize, X } from '@lucide/svelte';
	import Seo from '#lib/components/Seo.svelte';
	import type { Presentation } from '#lib/presentation/index.ts';
	import type { Slide } from '#lib/presentation/slides.ts';
	import '#lib/presentation/deck.css';

	interface Props {
		presentation: Presentation;
		slides: Slide[];
	}

	let { presentation, slides }: Props = $props();

	const WIDTH = 1920;
	const HEIGHT = 1080;
	/** A pointer that moves further than this sideways is a swipe. */
	const SWIPE_PX = 50;
	/** A pointer that moves less than this is a tap. */
	const TAP_PX = 10;
	const last = $derived(slides.length - 1);

	let index = $state(0);
	let innerWidth = $state<number>();
	let innerHeight = $state<number>();
	let isFullscreen = $state(false);
	let canFullscreen = $state(false);
	// Opening a link to a slide jumps straight to it; only turning slides fades.
	let hasTurned = $state(false);
	let root: HTMLDivElement;

	// The slides are drawn at 1920×1080 and scaled to fit the window. Until the window is
	// measured (the prerendered page) the stage stays hidden instead of showing at full size.
	const scale = $derived(
		innerWidth && innerHeight ? Math.min(innerWidth / WIDTH, innerHeight / HEIGHT) : undefined
	);
	const fadeMs = $derived(prefersReducedMotion.current || !hasTurned ? 0 : 400);

	/** Puts the slide's number in the address, which keeps the place on reload and makes it linkable. */
	function showInAddress(position: number) {
		// eslint-disable-next-line svelte/no-navigation-without-resolve -- only the hash changes
		goto(`#${position + 1}`, { shallow: true, replace: true });
	}

	function goTo(to: number) {
		const next = Math.max(0, Math.min(last, to));
		if (next === index) return;
		hasTurned = true;
		index = next;
		showInAddress(next);
	}

	function toggleFullscreen() {
		if (!canFullscreen) return;
		// A refusal (say, in an iframe without allowfullscreen) just leaves the page as it is.
		const request = document.fullscreenElement
			? document.exitFullscreen()
			: root.requestFullscreen();
		request.catch(() => {});
	}

	/** Position of the slide the address names (#1 is the first), if it names one. */
	function slideFromHash() {
		const number = Number.parseInt(location.hash.slice(1), 10);
		return number >= 1 && number <= slides.length ? number - 1 : undefined;
	}

	function onHashchange() {
		const fromHash = slideFromHash();
		// A number that names no slide (#99) gives way to the slide shown.
		if (fromHash === undefined) showInAddress(index);
		else goTo(fromHash);
	}

	function onKeydown(e: KeyboardEvent) {
		if (e.altKey || e.ctrlKey || e.metaKey) return;
		switch (e.key) {
			case 'ArrowRight':
			case 'ArrowDown':
			case 'PageDown':
				goTo(index + 1);
				break;
			case ' ':
			case 'Enter':
				// On a focused control, Space and Enter press it instead of turning the slide.
				if ((e.target as HTMLElement).closest('button, a')) return;
				goTo(e.shiftKey ? index - 1 : index + 1);
				break;
			case 'ArrowLeft':
			case 'ArrowUp':
			case 'PageUp':
			case 'Backspace':
				goTo(index - 1);
				break;
			case 'Home':
				goTo(0);
				break;
			case 'End':
				goTo(last);
				break;
			case 'f':
			case 'F':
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
		// Only the main button or a finger: a right-click opens the menu, it doesn't turn.
		pointerStart = e.button === 0 && e.isPrimary ? { x: e.clientX, y: e.clientY } : undefined;
	}

	function onPointerup(e: PointerEvent) {
		if (!pointerStart) return;
		const dx = e.clientX - pointerStart.x;
		const dy = e.clientY - pointerStart.y;
		pointerStart = undefined;
		if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy))
			goTo(dx < 0 ? index + 1 : index - 1);
		else if (Math.abs(dx) < TAP_PX && Math.abs(dy) < TAP_PX)
			goTo(e.clientX < window.innerWidth / 3 ? index - 1 : index + 1);
	}

	onMount(() => {
		const fromHash = slideFromHash();
		index = fromHash ?? 0;
		// A number that names no slide (#99) would stay in the address beside slide 1.
		if (location.hash && fromHash === undefined) showInAddress(0);
		// iPhone Safari can't put a page element in full screen.
		canFullscreen = document.fullscreenEnabled;

		const onFullscreenChange = () => (isFullscreen = document.fullscreenElement !== null);
		document.addEventListener('fullscreenchange', onFullscreenChange);
		return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
	});

	// Fetch the next slide's photos while this one is shown, so it doesn't fade in half-loaded.
	$effect(() => {
		for (const src of slides[index + 1]?.images ?? []) new Image().src = src;
	});
</script>

<svelte:window bind:innerWidth bind:innerHeight onkeydown={onKeydown} onhashchange={onHashchange} />

<Seo
	title={presentation.title}
	description={presentation.description}
	path="/presentation/{presentation.slug}"
	image={presentation.cover}
	noindex
/>

<!-- deck-<slug> scopes the deck's own stylesheet, so it stays off other decks after a visit -->
<div bind:this={root} class="deck deck-{presentation.slug} fixed inset-0 overflow-hidden bg-black">
	<div
		lang={presentation.lang}
		class="absolute top-1/2 left-1/2 touch-pan-y select-none"
		class:invisible={!scale}
		style:width="{WIDTH}px"
		style:height="{HEIGHT}px"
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
			onclick={() => goTo(index - 1)}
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
			onclick={() => goTo(index + 1)}
		>
			<ChevronRight class="h-5 w-5" />
		</button>
		{#if canFullscreen}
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
		{/if}
		<a
			href="/presentation"
			class="rounded-full p-2 hover:bg-white/15"
			aria-label="Back to the presentations"
		>
			<X class="h-5 w-5" />
		</a>
	</nav>
</div>
