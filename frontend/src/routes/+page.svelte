<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import AboutMe from '$lib/components/AboutMe.svelte';
	import Experience from '$lib/components/Experience.svelte';
	import Contact from '$lib/components/Contact.svelte';
	import type { PageData } from './$types';

	export let data: PageData;
</script>

<svelte:head>
	<title>{data.profile.name} – {data.profile.role}</title>
	<meta
		name="description"
		content="Data engineer & computer vision specialist with strong mathematical foundation."
	/>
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
