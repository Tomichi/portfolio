import { Theme, type ThemeType } from '#lib/theme/index.ts';

export const THEME_LABELS: Record<ThemeType, string> = {
	[Theme.LIGHT]: 'Light',
	[Theme.DARK]: 'Dark'
} as const;
