import { ref } from 'vue'
import { dismissToast, showError, showLoading, showSuccess } from '@/helpers/toastHelper'
import { Id } from 'vue3-toastify'
import { PublicService } from '@/services/public.service'

export function useContactForm() {
	const name = ref('')
	const email = ref('')
	const subject = ref('')
	const message = ref('')
	const isSubmitting = ref(false)
	const toastId = ref<Id | null>(null)

	// Validación simple
	function validate() {
		if (!name.value) {
			showError('El nombre es obligatorio')
			return false
		}
		if (!email.value) {
			showError('El correo es obligatorio')
			return false
		}
		if (!subject.value) {
			showError('El asunto es obligatorio')
			return false
		}
		if (!message.value) {
			showError('El mensaje es obligatorio')
			return false
		}
		return true
	}

	async function sendMessage() {
		if (!validate()) return
		toastId.value = showLoading('Enviando correo...')
		isSubmitting.value = true

		try {
			await PublicService.sendContact({
				name: name.value,
				email: email.value,
				subject: subject.value,
				message: message.value,
			})
			name.value = ''
			email.value = ''
			subject.value = ''
			message.value = ''
			showSuccess('Mensaje enviado exitosamente')
		} catch (e: any) {
			showError(e.message || 'Error al enviar el mensaje')
		} finally {
			dismissToast(toastId.value!)
			toastId.value = null
			isSubmitting.value = false
		}
	}

	return {
		name,
		email,
		subject,
		message,
		isSubmitting,
		sendMessage,
	}
}
