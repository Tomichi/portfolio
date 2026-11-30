import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import Page from './+page.svelte';
import { load } from './+page';

describe('home page', () => {
	it('has a title and a meta description', () => {
		const { head } = render(Page, { props: { data: load() } as never });
		expect(head).toContain('<title>Tomáš Michna – Data engineer / R&amp;D</title>');
		expect(head).toMatch(/<meta name="description" content="[^"]+"/);
	});
});
