import { describe, expect, it } from 'vitest';
import { blogPosts } from '#lib/data/blog-posts.ts';
import { load as loadBlogPost } from './blog/[name]/+page';
import { GET as getSitemap } from './sitemap.xml/+server';
import { GET as getHealth } from './health/+server';

// The handlers only use the fields passed here; the rest of the SvelteKit event is irrelevant.
type BlogLoadEvent = Parameters<typeof loadBlogPost>[0];
const serverEvent = {} as never;

describe('blog post page', () => {
	it('loads an existing post by slug', async () => {
		const post = blogPosts[0];
		const data = await loadBlogPost({ params: { name: post.slug } } as unknown as BlogLoadEvent);
		expect(data).toMatchObject({ post });
		expect(data?.Body).toBeTypeOf('function');
	});

	it('returns 404 for an unknown slug', async () => {
		await expect(
			loadBlogPost({ params: { name: 'does-not-exist' } } as unknown as BlogLoadEvent)
		).rejects.toMatchObject({ status: 404 });
	});
});

describe('sitemap.xml', () => {
	it('leaves out the presentations, which are reachable by link only', async () => {
		const xml = await (await getSitemap(serverEvent)).text();
		expect(xml).not.toContain('/presentation');
	});

	it('is served as XML', async () => {
		const response = await getSitemap(serverEvent);
		expect(response.headers.get('Content-Type')).toBe('application/xml');
	});

	it('lists the home page, the blog and every blog post', async () => {
		const xml = await (await getSitemap(serverEvent)).text();
		const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);

		expect(urls).toContain('https://tomas-michna.com');
		expect(urls).toContain('https://tomas-michna.com/blog');
		for (const post of blogPosts) {
			expect(urls).toContain(`https://tomas-michna.com/blog/${post.slug}`);
		}
	});
});

describe('health check', () => {
	it('responds with 200 OK', async () => {
		const response = await getHealth(serverEvent);
		expect(response.status).toBe(200);
		expect(await response.text()).toBe('OK');
	});
});
