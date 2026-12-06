<script lang="ts">
	import Deck from '#lib/presentation/Deck.svelte';
	import { findPresentation } from '#lib/presentation/index.ts';
	import { slides } from '#lib/presentation/alps-2026/index.ts';
	import '#lib/presentation/alps-2026/deck.css';
</script>

<Deck presentation={findPresentation('alps-2026')} {slides} />
