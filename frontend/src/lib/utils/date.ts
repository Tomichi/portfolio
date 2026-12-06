/**
 * "2025-01-26" -> "January 26, 2025". Formatted in UTC: a date-only ISO string means midnight
 * UTC, so formatting it in the reader's time zone would show the previous day west of Greenwich
 * (and differ from the prerendered HTML).
 */
export function formatDate(isoDate: string): string {
	return new Date(isoDate).toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		timeZone: 'UTC'
	});
}
