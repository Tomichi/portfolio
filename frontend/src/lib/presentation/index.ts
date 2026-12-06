/**
 * The talks listed at /presentation. Each one has its own route, /presentation/<slug>, which
 * imports its slides and styles, so this list stays light.
 */
export interface Presentation {
	slug: string;
	title: string;
	description: string;
	/** Language of the title, description and slides, for the lang attribute. */
	lang: string;
	cover: string;
}

export const presentations: Presentation[] = [
	{
		slug: 'alps-2026',
		title: 'Alpy 2026 – 12 dní, 3 masivy',
		description:
			'Dvanáct dní v Alpách: Bernina, Monte Rosa a Matterhorn. Prezentace z výpravy v létě 2026.',
		lang: 'cs',
		cover: '/presentation/alps-2026/cover.webp'
	}
];

export function findPresentation(slug: string): Presentation {
	const presentation = presentations.find((p) => p.slug === slug);
	if (!presentation) throw new Error(`Unknown presentation ${slug}`);
	return presentation;
}
