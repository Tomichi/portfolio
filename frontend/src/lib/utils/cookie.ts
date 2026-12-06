import { browser } from '$app/env';

export class CookieManager {
	static set(name: string, value: string, days: number = 365): void {
		if (!browser) return;
		const expires = new Date(Date.now() + days * 864e5).toUTCString();
		document.cookie = `${name}=${value};expires=${expires};path=/;SameSite=Strict`;
	}

	static get(name: string): string | undefined {
		if (!browser) return undefined;
		// Match "name=" exactly, so "theme" does not pick up "theme-preference".
		const row = document.cookie.split('; ').find((row) => row.startsWith(`${name}=`));
		return row?.slice(name.length + 1);
	}

	static remove(name: string): void {
		if (!browser) return;
		document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;SameSite=Strict`;
	}
}
