import { existsSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { slideOrder, slides } from './index.ts';

const staticDir = new URL('../../../../static', import.meta.url).pathname;

describe('Alpy 2026 presentation', () => {
	it('presents every slide file once', () => {
		const files = readdirSync(new URL('./slides', import.meta.url)).map((f) =>
			f.replace(/\.html$/, '')
		);
		expect([...slideOrder].sort()).toEqual(files.sort());
		expect(new Set(slideOrder).size).toBe(slideOrder.length);
	});

	it('only shows photos that are in static/', () => {
		for (const slide of slides) {
			for (const src of slide.images) {
				expect(existsSync(staticDir + src), `${slide.name}: ${src}`).toBe(true);
			}
		}
	});

	it('leaves out the speaker notes', () => {
		for (const slide of slides) expect(slide.html, slide.name).not.toContain('<aside');
	});
});
