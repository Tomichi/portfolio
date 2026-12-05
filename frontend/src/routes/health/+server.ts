import type { RequestHandler } from '@sveltejs/kit';

// Answered by the running server on each request, so it really says the server is up.
export const prerender = false;

export const GET: RequestHandler = async () => {
	return new Response('OK', { status: 200 });
};
