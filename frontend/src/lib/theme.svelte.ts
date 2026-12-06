import { browser } from '$app/env';
import { CookieManager } from '#lib/utils/cookie.ts';

/** Must match the cookie name read by the theme script in src/app.html. */
export const THEME_COOKIE_NAME = 'theme-preference';

export const themePreferences = ['light', 'dark', 'system'] as const;
export type ThemePreference = (typeof themePreferences)[number];

const darkQuery = browser ? matchMedia('(prefers-color-scheme: dark)') : undefined;

function savedPreference(): ThemePreference {
	const saved = CookieManager.get(THEME_COOKIE_NAME);
	return saved === 'light' || saved === 'dark' ? saved : 'system';
}

let preference = $state<ThemePreference>(browser ? savedPreference() : 'system');
let systemDark = $state(darkQuery?.matches ?? false);

function resolved(): 'light' | 'dark' {
	if (preference !== 'system') return preference;
	return systemDark ? 'dark' : 'light';
}

/** Puts the theme class on <html>; app.html sets the same class before first paint. */
function apply(): void {
	if (!browser) return;
	const theme = resolved();
	const root = document.documentElement.classList;
	root.toggle('dark', theme === 'dark');
	root.toggle('light', theme === 'light');
}

// With "system", follow the OS when it switches between light and dark while the page is open.
darkQuery?.addEventListener('change', (event) => {
	systemDark = event.matches;
	apply();
});

export const theme = {
	/** What the reader picked; "system" until they pick something. */
	get preference(): ThemePreference {
		return preference;
	},

	/** Remembers an explicit choice in a cookie; "system" forgets it, so the OS decides again. */
	set(next: ThemePreference): void {
		preference = next;
		if (next === 'system') CookieManager.remove(THEME_COOKIE_NAME);
		else CookieManager.set(THEME_COOKIE_NAME, next);
		apply();
	}
};
