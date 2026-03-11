<script setup lang="ts">
import BaseButton from '@/components/common/BaseButton.vue'
import BaseText from '@/components/common/BaseText.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import { router } from '@/router'
import { inject } from 'vue'
import AnimatedLottie from '@/components/ui/AnimatedLottie.vue'
import successJson from '@/assets/animations/success.json'

defineProps<{
	landId: string | null
}>()

const resetView = inject<() => void>('resetView')

const handleNewLand = () => {
	if (resetView) {
		resetView()
	} else {
		// Fallback si no hay resetView disponible
		window.location.href = '/terreno/crear'
	}
}
</script>

<template>
	<div class="grid gap-3 px-0 md:px-28">
		<BaseTitle level="h2" variant="primary" size="2xl" weight="bold" align="center">
			¡Terreno registrado!
		</BaseTitle>

		<AnimatedLottie :animationData="successJson" class="max-w-sm m-auto" />

		<BaseText tag="p" variant="black" size="lg" weight="bold" align="center">
			¡Listo! Tu terreno ya forma parte del mundo Landora
		</BaseText>

		<BaseText tag="p" variant="primary" size="xs" weight="normal" align="center">
			Lo que acabas de registrar es más que un dato. Es tu pedacito del planeta.
		</BaseText>

		<div class="flex justify-between">
			<BaseButton
				variant="primary"
				size="sm"
				@click="router.push({ name: 'land', params: { id: landId } })"
			>
				Ver mi terreno
			</BaseButton>
			<BaseButton variant="outline" size="sm" @click="handleNewLand">
				Subir otro terreno
			</BaseButton>
		</div>
	</div>
</template>
