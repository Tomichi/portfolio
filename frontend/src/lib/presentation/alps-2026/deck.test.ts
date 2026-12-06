import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { slideOrder, slides } from './index.ts';

const staticDir = fileURLToPath(new URL('../../../../static', import.meta.url));

describe('Alps 2026 presentation', () => {
	it('presents every slide file once', () => {
		const files = readdirSync(new URL('./slides', import.meta.url)).map((file) =>
			file.replace(/\.html$/, '')
		);
		expect([...slideOrder].sort()).toEqual(files.sort());
		expect(new Set(slideOrder).size).toBe(slideOrder.length);
	});

	it('finds every photo of a slide, so the check below covers them all', () => {
		for (const slide of slides) {
			const imgTags = slide.html.match(/<img\b/g) ?? [];
			expect(slide.images, slide.name).toHaveLength(imgTags.length);
		}
	});

	it('only shows photos that are in static/', () => {
		for (const slide of slides) {
			for (const src of slide.images) {
				expect(existsSync(join(staticDir, src)), `${slide.name}: ${src}`).toBe(true);
			}
		}
	});

	it('leaves out the speaker notes', () => {
		for (const slide of slides) expect(slide.html, slide.name).not.toContain('<aside');
	});
});
