import { ref } from 'vue'
import { showError } from '@/helpers/toastHelper'
import { LandPlotService } from '@/services/landPlot.service'
import { LandPlot } from '@/types/landPlot.types'

export function useLandPlotPublicDetail(landId?: number) {
	const loading = ref(true)
	const error = ref<string | null>(null)
	const landPlot = ref<LandPlot | null>(null)

	const loadLandPlot = async () => {
		if (!landId) {
			showError('ID de terreno no válido')
			error.value = 'ID de terreno no válido'
			return
		}

		loading.value = true
		error.value = null

		try {
			landPlot.value = await LandPlotService.getLandPublicInfoById(Number(landId))
		} catch (e: any) {
			error.value = e.message || 'Error al cargar el terreno'
			if (e.status === 404) {
				error.value = 'Terreno no encontrado'
			}
			showError(error.value!)
		} finally {
			loading.value = false
		}
	}

	return {
		landPlot,
		loading,
		error,
		loadLandPlot,
	}
}
