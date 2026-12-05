<script lang="ts">
	interface Props {
		title: string;
		subtitle: string;
	}

	let { title, subtitle }: Props = $props();
</script>

<div class="mx-auto mb-16 max-w-3xl text-center">
	<h2 class="mb-4 text-3xl font-bold">{title}</h2>
	<div class="mx-auto mb-8 h-1 w-20 bg-primary"></div>
	<p class="text-lg text-muted-foreground">{subtitle}</p>
</div>
