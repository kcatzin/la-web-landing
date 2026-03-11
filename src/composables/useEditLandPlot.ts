import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { LandPlot, UpdateLand } from '@/types/landPlot.types'
import { LandPlotService } from '@/services/landPlot.service'
import { showSuccess, showError, showLoading, dismissToast } from '@/helpers/toastHelper'
import type { Id } from 'vue3-toastify'

export function useEditLandPlot(initial: LandPlot) {
	const route = useRoute()
	const router = useRouter()

	const loading = ref(false)
	const isSubmitting = ref(false)
	const error = ref<string | null>(null)
	const toastId = ref<Id | null>(null)
	const landPlot = ref<LandPlot | null>(initial ?? null)

	// Formulario (mantener campos como opcionales)
	const form = ref<UpdateLand>({
		name: initial?.name ?? undefined,
		address: initial?.address ?? undefined,
		lat: initial?.coordinates?.lat ?? undefined,
		lon: initial?.coordinates?.lon ?? undefined,
		total_area: initial?.total_area ?? undefined,
		land_use: initial?.land_use ?? undefined,
		topography: initial?.topography ?? undefined,
		description: initial?.description ?? undefined,
		kmz: undefined,
		photos: [],
	})

	// v-model adapters (normalizan '' -> undefined)
	const nameModel = computed({
		get: () => form.value.name ?? '',
		set: (value: string) => {
			form.value.name = value || undefined
		},
	})
	const addressModel = computed({
		get: () => form.value.address ?? '',
		set: (value: string) => {
			form.value.address = value || undefined
		},
	})
	const descriptionModel = computed({
		get: () => form.value.description ?? '',
		set: (value: string) => {
			form.value.description = value || undefined
		},
	})
	const totalAreaModel = computed({
		get: () => form.value.total_area ?? '',
		set: (value: string) => {
			form.value.total_area = value || undefined
		},
	})
	const landUseModel = computed({
		get: () => form.value.land_use ?? '',
		set: (value: string) => {
			form.value.land_use = value || undefined
		},
	})
	const topographyModel = computed({
		get: () => form.value.topography ?? '',
		set: (value: string) => {
			form.value.topography = value || undefined
		},
	})

	// Coordenadas y validación
	const hasCoordinates = computed(() => {
		return form.value.lat && form.value.lon
	})
	const isFormValid = computed(() => {
		return !!(form.value.name?.trim() && form.value.address?.trim() && hasCoordinates.value)
	})

	// Normalización del payload (no toca kmz/photos)
	const normalizeUpdatePayload = (data: UpdateLand): UpdateLand => {
		return {
			name: data.name ?? '',
			address: data.address ?? '',
			lat: data.lat ?? '',
			lon: data.lon ?? '',
			total_area: data.total_area ?? '',
			land_use: data.land_use ?? '',
			topography: data.topography ?? '',
			description: data.description ?? '',
			kmz: data.kmz,
			photos: data.photos,
		}
	}

	// Cargar datos (opcional si el padre ya pasa el landPlot)
	const loadLandPlot = async () => {
		const landId = route.params.id
		if (!landId) {
			error.value = 'ID de terreno no válido'
			return
		}

		loading.value = true
		error.value = null

		try {
			const lp = await LandPlotService.getLandById(Number(landId))
			landPlot.value = lp

			form.value = {
				name: lp.name || undefined,
				address: lp.address || undefined,
				lat: lp.coordinates.lat || undefined,
				lon: lp.coordinates.lon || undefined,
				total_area: lp.total_area || undefined,
				land_use: lp.land_use || undefined,
				topography: lp.topography || undefined,
				description: lp.description || undefined,
				kmz: undefined,
				photos: [],
			}
		} catch (e: any) {
			error.value = e.message || 'Error al cargar el terreno'
			showError(error.value!)
		} finally {
			loading.value = false
		}
	}

	// Autocomplete -> coordenadas
	const handlePlaceSelected = (coordinates: { lat: string; lon: string }, _placeId: string) => {
		if (!form.value.polygon) {
			form.value.lat = coordinates.lat
			form.value.lon = coordinates.lon
		}
	}

	// Manejo de fotos
	const updatePhoto = (index: number, file: File | null) => {
		if (!form.value.photos) {
			form.value.photos = []
		}
		while (form.value.photos.length <= index) {
			form.value.photos.push(null)
		}
		form.value.photos[index] = file
	}
	const getPhoto = (index: number): File | null => {
		return form.value.photos?.[index] || null
	}

	// Guardar cambios
	const saveLandPlot = async () => {
		if (!isFormValid.value) {
			error.value = 'Por favor completa todos los campos requeridos'
			return
		}

		const landId = route.params.id
		if (!landId) {
			error.value = 'ID de terreno no válido'
			return
		}

		toastId.value = showLoading('Guardando cambios...')
		isSubmitting.value = true
		error.value = null

		try {
			const cleanData = normalizeUpdatePayload(form.value)

			if (cleanData.photos) {
				const validPhotos = cleanData.photos.filter(
					(photo): photo is File => photo !== null
				)
				cleanData.photos = validPhotos.length > 0 ? validPhotos : undefined
			}

			await LandPlotService.updateLand(Number(landId), cleanData)
			showSuccess('Terreno actualizado exitosamente')

			// Limpia los archivos locales para que BasePhotoFile muestre initialUrl
			form.value.photos = []

			// Recarga el terreno para obtener las nuevas URLs (strings)
			await loadLandPlot()
		} catch (e: any) {
			error.value = e.message || 'Error al actualizar el terreno'
			showError(error.value!)
		} finally {
			if (toastId.value) {
				dismissToast(toastId.value)
				toastId.value = null
			}
			isSubmitting.value = false
		}
	}

	// Navegación
	const goBack = () => {
		router.push({ name: 'profile' })
	}

	return {
		// state
		loading,
		isSubmitting,
		error,
		toastId,
		landPlot,
		form,

		// v-model adapters
		nameModel,
		addressModel,
		descriptionModel,
		totalAreaModel,
		landUseModel,
		topographyModel,

		// helpers
		hasCoordinates,
		isFormValid,
		handlePlaceSelected,
		updatePhoto,
		getPhoto,
		normalizeUpdatePayload,

		// actions
		loadLandPlot,
		saveLandPlot,
		goBack,
	}
}
