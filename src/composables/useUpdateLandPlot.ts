import { ref } from 'vue'
import { dismissToast, showError, showLoading, showSuccess } from '@/helpers/toastHelper'
import { Id } from 'vue3-toastify'
import { UpdateLand } from '@/types/landPlot.types'
import { LandPlotService } from '@/services/landPlot.service'

export function useUpdateLandPlot(props: any, emit?: any) {
	const form = ref<UpdateLand>({
		address: undefined,
		lat: undefined,
		lon: undefined,
		kmz: undefined,
		total_area: undefined,
		land_use: undefined,
		topography: undefined,
		description: undefined,
		photos: undefined,
		polygon: undefined,
	})
	const isSubmitting = ref(false)
	const error = ref<string | null>(null)
	const toastId = ref<Id | null>(null)

	async function updateLandPlot() {
		if (!props.landId) {
			error.value = 'ID del terreno requerido'
			return
		}

		toastId.value = showLoading('Actualizando terreno...')
		isSubmitting.value = true
		error.value = null

		try {
			// Crear una copia limpia del form
			const cleanData = { ...form.value }

			// Solo filtrar photos si existe
			if (cleanData.photos) {
				const validPhotos = cleanData.photos.filter(
					(photo): photo is File => photo !== null
				)
				cleanData.photos = validPhotos.length > 0 ? validPhotos : undefined
			}

			await LandPlotService.updateLand(props.landId, cleanData)
			showSuccess('Actualización exitosa')

			emit?.('next', { landId: props.landId })
		} catch (e: any) {
			error.value = e.message || 'Ocurrió un error al actualizar el terreno'
			showError(error.value!)
		} finally {
			dismissToast(toastId.value!)
			toastId.value = null
			isSubmitting.value = false
		}
	}

	async function deletePolygon() {
		if (!props.landId) {
			error.value = 'ID del terreno requerido'
			return
		}

		isSubmitting.value = true
		error.value = null

		try {
			await LandPlotService.deletePolygon(props.landId)
			showSuccess('Polígono eliminado exitosamente')
			form.value.polygon = undefined
			emit?.('next', { landId: props.landId })
		} catch (e: any) {
			error.value = e.message || 'Ocurrió un error al eliminar el polígono'
			showError(error.value!)
		} finally {
			dismissToast(toastId.value!)
			toastId.value = null
			isSubmitting.value = false
		}
	}

	return {
		form,
		isSubmitting,
		error,
		updateLandPlot,
		deletePolygon,
	}
}
