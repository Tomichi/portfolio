<script lang="ts">
	import Hero from '#lib/components/Hero.svelte';
	import AboutMe from '#lib/components/AboutMe.svelte';
	import Experience from '#lib/components/Experience.svelte';
	import Contact from '#lib/components/Contact.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { SITE_URL } from '#lib/site.ts';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	// Structured data so search engines know this page is about a person.
	// "<" is escaped so the JSON can never close the surrounding <script> tag.
	const personJsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'Person',
			name: data.profile.name,
			jobTitle: data.profile.role,
			url: SITE_URL,
			image: `${SITE_URL}/og-image.jpg`,
			email: `mailto:${data.profile.contact.email}`,
			address: { '@type': 'PostalAddress', addressLocality: 'Prague', addressCountry: 'CZ' },
			sameAs: [data.profile.contact.linkedInLink, data.profile.contact.githubLink]
		}).replace(/</g, '\\u003c')
	);
</script>

<Seo
	title="{data.profile.name} – {data.profile.role}"
	description="Data engineer & computer vision specialist with strong mathematical foundation."
	path="/"
/>

<svelte:head>
	<!-- JSON built above from our own profile data, not user input -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${personJsonLd}</script>`}
</svelte:head>

<Hero
	name={data.profile.name}
	role={data.profile.role}
	buttonText="Get in Touch"
	buttonHref="#contact"
/>
<AboutMe
	title="About me"
	subtitle="Data engineer & computer vision specialist with strong mathematical foundation"
	professionalSummary={data.profile.professionalSummary}
	education={data.education}
	skills={data.skills}
	achievements={data.achievements}
	certifications={data.certifications}
	languages={data.languages}
	hobbies={data.hobbies}
/>
<Experience projects={data.projects} />
<Contact
	title="Let's connect"
	subtitle="Seeking solutions to interesting tech puzzles? Drop me a line."
	email={data.profile.contact.email}
	location={data.profile.contact.location}
	availability={data.profile.contact.availability}
	linkedInLink={data.profile.contact.linkedInLink}
	githubLink={data.profile.contact.githubLink}
	icoNumber={data.profile.contact.icoNumber}
	billingAddress={data.profile.contact.billingAddress}
/>
