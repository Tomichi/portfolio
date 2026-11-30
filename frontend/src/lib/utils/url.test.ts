import { describe, expect, it } from 'vitest';
import { displayUrl } from './url';

describe('displayUrl', () => {
	it('strips protocol, www and trailing slash', () => {
		expect(displayUrl('https://www.linkedin.com/in/tomáš-michna-69760290/')).toBe(
			'linkedin.com/in/tomáš-michna-69760290'
		);
	});

	it('keeps the path of URLs without www', () => {
		expect(displayUrl('https://github.com/tomichi')).toBe('github.com/tomichi');
	});

	it('handles plain http', () => {
		expect(displayUrl('http://example.com/')).toBe('example.com');
	});

	it('leaves values that are not URLs untouched', () => {
		expect(displayUrl('contact@tomas-michna.com')).toBe('contact@tomas-michna.com');
	});
});
