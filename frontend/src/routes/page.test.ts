import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import HomePage from './+page.svelte';
import { load as loadHome } from './+page';
import BlogPostPage from './blog/[name]/+page.svelte';
import { blogPosts, loadPostBody } from '#lib/data/blog-posts.ts';

const meta = (head: string, attr: 'name' | 'property', key: string) =>
	head.match(new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`))?.[1];

describe('home page head', () => {
	const { head } = render(HomePage, { props: { data: loadHome() } as never });

	it('has a title and a meta description', () => {
		expect(head).toContain('<title>Tomáš Michna – Data engineer / R&amp;D</title>');
		expect(meta(head, 'name', 'description')).toBeTruthy();
	});

	it('has a canonical URL and link preview tags', () => {
		expect(head).toContain('<link rel="canonical" href="https://tomas-michna.com/"');
		expect(meta(head, 'property', 'og:url')).toBe('https://tomas-michna.com/');
		expect(meta(head, 'property', 'og:image')).toBe('https://tomas-michna.com/og-image.jpg');
		expect(meta(head, 'name', 'twitter:card')).toBe('summary_large_image');
	});

	it('describes the person as JSON-LD', () => {
		const json = head.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1];
		const person = JSON.parse(json ?? 'null');
		expect(person).toMatchObject({ '@type': 'Person', name: 'Tomáš Michna' });
		expect(person.sameAs).toHaveLength(2);
	});
});

const post = blogPosts[0];
const Body = await loadPostBody(post.slug);

describe('blog post page', () => {
	const { head, body } = render(BlogPostPage, { props: { data: { post, Body } } as never });

	it('is an article with an absolute canonical URL and cover image', () => {
		expect(meta(head, 'property', 'og:type')).toBe('article');
		expect(meta(head, 'property', 'og:url')).toBe(`https://tomas-michna.com/blog/${post.slug}`);
		expect(meta(head, 'property', 'og:image')).toMatch(/^https:\/\/tomas-michna\.com\//);
		expect(meta(head, 'property', 'article:published_time')).toBe(post.date);
	});

	it('renders the Markdown body', () => {
		expect(body).toContain("That's why I chose this path.");
	});
});
