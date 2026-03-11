import { ref } from 'vue'
import { Permission } from '@/types/permissions'
import { LandPlotService } from '@/services/landPlot.service'
import { showError } from '@/helpers/toastHelper'

export function usePermissions(landId: string | number) {
	const loading = ref(true)
	const error = ref<string | null>(null)

	const permissions = ref<Array<Permission>>()

	const checkPermissions = async () => {
		loading.value = true
		try {
			const response = await LandPlotService.getPublicSettingsByLandId(landId)
			permissions.value = response
		} catch (err) {
			error.value = 'Error checking permissions'
			showError(error.value)
		} finally {
			loading.value = false
		}
	}

	const changePermission = async (permissionId: number | string, value: boolean) => {
		try {
			// Realizar la petición al backend
			await LandPlotService.updatePublicSettingsByLandId(permissionId, value)

			// Actualizar el estado local después de una respuesta exitosa
			if (permissions.value) {
				permissions.value = permissions.value.map((permission) =>
					permission.id === permissionId
						? { ...permission, public: value ? 1 : 0 }
						: permission
				)
			}
			return true
		} catch (err) {
			error.value = 'Error changing permissions'
			showError(error.value)
			return false
		}
	}

	return {
		loading,
		error,
		permissions,
		checkPermissions,
		changePermission,
	}
}
