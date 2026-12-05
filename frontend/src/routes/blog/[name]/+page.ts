import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageLoad } from './$types';
import { blogPosts, loadPostBody } from '#lib/data/blog-posts.ts';

export const entries: EntryGenerator = () => blogPosts.map((post) => ({ name: post.slug }));

export const load: PageLoad = async ({ params }) => {
	const post = blogPosts.find((p) => p.slug === params.name);
	const Body = post && (await loadPostBody(post.slug));

	if (!post || !Body) {
		error(404, 'Blog post not found');
	}

	return { post, Body };
};
