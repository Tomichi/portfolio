<script lang="ts">
	import Card from './Card.svelte';
	import SectionHeader from './SectionHeader.svelte';
	import type { Skill, Achievement, Certification, Education, Language, Hobby } from './types';

	interface Props {
		title: string;
		subtitle: string;
		professionalSummary: string;
		education: Education[];
		certifications: Certification[];
		skills: Skill[];
		achievements: Achievement[];
		languages: Language[];
		hobbies: Hobby[];
	}

	let {
		title,
		subtitle,
		professionalSummary,
		education,
		certifications,
		skills,
		achievements,
		languages,
		hobbies
	}: Props = $props();
</script>

<section id="about" class="bg-muted/80 py-20">
	<div class="container mx-auto px-4">
		<SectionHeader {title} {subtitle} />

		<div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
			<!-- Left Column -->
			<div class="space-y-6">
				<!-- Professional Summary -->
				<Card title="Professional summary">
					<p class="leading-relaxed text-muted-foreground">
						{professionalSummary}
					</p>
				</Card>

				<Card title="Education">
					{#each education as edu (edu.degree)}
						<div class="mb-6 space-y-3">
							<div class="flex items-start gap-4">
								{#if edu.logo}
									<img
										src={edu.logo}
										alt={edu.institution}
										width="48"
										height="48"
										loading="lazy"
										class="h-12 w-12 shrink-0"
									/>
								{/if}
								<div>
									<h4 class="text-lg font-medium">{edu.degree}</h4>
									<p class="text-sm text-muted-foreground">
										{edu.institution} • {edu.period}
									</p>
								</div>
							</div>

							<!-- Thesis and awards in one row; flex gap keeps the spacing around the bullets even -->
							<div class="flex flex-wrap items-center gap-x-2 text-sm">
								{#each [...(edu.thesis ? [edu.thesis] : []), ...edu.awards] as item, i (item.name)}
									{#if i > 0}
										<span aria-hidden="true">•</span>
									{/if}
									{#if item.url}
										<a
											href={item.url}
											class="text-primary hover:underline"
											target="_blank"
											rel="noopener noreferrer"
										>
											{item.name}
										</a>
									{:else}
										<span class="text-primary">{item.name}</span>
									{/if}
								{/each}
							</div>
							<p class="text-sm text-muted-foreground">
								{edu.description}
							</p>
						</div>
					{/each}
				</Card>

				<!-- Certifications -->
				<Card title="Professional certifications">
					<div class="space-y-6">
						{#each certifications as cert (cert.issuer)}
							<div class="space-y-3">
								<h4 class="text-lg font-medium">{cert.issuer}</h4>
								<ul class="space-y-2">
									{#each cert.credentials as cred (cred.name)}
										<li class="text-sm">
											<div class="font-medium">{cred.name}</div>
											<div class="text-muted-foreground">
												Issued {cred.date}
											</div>
										</li>
									{/each}
								</ul>
							</div>
						{/each}
					</div>
				</Card>

				<!-- Hobbies & Interests -->
				<Card title="Hobbies & interests">
					<div class="space-y-4">
						{#each hobbies as hobby (hobby.name)}
							<div>
								<h4 class="text-base font-medium text-primary">{hobby.name}</h4>
								{#if hobby.description}
									<p class="mt-1 text-sm text-muted-foreground">{hobby.description}</p>
								{/if}
							</div>
						{/each}
					</div>
				</Card>
			</div>

			<!-- Right Column -->
			<div class="space-y-6">
				{#each skills as { category, items } (category)}
					<Card title={category}>
						<div class="flex flex-wrap gap-2">
							{#each items as skill (skill)}
								<span class="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
									{skill}
								</span>
							{/each}
						</div>
					</Card>
				{/each}

				<!-- Achievements -->
				<Card title="Additional achievements">
					<ul class="space-y-3 text-muted-foreground">
						{#each achievements as achievement (achievement.text)}
							<li class="flex items-start">
								<span class="mr-2 text-primary">→</span>
								<span>{achievement.text}</span>
							</li>
						{/each}
					</ul>
				</Card>

				<!-- Languages -->
				<Card title="Languages">
					<div class="space-y-3">
						{#each languages as lang (lang.name)}
							<div class="flex items-center justify-between">
								<span class="font-medium">{lang.emoji} {lang.name}</span>
								<div class="text-sm">
									<span class="text-primary">{lang.level}</span>
								</div>
							</div>
						{/each}
					</div>
				</Card>
			</div>
		</div>
	</div>
</section>
