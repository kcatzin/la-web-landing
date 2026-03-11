import { ref } from 'vue'
import { dismissToast, showError, showLoading, showSuccess } from '@/helpers/toastHelper'
import { Id } from 'vue3-toastify'
import { LandPlotService } from '@/services/landPlot.service'

export function useDeleteLandPlot() {
	const isSubmitting = ref(false)
	const error = ref<string | null>(null)
	const toastId = ref<Id | null>(null)

	async function deleteLandPlot(id: number): Promise<boolean> {
		toastId.value = showLoading('Eliminando terreno...')
		isSubmitting.value = true
		error.value = null

		try {
			await LandPlotService.deleteLandPlot(id)
			showSuccess('Terreno eliminado exitosamente')
			return true // Retornar true si fue exitoso
		} catch (e: any) {
			error.value = e.message || 'Ocurrió un error al eliminar el terreno'
			showError(error.value!)
			return false // Retornar false si hubo error
		} finally {
			dismissToast(toastId.value!)
			toastId.value = null
			isSubmitting.value = false
		}
	}

	return {
		isSubmitting,
		error,
		deleteLandPlot,
	}
}
