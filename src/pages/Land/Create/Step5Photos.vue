<script setup lang="ts">
import BaseButton from '@/components/common/BaseButton.vue'
import BasePhotoFile from '@/components/common/BasePhotoFile.vue'
import BaseText from '@/components/common/BaseText.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import { useUpdateLandPlot } from '@/composables/useUpdateLandPlot'
import { useLandPlotDetail } from '@/composables/useLandPlotDetail'
import { router } from '@/router'
import { onMounted } from 'vue'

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

// Inicializar el array de fotos si no existe
if (!form.value.photos) {
	form.value.photos = []
}

// Función para actualizar foto específica
const updatePhoto = (index: number, file: File | null) => {
	if (!form.value.photos) {
		form.value.photos = []
	}

	// Asegurar que el array tenga el tamaño correcto
	while (form.value.photos.length <= index) {
		form.value.photos.push(null)
	}

	form.value.photos[index] = file
}

// Función para obtener foto específica
const getPhoto = (index: number): File | null => {
	return form.value.photos?.[index] || null
}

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
		<BaseTitle level="h2" variant="primary" size="2xl" weight="bold" align="center">
			¡Queremos ver tu terreno!
		</BaseTitle>

		<div class="grid md:grid-cols-2 gap-4 items-center">
			<BasePhotoFile
				id="landPhoto1"
				:model-value="getPhoto(0)"
				@update:model-value="(file) => updatePhoto(0, file)"
			/>

			<div class="grid md:grid-cols-2 gap-4">
				<BasePhotoFile
					id="landPhoto2"
					:model-value="getPhoto(1)"
					@update:model-value="(file) => updatePhoto(1, file)"
				/>

				<BasePhotoFile
					id="landPhoto3"
					:model-value="getPhoto(2)"
					@update:model-value="(file) => updatePhoto(2, file)"
				/>

				<BasePhotoFile
					id="landPhoto4"
					:model-value="getPhoto(3)"
					@update:model-value="(file) => updatePhoto(3, file)"
				/>

				<BasePhotoFile
					id="landPhoto5"
					:model-value="getPhoto(4)"
					@update:model-value="(file) => updatePhoto(4, file)"
				/>
			</div>
		</div>

		<BaseText tag="p" variant="error" size="xs" weight="normal" align="center">
			{{ error }}
		</BaseText>

		<BaseText tag="p" variant="muted" size="xs" weight="normal" align="center">
			Si tienes fotos, súbelas ahora. Si no, lo puedes hacer después sin problema.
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
