<script setup lang="ts">
import BaseButton from '@/components/common/BaseButton.vue'
import BaseText from '@/components/common/BaseText.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import BaseFile from '@/components/common/BaseFile.vue'
import BaseAutocompleteInput from '@/components/common/BaseAutocompleteInput.vue'
import { useUpdateLandPlot } from '@/composables/useUpdateLandPlot'
import { computed, onMounted } from 'vue'
import GoogleMaps from '@/components/common/GoogleMaps.vue'
import { useLandPlotDetail } from '@/composables/useLandPlotDetail'
import { router } from '@/router'

const props = defineProps<{
	landId: string
}>()

const {
	loading,
	error: landplotError,
	loadLandPlot,
	landPlot,
} = useLandPlotDetail(parseInt(props.landId))

const emit = defineEmits<{
	(e: 'next', data: { landId: string | null }): void
}>()

const { form, isSubmitting, error, updateLandPlot } = useUpdateLandPlot(props, emit)

const addressModel = computed({
	get: () => form.value.address || '',
	set: (value: string) => {
		form.value.address = value
	},
})

// Manejar cuando se selecciona un lugar del autocompletado
const handlePlaceSelected = (coordinates: { lat: string; lon: string }, _placeId: string) => {
	form.value.lat = coordinates.lat
	form.value.lon = coordinates.lon
}

function handleNext() {
	if (!form.value.lat || !form.value.lon) {
		return
	}

	updateLandPlot()
}

// Coordenadas para mostrar (solo si ambas existen)
const hasCoordinates = computed(() => {
	return form.value.lat && form.value.lon
})

onMounted(async () => {
	if (props.landId && !isNaN(parseInt(props.landId))) {
		await loadLandPlot()
		if (!loading.value && landplotError.value) {
			// Si no hay errores, continuar al siguiente paso
			router.push({ name: 'not-found' })
		}
		form.value.address = landPlot.value?.address || ''
		form.value.lat = landPlot.value?.coordinates.lat || ''
		form.value.lon = landPlot.value?.coordinates.lon || ''
		form.value.polygon = landPlot.value?.polygon || undefined
	} else {
		router.push({ name: 'not-found' })
	}
})
</script>

<template>
	<div class="grid gap-6 px-0 md:px-12">
		<div>
			<BaseTitle level="h2" variant="primary" size="2xl" weight="bold" align="center">
				¿Dónde está tu terreno?
			</BaseTitle>
		</div>

		<!-- Reemplazar todo el bloque del input con BaseAutocompleteInput -->
		<BaseAutocompleteInput
			v-model="addressModel"
			name="landLocation"
			label="Dirección"
			placeholder="Escribe la dirección o busca un lugar cercano"
			required
			:location-restriction="{
				south: 17.8, // Límite sur
				west: -90.5, // Límite oeste
				north: 21.6, // Límite norte
				east: -86.7, // Límite este
			}"
			@place-selected="handlePlaceSelected"
		/>

		<GoogleMaps
			v-if="hasCoordinates"
			:landId="props.landId"
			:landInfo="null"
			:initialPath="form.polygon"
			mode="add"
			:address="form.address"
			:center="{ lat: Number(form.lat), lng: Number(form.lon) }"
		/>

		<BaseFile
			id="kmzFile"
			v-model="form.kmz"
			name="kmz"
			accept=".kmz,.kml"
			label="Sube tu archivo KMZ (opcional)"
		/>

		<BaseText tag="p" variant="error" size="xs" weight="normal" align="center">
			{{ error }}
		</BaseText>

		<div class="grid">
			<BaseText tag="p" variant="muted" size="sm" weight="normal" align="center">
				Si tienes coordenadas o un archivo KMZ, ¡genial!
			</BaseText>

			<BaseText tag="p" variant="muted" size="sm" weight="normal" align="center">
				Si no, puedes escribir una dirección cercana para obtener las coordenadas.
			</BaseText>
		</div>

		<BaseButton
			:disabled="isSubmitting || !hasCoordinates"
			@click="handleNext"
			variant="primary"
			size="sm"
			class="w-fit m-auto"
		>
			{{ isSubmitting ? 'Guardando...' : 'Continuar' }}
		</BaseButton>
	</div>
</template>
