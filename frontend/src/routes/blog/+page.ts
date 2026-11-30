import type { PageLoad } from './$types';
import { blogPosts } from '#lib/data/blog-posts.ts';

export const load: PageLoad = async () => {
	return {
		posts: blogPosts
	};
};
