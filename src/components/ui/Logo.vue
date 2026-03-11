<template>
	<img :src="`/logo-${props.theme}.svg`" alt="Landora logo" class="w-[80px] md:w-[150px] logo" />
</template>

<script setup lang="ts">
const props = defineProps({
	theme: {
		type: String,
		default: 'light',
	},
})
</script>
