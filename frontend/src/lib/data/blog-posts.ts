import type { Component } from 'svelte';
import type { DocumentText } from 'mdsvex';

/**
 * Blog posts are Markdown files in src/lib/posts; the file name is the slug. The frontmatter
 * holds the title, ISO date, excerpt, tags and the cover image (a file in lib/assets/images).
 */
export interface BlogPost {
	slug: string;
	title: string;
	date: string;
	readingTime: number;
	excerpt: string;
	coverImage: string;
	tags: string[];
}

interface Frontmatter {
	title: string;
	date: string;
	excerpt: string;
	cover: string;
	tags: string[];
}

const WORDS_PER_MINUTE = 200;

const metadata = import.meta.glob<Frontmatter>('/src/lib/posts/*.md', {
	eager: true,
	query: '?metadata',
	import: 'metadata'
});
const texts = import.meta.glob<DocumentText>('/src/lib/posts/*.md', {
	eager: true,
	query: '?text',
	import: 'default'
});
const bodies = import.meta.glob<Component>('/src/lib/posts/*.md', { import: 'default' });
const images = import.meta.glob<string>('/src/lib/assets/images/*', {
	eager: true,
	query: '?url',
	import: 'default'
});

const slugOf = (path: string) => path.slice(path.lastIndexOf('/') + 1, -'.md'.length);

function readingTime(text: string): number {
	const words = text.split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/** Newest first. */
export const blogPosts: BlogPost[] = Object.entries(metadata)
	.map(([path, { title, date, excerpt, cover, tags }]) => {
		const coverImage = images[`/src/lib/assets/images/${cover}`];
		if (!coverImage) throw new Error(`${path}: cover image "${cover}" not found`);
		return {
			slug: slugOf(path),
			title,
			date,
			excerpt,
			coverImage,
			tags,
			readingTime: readingTime(texts[path].text)
		};
	})
	.sort((a, b) => b.date.localeCompare(a.date));

/** The rendered body of a post, loaded only on its own page. */
export async function loadPostBody(slug: string): Promise<Component | undefined> {
	return bodies[`/src/lib/posts/${slug}.md`]?.();
}
