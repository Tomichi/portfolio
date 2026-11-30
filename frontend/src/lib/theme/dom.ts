import { browser } from '$app/env';
import type { ThemeType } from '#lib/theme/types.ts';
import { Theme } from '#lib/theme/types.ts';

export class ThemeDOM {
	static update(theme: ThemeType): void {
		if (!browser) return;
		const root = document.documentElement;
		root.classList.remove(...Object.values(Theme));
		root.classList.add(theme);
	}

	static getSystemPreference(): ThemeType {
		return browser && window.matchMedia('(prefers-color-scheme: dark)').matches
			? Theme.DARK
			: Theme.LIGHT;
	}
}
