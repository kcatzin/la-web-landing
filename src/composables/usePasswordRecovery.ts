import { ref } from 'vue'
import { showError, showSuccess } from '@/helpers/toastHelper'
import { AuthService } from '@/services'
import { ForgotPasswordRequest, ResetPasswordRequest } from '@/types/user.types'
import { router } from '@/router'
import { validateEmail, validateUpdateCredentials } from '@/utils/validations'

export function usePasswordRecovery() {
	const forgotPasswordData = ref<ForgotPasswordRequest>({
		email: '',
	})

	const resetPasswordData = ref<ResetPasswordRequest>({
		token: '',
		email: '',
		password: '',
		password_confirmation: '',
	})

	const loading = ref(false)

	async function recoverPassword() {

		const validation = validateEmail(forgotPasswordData.value.email)

		if (!validation.isValid) {
			showError(validation.error || 'El correo electrónico es inválido')
			return false
		}

		loading.value = true

		try {
			await AuthService.forgotPassword(forgotPasswordData.value)
			showSuccess( 'Enlace para restablecer contraseña enviado con éxito. Por favor, revisa tu correo electrónico.')
		} catch (e: any) {
			showError('Ocurrió un error al enviar el enlace para restablecer tu contraseña. Inténtalo de nuevo más tarde.')
		} finally {
			loading.value = false
		}
	}

	async function resetPassword() {

		const validation = validateUpdateCredentials({password: resetPasswordData.value.password, password_confirmation: resetPasswordData.value.password_confirmation})

		if (!validation.isValid) {
			showError(validation.errors[0] || 'Las contraseñas no coinciden')
			return false
		}
		loading.value = true

		try {
			await AuthService.resetPassword(resetPasswordData.value)
			showSuccess('Contraseña restablecida con éxito. Por favor, inicia sesión con tu nueva contraseña.')
			router.push({ name: 'login' }) // Redirigir al login después de restablecer la contraseña
		} catch (e: any) {
			showError('Link expirado o inválido. Por favor, solicita un nuevo enlace de restablecimiento de contraseña.')
		} finally {
			loading.value = false
		}
		
	}

	return {
		loading,
		forgotPasswordData,
		resetPasswordData,
		recoverPassword,
		resetPassword,
	}
}
