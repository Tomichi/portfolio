import {
	achievements,
	certifications,
	education,
	hobbies,
	languages,
	profile,
	projects,
	skills
} from '#lib/data/profile.ts';

export function load() {
	return {
		education,
		skills,
		achievements,
		certifications,
		languages,
		hobbies,
		projects,
		profile
	};
}
