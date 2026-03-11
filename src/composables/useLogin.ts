import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { AuthService } from '@/services'
import type { LoginCredentials } from '@/types/user.types'
import { dismissToast, showError, showLoading, showSuccess } from '@/helpers/toastHelper'
import { Id } from 'vue3-toastify'

export function useLogin() {
	const email = ref('')
	const password = ref('')
	const isSubmitting = ref(false)
	const error = ref<string | null>(null)
	const auth = useAuthStore()
	const toastId = ref<Id | null>(null)

	// Validación simple
	function validate() {
		if (!email.value) {
			error.value = 'El correo es obligatorio'
			return false
		}
		if (!password.value) {
			error.value = 'La contraseña es obligatoria'
			return false
		}
		error.value = null
		return true
	}

	async function login() {
		if (!validate()) return
		toastId.value = showLoading('Verificando credenciales...')
		isSubmitting.value = true
		error.value = null

		try {
			const credentials: LoginCredentials = {
				email: email.value,
				password: password.value,
				device_name: 'landora-web',
			}

			const response = await AuthService.login(credentials)
			auth.login(response.token, response.user)
			showSuccess('Inicio de sesión exitoso')
		} catch (e: any) {
			error.value = e.message || 'Credenciales inválidas'
			showError('Credenciales inválidas')
		} finally {
			dismissToast(toastId.value!)
			toastId.value = null
			isSubmitting.value = false
		}
	}

	return {
		email,
		password,
		isSubmitting,
		error,
		login,
	}
}
