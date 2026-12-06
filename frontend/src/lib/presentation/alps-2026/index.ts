/**
 * "Alpy 2026", a talk about twelve days in the Alps, exported from Claude Slides.
 * Each slide is the deck's own HTML (a 1920×1080 <section>) without its speaker notes;
 * its photos are in static/presentation/alps-2026.
 */

import { toSlides } from '#lib/presentation/slides.ts';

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

export const slides = toSlides(files, slideOrder);
