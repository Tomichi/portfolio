import { describe, expect, it } from 'vitest';
import { toSlides } from './slides.ts';

const files = {
	'./slides/title.html': '<section><h1>Title</h1></section>',
	// Prettier puts the attributes of a long tag on lines of their own.
	'./slides/photos.html': `<section>
	<img
		class="bg"
		src="/a.webp"
		alt="A"
	/>
	<img class="ph-r" src="/b.webp" alt="B" />
</section>`
};

describe('toSlides', () => {
	it('keeps the given order', () => {
		expect(toSlides(files, ['photos', 'title']).map((slide) => slide.name)).toEqual([
			'photos',
			'title'
		]);
	});

	it('finds every image, also when its attributes are on lines of their own', () => {
		const [photos, title] = toSlides(files, ['photos', 'title']);
		expect(photos.images).toEqual(['/a.webp', '/b.webp']);
		expect(title.images).toEqual([]);
	});

	it('fails on a slide with no file', () => {
		expect(() => toSlides(files, ['title', 'missing'])).toThrow('missing.html');
	});
});
