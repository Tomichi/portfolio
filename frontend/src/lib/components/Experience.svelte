<script lang="ts">
	import Card from './Card.svelte';
	import SectionHeader from './SectionHeader.svelte';
	import type { Project } from './types';

	interface Props {
		projects: Project[];
	}

	let { projects }: Props = $props();
</script>

<section id="work-experience" class="bg-background py-20">
	<div class="container mx-auto px-4">
		<SectionHeader title="Work experience" subtitle="Key projects and professional experiences" />

		<!-- A timeline, newest first: every job is in the page, for readers and search engines alike -->
		<ol class="mx-auto max-w-3xl space-y-8 border-l-2 border-primary/20 pl-6 sm:pl-8">
			{#each projects as project (project.company)}
				<li class="relative">
					<span
						class="absolute top-10.5 -left-[calc(1.5rem+7px)] h-3 w-3 rounded-full bg-primary ring-4 ring-background sm:-left-[calc(2rem+7px)]"
						aria-hidden="true"
					></span>
					<Card>
						<div class="flex items-start gap-4">
							{#if project.logo}
								<img
									src={project.logo}
									alt=""
									width="48"
									height="48"
									loading="lazy"
									class="h-12 w-12 shrink-0"
								/>
							{/if}
							<div>
								<h3 class="text-lg font-medium">
									{#if project.companyUrl}
										<a
											href={project.companyUrl}
											target="_blank"
											rel="noopener noreferrer"
											class="hover:underline"
										>
											{project.company}
										</a>
									{:else}
										{project.company}
									{/if}
								</h3>
								<p class="text-sm text-muted-foreground">
									{project.position} • {project.period}
								</p>
							</div>
						</div>

						<p class="mt-4 text-muted-foreground">{project.description}</p>

						<div class="mt-4 grid gap-4 sm:grid-cols-2">
							<div class="space-y-2">
								<h4 class="text-sm font-medium">Technologies</h4>
								<div class="flex flex-wrap gap-2">
									{#each project.technologies as tech (tech)}
										<span class="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs text-primary">
											{tech}
										</span>
									{/each}
								</div>
							</div>

							<div class="space-y-2">
								<h4 class="text-sm font-medium">Key achievements</h4>
								<ul class="space-y-1">
									{#each project.highlights as highlight (highlight)}
										<li class="flex items-start text-sm text-muted-foreground">
											<span class="mr-2 text-primary" aria-hidden="true">→</span>
											<span>{highlight}</span>
										</li>
									{/each}
								</ul>
							</div>
						</div>
					</Card>
				</li>
			{/each}
		</ol>
	</div>
</section>
