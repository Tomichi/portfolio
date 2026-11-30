/** Short, readable form of a URL for display: "https://www.linkedin.com/in/x/" -> "linkedin.com/in/x". */
export function displayUrl(url: string): string {
	return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}
