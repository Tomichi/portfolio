import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { presentations } from './index.ts';

describe('presentations', () => {
	it('each has a route and a cover photo', () => {
		for (const { slug, cover } of presentations) {
			const route = new URL(`../../routes/presentation/${slug}/+page.svelte`, import.meta.url);
			expect(existsSync(route), slug).toBe(true);
			expect(existsSync(new URL(`../../../static${cover}`, import.meta.url)), cover).toBe(true);
		}
	});

	it('are not named in robots.txt, which anyone can read', () => {
		const robots = readFileSync(new URL('../../../static/robots.txt', import.meta.url), 'utf8');
		expect(robots).not.toContain('presentation');
	});
});
