<script setup lang="ts">
import BaseButton from '@/components/common/BaseButton.vue'
import BaseText from '@/components/common/BaseText.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import BaseInput from '@/components/common/BaseInput.vue'
import BaseTextArea from '@/components/common/BaseTextArea.vue'
import { useUpdateLandPlot } from '@/composables/useUpdateLandPlot'
import { computed, onMounted } from 'vue'
import { landUseOptions, topographyOptions } from '@/constants'
import BaseSelect from '@/components/common/BaseSelect.vue'
import { useLandPlotDetail } from '@/composables/useLandPlotDetail'
import { router } from '@/router'

const props = defineProps<{
	landId: string
}>()

const {
	loading: loadingLandPlot,
	error: landplotError,
	loadLandPlot,
} = useLandPlotDetail(parseInt(props.landId))

const emit = defineEmits<{
	(e: 'next', data: { landId: string | null }): void
}>()

const { form, isSubmitting, error, updateLandPlot } = useUpdateLandPlot(props, emit)

const descriptionModel = computed({
	get: () => form.value.description || '',
	set: (value: string) => {
		form.value.description = value
	},
})

const surfaceModel = computed({
	get: () => form.value.total_area || '',
	set: (value: string) => {
		form.value.total_area = value
	},
})

const landUseModel = computed({
	get: () => form.value.land_use || '',
	set: (value: string) => {
		form.value.land_use = value
	},
})

const topographyModel = computed({
	get: () => form.value.topography || '',
	set: (value: string) => {
		form.value.topography = value
	},
})

function handleNext() {
	updateLandPlot()
}

onMounted(async () => {
	if (props.landId && !isNaN(parseInt(props.landId))) {
		await loadLandPlot()
		if (!loadingLandPlot.value && landplotError.value) {
			// Si no hay errores, continuar al siguiente paso
			router.push({ name: 'not-found' })
		}
	} else {
		router.push({ name: 'not-found' })
	}
})
</script>

<template>
	<div class="grid gap-6 px-0 md:px-12">
		<div>
			<BaseTitle level="h2" variant="primary" size="2xl" weight="bold" align="center">
				Cuéntanos más sobre tu terreno
			</BaseTitle>
			<BaseText tag="p" variant="black" size="lg" weight="bold" align="center">
				¿Qué sabes del terreno?
			</BaseText>
		</div>
		<div class="grid gap-6 md:grid-cols-2">
			<BaseInput
				v-model="surfaceModel"
				id="landSurface"
				name="landSurface"
				type="text"
				label="Superficie (m²)"
				required
			/>
			<BaseSelect
				v-model="landUseModel"
				name="land_use"
				label="Uso del suelo"
				placeholder="Selecciona el uso"
				:options="landUseOptions"
			/>
			<div class="md:col-span-2">
				<BaseSelect
					v-model="topographyModel"
					name="topography"
					label="Topografía"
					placeholder="Selecciona la topografía"
					:options="topographyOptions"
				/>
			</div>
		</div>

		<BaseTextArea
			v-model="descriptionModel"
			id="landDescription"
			name="landDescription"
			label="Descripción adicional"
			required
		/>
		<BaseText tag="p" variant="error" size="xs" weight="normal" align="center">
			{{ error }}
		</BaseText>
		<BaseText tag="p" variant="muted" size="xs" weight="normal" align="center">
			Anota lo que tengas a la mano: medidas, servicios, tipo de uso, etc.
			<br />
			Puedes agregar información después desde tu panel.
		</BaseText>
		<BaseButton
			:disabled="isSubmitting"
			@click="handleNext"
			variant="primary"
			size="sm"
			class="w-fit m-auto"
		>
			{{ isSubmitting ? 'Guardando...' : 'Continuar' }}
		</BaseButton>
	</div>
</template>
