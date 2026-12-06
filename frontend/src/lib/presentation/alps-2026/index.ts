/**
 * "Alpy 2026", a talk about twelve days in the Alps, exported from Claude Slides.
 * Each slide is the deck's own HTML (a 1920×1080 <section>) without its speaker notes;
 * its photos are in static/presentation/alps-2026.
 */

const files = import.meta.glob<string>('./slides/*.html', {
	query: '?raw',
	import: 'default',
	eager: true
});

/** Slide file names, in the order they are presented. */
export const slideOrder = [
	'cover',
	'trasa',
	'bernina',
	'tschierva',
	'biancograt',
	'hrana',
	'bianco',
	'bernina-vrchol',
	'marco-rosa',
	'palu',
	'medvidci',
	'kemp',
	'monterosa',
	'lyskamm',
	'lyskamm-west',
	'obzor',
	'balmenhorn',
	'corno-nero',
	'giordani',
	'sestup',
	'cervino',
	'stin',
	'vrchol',
	'vyhled',
	'navrat',
	'cisla',
	'dachstein'
];

export interface Slide {
	name: string;
	html: string;
	/** Paths of the images the slide shows, so the next slide can be fetched ahead. */
	images: string[];
}

export const slides: Slide[] = slideOrder.map((name) => {
	const html = files[`./slides/${name}.html`];
	if (html === undefined) throw new Error(`Slide ${name}.html is missing`);
	// Attributes may be on lines of their own (Prettier wraps long tags), hence \s before src.
	const images = [...html.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/g)].map((match) => match[1]);
	return { name, html, images };
});
