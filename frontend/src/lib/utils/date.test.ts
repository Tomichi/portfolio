import { afterAll, describe, expect, it } from 'vitest';
import { formatDate } from './date';

describe('formatDate', () => {
	const originalTz = process.env.TZ;
	afterAll(() => {
		process.env.TZ = originalTz;
	});

	it('shows the date as written, also for readers west of Greenwich', () => {
		process.env.TZ = 'America/Los_Angeles';
		expect(formatDate('2025-01-26')).toBe('January 26, 2025');
	});
});
