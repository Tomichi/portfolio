export interface Slide {
	name: string;
	html: string;
	/** Paths of the images the slide shows, so the next slide can be fetched ahead. */
	images: string[];
}

/**
 * The slides of a deck, in the given order, from its slide files as import.meta.glob returns
 * them with `query: '?raw'`, keyed `./slides/<name>.html`.
 */
export function toSlides(files: Record<string, string>, order: string[]): Slide[] {
	return order.map((name) => {
		const html = files[`./slides/${name}.html`];
		if (html === undefined) throw new Error(`Slide ${name}.html is missing`);
		// Attributes may be on lines of their own (Prettier wraps long tags), hence \s before src.
		const images = [...html.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/g)].map((match) => match[1]);
		return { name, html, images };
	});
}
