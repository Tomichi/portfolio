<script lang="ts">
	import Gmail from '$lib/icons/Gmail.svelte';
	import GoogleMaps from '$lib/icons/GoogleMaps.svelte';
	import LinkedIn from '$lib/icons/LinkedIn.svelte';
	import Github from '$lib/icons/Github.svelte';
	import Number from '$lib/icons/Number.svelte';
	import ContactRow from '$lib/components/ContactRow.svelte';
	interface Props {
		title: string;
		subtitle: string;
		email: string;
		location: string;
		availability: string;
		linkedInLink: string;
		githubLink: string;
		icoNumber: string;
		billingAddress: string;
	}
	let {
		title,
		subtitle,
		email,
		location,
		availability,
		linkedInLink,
		githubLink,
		icoNumber,
		billingAddress
	}: Props = $props();

	// "https://www.linkedin.com/in/x/" -> "linkedin.com/in/x"
	const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
</script>

<section id="contact" class="bg-muted/80 py-20">
	<div class="container mx-auto px-4">
		<div class="mx-auto mb-16 max-w-3xl text-center">
			<h2 class="mb-4 text-3xl font-bold">{title}</h2>
			<div class="mx-auto mb-8 h-1 w-20 bg-primary"></div>
			<p class="text-lg text-muted-foreground">{subtitle}</p>
		</div>

		<div class="mx-auto max-w-2xl">
			<div class="rounded-lg border border-border bg-card p-5 shadow-lg">
				<div class="grid gap-3">
					<ContactRow href="mailto:{email}" value={email}>
						<Gmail
							class="h-5 w-5 text-primary transition-all duration-300 group-hover:text-primary/90"
						/>
						<h3 class="text-lg font-medium">Email</h3>
					</ContactRow>
					<ContactRow href={linkedInLink} value={displayUrl(linkedInLink)}>
						<LinkedIn
							class="h-5 w-5 text-primary transition-all duration-300 group-hover:text-primary/90"
						/>
						<h3 class="text-lg font-medium">LinkedIn</h3>
					</ContactRow>
					<ContactRow href={githubLink} value={displayUrl(githubLink)}>
						<Github
							class="h-5 w-5 text-primary transition-all duration-300 group-hover:text-primary/90"
						/>
						<h3 class="text-lg font-medium">Github</h3>
					</ContactRow>
					<ContactRow value={location}>
						<GoogleMaps
							class="h-5 w-5 text-primary transition-all duration-300 group-hover:text-primary/90"
						/>
						<h3 class="text-lg font-medium">Location</h3>
					</ContactRow>
					<ContactRow value={billingAddress}>
						<GoogleMaps
							class="h-5 w-5 text-primary transition-all duration-300 group-hover:text-primary/90"
						/>
						<h3 class="text-lg font-medium">Billing address</h3>
					</ContactRow>
					<ContactRow value={icoNumber}>
						<Number
							class="h-5 w-5 text-primary transition-all duration-300 group-hover:text-primary/90"
						/>
						<h3 class="text-lg font-medium">IČO</h3>
					</ContactRow>

					<div class="mt-2 flex items-center justify-center">
						<span
							class="inline-flex max-w-full items-center gap-1.5 rounded-full bg-primary/10 px-4 py-1.5 text-center text-sm font-medium text-primary ring-1 ring-primary/20"
						>
							<span class="relative flex h-2 w-2 shrink-0">
								<span
									class="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-500 opacity-75"
								></span>
								<span class="relative inline-flex h-2 w-2 rounded-full bg-yellow-500"></span>
							</span>
							{availability}
						</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
