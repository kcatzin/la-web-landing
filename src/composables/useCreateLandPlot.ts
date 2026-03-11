import { ref } from 'vue'
import { validateName } from '@/utils/validations'
import { dismissToast, showError, showLoading, showSuccess } from '@/helpers/toastHelper'
import { Id } from 'vue3-toastify'
import { CreateLand } from '@/types/landPlot.types'
import { LandPlotService } from '@/services/landPlot.service'

export function useCreateLandPlot(emit?: any) {
	const form = ref<CreateLand>({
		name: '',
	})
	const isSubmitting = ref(false)
	const error = ref<string | null>(null)
	const toastId = ref<Id | null>(null)

	async function createLandPlot() {
		if (!validateName(form.value.name)) {
			error.value = 'El nombre del terreno es requerido'
			return
		}

		toastId.value = showLoading('Creando terreno...')
		isSubmitting.value = true
		error.value = null

		try {
			const response = await LandPlotService.createLand(form.value)
			showSuccess('Terreno creado exitosamente')

			// Emitir con el landId obtenido del backend
			emit?.('next', {
				name: form.value.name,
				landId: response.id,
			})
		} catch (e: any) {
			error.value = e.message || 'Ocurrió un error al crear el terreno'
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
		createLandPlot,
	}
}
