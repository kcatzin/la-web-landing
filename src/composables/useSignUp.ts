import { ref, watch } from 'vue'
import { AuthService } from '@/services'
import type { RegisterCredentials } from '@/types/user.types'
import { validateRegisterForm } from '@/utils/validations'
import { dismissToast, showError, showLoading, showSuccess } from '@/helpers/toastHelper'
import { Id } from 'vue3-toastify'
import { router } from '@/router'
import { nextTick } from 'vue'
import { useNewsletterForm } from '@/composables/useNewsletterForm'

import { useCountryStateCity } from '@/composables/useCountryStateCity'

const { submitNewsletter } = useNewsletterForm()

export function useSignUp() {
	const form = ref<RegisterCredentials>({
		name: '',
		email: '',
		password: '',
		password_confirmation: '',
		country_json: null,
		state_json: null,
		birthday: '',
		phone_number: '',
	})

	const termsAccepted = ref(false)
	const ableToReceiveUpdates = ref(false)
	const isSubmitting = ref(false)
	const error = ref<string | null>(null)
	const errors = ref<Record<string, string>>({})
	const toastId = ref<Id | null>(null)

	//  Obtener países y estados del composable
	const { countries, loadStates } = useCountryStateCity()

	//  Cuando ya estén cargados los países, poner México por default
	watch(
		() => countries.value,
		(list) => {
			if (!list.length) return

			// Si ya tiene país elegido, no sobreescribirlo
			if (form.value.country_json) return

			const mexico = list.find((c) => c.iso2 === 'MX')

			if (mexico) {
				form.value.country_json = mexico
				loadStates('MX') // cargar estados de México automáticamente
			}
		},
		{ immediate: true }
	)

	// Validación simple
	function validate() {
		const validation = validateRegisterForm(form.value)

		if (!validation.isValid) {
			errors.value = validation.errors
			error.value = Object.values(validation.errors)[0]
			showError(error.value!)
			return false
		}

		errors.value = {}
		error.value = null
		return true
	}

	async function signUp() {
		if (!validate()) return

		toastId.value = showLoading('Guardando datos...')
		isSubmitting.value = true
		error.value = null

		try {
			if (ableToReceiveUpdates.value) {
				await submitNewsletter(form.value.email, form.value.name)
			}

			const registerData = {
				name: form.value.name,
				email: form.value.email,
				password: form.value.password,
				password_confirmation: form.value.password_confirmation,
				birthday: form.value.birthday,
				phone_number: form.value.phone_number,
				state_json: {
					name: form.value.state_json?.name || '',
					code: form.value.state_json?.iso2 || '',
				},
				country_json: {
					name: form.value.country_json?.name || '',
					code: form.value.country_json?.iso2 || '',
				},
				state_id: form.value.state_json?.id,
				country_id: form.value.country_json?.id,
			}

			await AuthService.register(registerData)
			showSuccess('Registro exitoso')

			await nextTick()
			router.push({ name: 'login' })
		} catch (e: any) {
			error.value = e.message || 'Ocurrió un error al registrarse'
			showError(error.value!)
		} finally {
			dismissToast(toastId.value!)
			toastId.value = null
			isSubmitting.value = false
		}
	}

	return {
		form,
		ableToReceiveUpdates,
		termsAccepted,
		isSubmitting,
		error,
		errors,
		signUp,
	}
}
