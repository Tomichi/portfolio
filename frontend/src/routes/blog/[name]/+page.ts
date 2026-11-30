import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { blogPosts } from '#lib/data/blog-posts.ts';

export const load: PageLoad = async ({ params }) => {
	const post = blogPosts.find((p) => p.slug === params.name);

	if (!post) {
		error(404, 'Blog post not found');
	}

	return {
		post
	};
};
