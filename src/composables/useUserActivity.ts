import { onMounted, ref } from 'vue'
import { showError } from '@/helpers/toastHelper'
import { UserService } from '@/services'
import { UserActivity } from '@/types/userActivity.types'

export function useUserActivity() {
	const userActivities = ref<UserActivity[]>([])
	const loading = ref(true)

	async function getMyUserActivities() {
		loading.value = true

		try {
			userActivities.value = await UserService.getUserActivity()
		} catch (e: any) {
			showError(e.message || 'Ocurrió un error al listar tus actividades')
		} finally {
			loading.value = false
		}
	}

	onMounted(() => {
		getMyUserActivities()
	})

	return {
		userActivities,
		loading,
		getMyUserActivities,
	}
}
