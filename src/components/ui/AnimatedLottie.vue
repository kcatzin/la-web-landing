<template>
	<div class="w-full">
		<Vue3Lottie
			class="mx-auto max-w-[400px] lg:max-w-none"
			:width="width"
			:animationData="animationData"
			:loop="loop"
			:autoplay="autoplay"
		/>
	</div>
</template>

<script setup lang="ts">
import { Vue3Lottie } from 'vue3-lottie'

interface Props {
	animationData: any
	width?: string
	loop?: boolean
	autoplay?: boolean
}

withDefaults(defineProps<Props>(), {
	width: '90%',
	loop: true,
	autoplay: true,
})
</script>
