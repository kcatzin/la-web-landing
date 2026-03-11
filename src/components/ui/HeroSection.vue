<template>
	<section class="w-full mx-auto">
		<h1 class="text-5xl font-bold text-white mb-6">
			Muy pronto tu tierra tendrá su propio espacio
			<span class="text-landora-accent">digital</span>.
		</h1>
		<p class="text-xl text-white">Organiza, visualiza y dale valor a lo que es tuyo.</p>
		<p class="text-xl text-white font-bold mb-6">Landora está por llegar.</p>

		<div class="mt-8">
			<p class="text-xl text-white mb-4">¡Ya casi iniciamos! Entérate tú primero.</p>
			<NewsletterForm :action-text="'Ser parte del futuro'" size="md" />
		</div>
	</section>
</template>

<script setup lang="ts">
import NewsletterForm from '@/components/forms/NewsletterForm.vue'
</script>
