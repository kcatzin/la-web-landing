<template>
	<AppTemporalLayout>
		<HeroSection />
		<AnimatedLottie :animationData="constructionJSON" />
	</AppTemporalLayout>
</template>

<script setup lang="ts">
import AppTemporalLayout from '@/components/layout/AppTemporalLayout.vue'
import HeroSection from '@/components/ui/HeroSection.vue'
import AnimatedLottie from '@/components/ui/AnimatedLottie.vue'
import constructionJSON from '@/assets/animations/construction.json'
</script>
