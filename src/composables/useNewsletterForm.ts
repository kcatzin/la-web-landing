import { ref, computed } from 'vue'
import { useApi } from './useApi'

export function useNewsletterForm() {
	const { post } = useApi()

	const email = ref('')
	const name = ref('')
	const isSubmitting = ref(false)
	const message = ref('')
	const isSuccess = ref(false)

	const messageClass = computed(() => {
		return isSuccess.value ? 'text-landora-accent' : 'text-red-400'
	})

	const resetForm = () => {
		email.value = ''
		name.value = ''
		message.value = ''
		isSuccess.value = false
	}

	const validateEmail = (email: string): boolean => {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
		return emailRegex.test(email)
	}

	const validateName = (name: string): boolean => {
		const nameRegex = /^[a-zA-ZÀ-ÿ\s]+$/
		return nameRegex.test(name)
	}

	const submitNewsletter = async (emailValue: string, nameValue: string) => {
		if (!validateEmail(emailValue)) {
			throw new Error('Por favor, ingresa un email válido')
		}

		if (!validateName(nameValue)) {
			throw new Error('Por favor, ingresa un nombre válido')
		}

		return post('integrations/bird/correo', { email: emailValue, name: nameValue })
			.then(() => {
				return { message: '¡Gracias por suscribirte!' }
			})
			.catch((err: any) => {
				throw new Error(err.message || 'Error al suscribirse')
			})
	}

	const handleSubmit = async () => {
		isSubmitting.value = true
		message.value = ''

		try {
			const result = await submitNewsletter(email.value, name.value)

			isSuccess.value = true
			message.value = result.message
			email.value = ''
			name.value = ''
		} catch (error) {
			isSuccess.value = false
			message.value =
				error instanceof Error
					? error.message
					: 'Ha ocurrido un error. Por favor, intenta nuevamente.'
		} finally {
			isSubmitting.value = false
		}
	}

	return {
		// Estado reactivo
		email,
		name,
		isSubmitting,
		message,
		isSuccess,
		messageClass,

		// Métodos
		handleSubmit,
		resetForm,
		validateEmail,
		submitNewsletter,
	}
}
