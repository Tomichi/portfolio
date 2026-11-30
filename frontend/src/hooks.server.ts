import { dev } from '$app/environment';
import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);

	// Errors are left to SvelteKit's own error handling and are not cached.
	if (!dev && response.ok) {
		response.headers.set('Cache-Control', 'max-age=3600');
	}

	return response;
};
