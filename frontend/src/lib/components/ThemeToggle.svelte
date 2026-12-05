<script lang="ts">
	import { Monitor, Moon, Sun } from '@lucide/svelte';
	import { clickOutside } from '#lib/actions/clickOutside.ts';
	import { theme, themePreferences, type ThemePreference } from '#lib/theme.svelte.ts';

	const options: Record<ThemePreference, { label: string; icon: typeof Sun }> = {
		light: { label: 'Light', icon: Sun },
		dark: { label: 'Dark', icon: Moon },
		system: { label: 'System', icon: Monitor }
	};

	let isOpen = $state(false);
	let button: HTMLButtonElement;

	function toggleMenu(e: MouseEvent) {
		e.stopPropagation();
		isOpen = !isOpen;
	}

	function select(preference: ThemePreference) {
		theme.set(preference);
		isOpen = false;
		button.focus();
	}

	function onKeydown(e: KeyboardEvent) {
		if (isOpen && e.key === 'Escape') {
			isOpen = false;
			button.focus();
		}
	}
</script>

<svelte:window onkeydown={onKeydown} />

<div class="relative" use:clickOutside={() => (isOpen = false)}>
	<button
		bind:this={button}
		type="button"
		class="inline-flex items-center justify-center rounded-md bg-secondary p-2.5 text-sm
               font-medium transition-colors duration-200 hover:bg-secondary/80"
		aria-label="Choose theme"
		aria-haspopup="menu"
		aria-expanded={isOpen}
		onclick={toggleMenu}
	>
		<!-- Picked by the theme class on <html>, so the prerendered page already shows the right icon -->
		<Sun class="h-5 w-5 dark:hidden" />
		<Moon class="hidden h-5 w-5 dark:block" />
	</button>

	{#if isOpen}
		<div
			class="absolute right-0 z-50 mt-2 w-36 origin-top-right rounded-md bg-popover py-1 shadow-lg ring-1 ring-black/5"
			role="menu"
			aria-label="Theme"
		>
			{#each themePreferences as preference (preference)}
				{@const { label, icon: Icon } = options[preference]}
				<button
					type="button"
					role="menuitemradio"
					aria-checked={theme.preference === preference}
					class="flex w-full items-center px-4 py-2 text-sm text-foreground transition-colors
                           hover:bg-muted/50 aria-checked:font-medium"
					onclick={() => select(preference)}
				>
					<Icon class="mr-2 h-4 w-4" />
					{label}
				</button>
			{/each}
		</div>
	{/if}
</div>
