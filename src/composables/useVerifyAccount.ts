import { ref } from 'vue'
import { showError, showSuccess } from '@/helpers/toastHelper'
import { UserService } from '@/services'
import { useEmailVerificationCooldown } from '@/composables/useEmailVerificationCooldown'

export function useVerifyAccount() {

	const { isOnCooldown, formatTime, startCooldown } = useEmailVerificationCooldown()

	const loading = ref(false)

	async function sendNotification() {
		if (isOnCooldown.value || loading.value) return

		loading.value = true

		try {
			await UserService.sendVerifyNotification()

			startCooldown()
			showSuccess('Enlace para verificar cuenta enviado con éxito. Por favor, revisa tu correo electrónico.')
		} catch (e: any) {
			showError('Ocurrió un error al enviar el enlace para verificar tu cuenta. Inténtalo de nuevo más tarde.')
		} finally {
			loading.value = false
		}
	}

	return {
		loading,
		isOnCooldown,
		formatTime,
		sendNotification
	}
}
