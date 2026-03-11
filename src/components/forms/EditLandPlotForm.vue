<script setup lang="ts">
import BaseInput from '@/components/common/BaseInput.vue'
import BaseTextarea from '@/components/common/BaseTextArea.vue'
import BaseSelect from '@/components/common/BaseSelect.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseText from '@/components/common/BaseText.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import BaseFile from '@/components/common/BaseFile.vue'
import BasePhotoFile from '@/components/common/BasePhotoFile.vue'
import BaseAutocompleteInput from '@/components/common/BaseAutocompleteInput.vue'
import { LandPlot } from '@/types/landPlot.types'
import { landUseOptions, topographyOptions } from '@/constants'
import GoogleMaps from '../common/GoogleMaps.vue'
import { useEditLandPlot } from '@/composables/useEditLandPlot'

const props = defineProps<{
	landPlot: LandPlot
}>()

// Composable (valida + envía datos)
const {
	loading,
	isSubmitting,
	error,
	landPlot,
	form,
	nameModel,
	addressModel,
	descriptionModel,
	totalAreaModel,
	landUseModel,
	topographyModel,
	hasCoordinates,
	isFormValid,
	handlePlaceSelected,
	updatePhoto,
	getPhoto,
	saveLandPlot,
	goBack,
} = useEditLandPlot(props.landPlot)

const existingPhotoUrl = (i: number) => {
	const p = props.landPlot?.photos?.[i] as any
	if (!p) return null
	// Ajusta según tu tipo real: string o objeto { url | path }
	return typeof p === 'string' ? p : (p?.url ?? p?.path ?? null)
}
</script>

<template>
	<div class="w-full">
		<!-- Loading state -->
		<div v-if="loading" class="card-static text-center py-12 px-4">
			<div
				class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"
			></div>
			<BaseText tag="p" variant="muted" size="sm" class="mt-4">
				Cargando datos del terreno...
			</BaseText>
		</div>

		<!-- Error state -->
		<div v-else-if="error && !landPlot" class="card-static text-center py-12 px-4">
			<BaseText tag="p" variant="error" size="lg">
				{{ error }}
			</BaseText>
			<BaseButton variant="outline" size="sm" @click="goBack" class="mt-4">
				Volver
			</BaseButton>
		</div>

		<!-- Form -->
		<div v-else class="space-y-8">
			<div class="card-static p-6">
				<BaseTitle level="h2" variant="black" size="xl" weight="semibold" class="mb-6">
					Información Básica
				</BaseTitle>

				<div class="grid gap-6 mt-4">
					<BaseInput
						v-model="nameModel"
						name="name"
						label="Nombre del terreno"
						required
					/>

					<BaseTextarea
						v-model="descriptionModel"
						name="description"
						label="Descripción"
						rows="3"
					/>
				</div>
			</div>

			<div class="card-static p-6">
				<BaseTitle level="h2" variant="black" size="xl" weight="semibold" class="mb-6">
					Ubicación
				</BaseTitle>

				<div class="space-y-6 mt-4">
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
						mode="add"
						:landInfo="props.landPlot"
						:landId="props.landPlot.id"
						:initialPath="props.landPlot.polygon"
						:address="form.address"
						:center="{ lat: parseFloat(form.lat!), lng: parseFloat(form.lon!) }"
					/>

					<BaseFile
						id="kmzFile"
						v-model="form.kmz"
						name="kmz"
						accept=".kmz,.kml"
						label="Archivo KMZ (opcional)"
					/>
				</div>
			</div>

			<div class="card-static p-6">
				<BaseTitle level="h2" variant="black" size="xl" weight="semibold" class="mb-6">
					Características del Terreno
				</BaseTitle>

				<div class="grid md:grid-cols-2 gap-6 mt-4">
					<BaseInput
						v-model="totalAreaModel"
						name="total_area"
						label="Superficie total"
						placeholder="Ej: 500 m²"
						type="text"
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
			</div>

			<div class="card-static p-6">
				<BaseTitle level="h2" variant="black" size="xl" weight="semibold" class="mb-6">
					Fotos del Terreno
				</BaseTitle>

				<div class="grid md:grid-cols-[2fr_3fr] gap-4 items-center mt-4">
					<BasePhotoFile
						id="editPhoto1"
						:initial-url="existingPhotoUrl(0)"
						:model-value="getPhoto(0)"
						@update:model-value="(file) => updatePhoto(0, file)"
					/>

					<div class="grid grid-cols-2 md:grid-cols-3 gap-4">
						<BasePhotoFile
							id="editPhoto2"
							:initial-url="existingPhotoUrl(1)"
							:model-value="getPhoto(1)"
							@update:model-value="(file) => updatePhoto(1, file)"
						/>

						<BasePhotoFile
							id="editPhoto3"
							:initial-url="existingPhotoUrl(2)"
							:model-value="getPhoto(2)"
							@update:model-value="(file) => updatePhoto(2, file)"
						/>

						<BasePhotoFile
							id="editPhoto4"
							:initial-url="existingPhotoUrl(3)"
							:model-value="getPhoto(3)"
							@update:model-value="(file) => updatePhoto(3, file)"
						/>

						<BasePhotoFile
							id="editPhoto5"
							:initial-url="existingPhotoUrl(4)"
							:model-value="getPhoto(4)"
							@update:model-value="(file) => updatePhoto(4, file)"
						/>
						<BasePhotoFile
							id="editPhoto6"
							:initial-url="existingPhotoUrl(5)"
							:model-value="getPhoto(5)"
							@update:model-value="(file) => updatePhoto(5, file)"
						/>

						<BasePhotoFile
							id="editPhoto7"
							:initial-url="existingPhotoUrl(6)"
							:model-value="getPhoto(6)"
							@update:model-value="(file) => updatePhoto(6, file)"
						/>
					</div>
				</div>

				<BaseText tag="p" variant="muted" size="xs" class="pt-4 text-center">
					Las fotos nuevas reemplazarán las existentes. Deja vacío para mantener las
					actuales.
				</BaseText>
			</div>

			<!-- Error general -->
			<BaseText v-if="error" tag="p" variant="error" size="sm" align="center">
				{{ error }}
			</BaseText>

			<!-- Botones de acción -->
			<div class="flex justify-end items-center pt-6">
				<BaseButton
					variant="primary"
					size="sm"
					@click="saveLandPlot"
					:disabled="!isFormValid || isSubmitting"
				>
					{{ isSubmitting ? 'Guardando...' : 'Guardar cambios' }}
				</BaseButton>
			</div>
		</div>
	</div>
</template>
