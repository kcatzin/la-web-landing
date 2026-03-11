<template>
	<div class="min-h-screen bg-white grid grid-rows-[1fr_auto]">
		<AppHeader :theme="'light'" />
		<main class="w-full mt-[68px]">
			<slot />
		</main>
		<AppFooter :theme="'dark'" />
	</div>
	<ConfirmModal />
</template>

<script setup lang="ts">
import AppFooter from './AppFooter.vue'
import AppHeader from './AppHeader.vue'
import ConfirmModal from '@/components/ui/ConfirmModal.vue'
</script>
