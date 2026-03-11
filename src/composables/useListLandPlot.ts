import { onMounted, ref } from 'vue'
import { showError } from '@/helpers/toastHelper'
import { LandPlotService } from '@/services/landPlot.service'
import { LandPlot } from '@/types/landPlot.types'

export function useListLandPlot() {
	const landPlots = ref<LandPlot[]>([])
	const loading = ref(true)

	async function getMyLandPlots() {
		loading.value = true

		try {
			landPlots.value = await LandPlotService.getLands()
		} catch (e: any) {
			showError(e.message || 'Ocurrió un error al listar tus terrenos')
		} finally {
			loading.value = false
		}
	}

	onMounted(() => {
		getMyLandPlots()
	})

	return {
		landPlots,
		loading,
		getMyLandPlots,
	}
}
