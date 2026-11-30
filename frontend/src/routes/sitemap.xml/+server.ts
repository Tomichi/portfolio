import type { RequestHandler } from './$types';
import { blogPosts } from '#lib/data/blog-posts.ts';
import { SITE_URL } from '#lib/site.ts';

export const prerender = true;

export const GET: RequestHandler = async () => {
	const urls: { loc: string; lastmod?: string }[] = [
		{ loc: SITE_URL },
		{ loc: `${SITE_URL}/blog` },
		...blogPosts.map((post) => ({ loc: `${SITE_URL}/blog/${post.slug}`, lastmod: post.date }))
	];

	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...urls.map(({ loc, lastmod }) =>
			lastmod
				? `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`
				: `  <url><loc>${loc}</loc></url>`
		),
		'</urlset>'
	].join('\n');

	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
