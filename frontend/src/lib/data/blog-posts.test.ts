import { describe, expect, it } from 'vitest';
import { blogPosts } from './blog-posts';

describe('blog posts', () => {
	it('reads every post from its Markdown frontmatter', () => {
		for (const post of blogPosts) {
			expect(post.slug).toMatch(/^[a-z0-9-]+$/);
			expect(post.title).toBeTruthy();
			expect(post.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
			expect(post.excerpt).toBeTruthy();
			expect(post.coverImage).toBeTruthy();
			expect(post.readingTime).toBeGreaterThan(0);
		}
	});

	it('lists the newest post first', () => {
		const dates = blogPosts.map((post) => post.date);
		expect(dates).toEqual([...dates].sort().reverse());
	});
});
