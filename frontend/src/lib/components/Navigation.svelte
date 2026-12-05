<script lang="ts">
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import NavLink from '#lib/components/NavLink.svelte';
	import { page } from '$app/state';

	// Section links are plain anchors: CSS in app.css makes the scroll smooth and keeps the
	// section clear of this fixed bar, and SvelteKit handles them from the blog pages too.
	const navLinks = [
		{ href: '/#about', label: 'About' },
		{ href: '/#work-experience', label: 'Experience' },
		{ href: '/#contact', label: 'Contact' },
		{ href: '/blog', label: 'Blog' }
	];

	const isCurrent = (href: string) => href === '/blog' && page.url.pathname.startsWith('/blog');
</script>

<nav
	class="fixed z-50 w-full border-b bg-background/95 backdrop-blur-sm supports-backdrop-filter:bg-background/60"
>
	<div class="container mx-auto px-4 py-3">
		<div class="flex items-center justify-between">
			<NavLink href="/">
				<!-- Initials on phones so the links and theme toggle fit on one line -->
				<span class="text-2xl font-bold">
					<span class="sm:hidden" aria-hidden="true">TM</span>
					<span class="sr-only sm:not-sr-only">Tomáš Michna</span>
				</span>
			</NavLink>

			<div class="flex items-center gap-3 text-sm sm:gap-6 sm:text-base">
				{#each navLinks as link (link.href)}
					<NavLink href={link.href} current={isCurrent(link.href)}>
						{link.label}
					</NavLink>
				{/each}
				<ThemeToggle />
			</div>
		</div>
	</div>
</nav>
