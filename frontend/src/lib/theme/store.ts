import { writable, type Writable } from 'svelte/store';
import { browser } from '$app/env';
import { Theme, type ThemeType } from '#lib/theme/types.ts';
import { CookieManager } from '#lib/utils/cookie.ts';
import { ThemeDOM } from '#lib/theme/dom.ts';
import { THEME_COOKIE_NAME } from '#lib/theme/constants.ts';

class ThemeStore {
	private store: Writable<ThemeType>;

	constructor() {
		this.store = writable<ThemeType>(Theme.LIGHT);
		if (browser) {
			this.initialize();
		}
	}

	private initialize(): void {
		const savedTheme = CookieManager.get(THEME_COOKIE_NAME) as ThemeType | undefined;
		const initialTheme =
			savedTheme && Object.values(Theme).includes(savedTheme)
				? savedTheme
				: ThemeDOM.getSystemPreference();

		// Only apply it: the system preference must not be saved as if the user had chosen it,
		// otherwise later changes of the OS theme would be ignored.
		this.apply(initialTheme);
	}

	/** Explicit choice from the theme toggle; remembered in a cookie. */
	public setTheme(theme: ThemeType): void {
		this.apply(theme);
		CookieManager.set(THEME_COOKIE_NAME, theme);
	}

	private apply(theme: ThemeType): void {
		if (!Object.values(Theme).includes(theme)) {
			throw new Error(`Invalid theme: ${theme}`);
		}

		this.store.set(theme);
		ThemeDOM.update(theme);
	}

	public subscribe(run: (value: ThemeType) => void) {
		return this.store.subscribe(run);
	}

	public getCurrentTheme(): ThemeType {
		let currentTheme: ThemeType;
		this.store.subscribe((value) => {
			currentTheme = value;
		})();
		return currentTheme!;
	}
}

export const themeStore = new ThemeStore();
