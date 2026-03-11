<template>
	<div class="bg-landora-primary min-h-screen">
		<AppHeader :theme="'dark'" />
		<main
			class="mx-auto max-w-5xl py-12 md:py-24 px-6 sm:py-32 lg:px-8 grid lg:grid-cols-2 bg-landora-primary items-center gap-12 md:gap-4"
		>
			<slot />
		</main>
	</div>
</template>

<script setup lang="ts">
import AppHeader from './AppHeader.vue'
</script>
