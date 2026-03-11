<script setup lang="ts">
import BaseButton from '@/components/common/BaseButton.vue'
import BaseInput from '@/components/common/BaseInput.vue'
import BaseText from '@/components/common/BaseText.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import { useCreateLandPlot } from '@/composables/useCreateLandPlot'

const emit = defineEmits<{
	(e: 'next', data: { name: string }): void
}>()

const { form, isSubmitting, error, createLandPlot } = useCreateLandPlot(emit)
</script>

<template>
	<div class="grid gap-6 px-0 md:px-12">
		<div>
			<BaseTitle level="h2" variant="primary" size="2xl" weight="bold" align="center">
				¡Vamos a empezar!
			</BaseTitle>
			<BaseText tag="p" variant="black" size="lg" weight="bold" align="center">
				¿Cómo quieres llamar a tu terreno?
			</BaseText>
		</div>
		<BaseInput
			v-model="form.name"
			id="landName"
			name="landName"
			type="text"
			label="Nombre del terreno"
			required
		/>
		<BaseText tag="p" variant="error" size="xs" weight="normal" align="center">
			{{ error }}
		</BaseText>
		<BaseText tag="p" variant="muted" size="xs" weight="normal" align="center">
			No tiene que ser perfecto. Puedes cambiarlo más adelante.
			<br />
			Ejemplo: "Mi parcelita de Yucatán" o "Terreno en la costa"
		</BaseText>
		<BaseButton
			:disabled="isSubmitting"
			@click="createLandPlot"
			variant="primary"
			size="sm"
			class="w-fit m-auto"
		>
			Continuar
		</BaseButton>
	</div>
</template>
