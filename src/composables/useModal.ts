import { ref } from 'vue'

interface ConfirmModalOptions {
	title: string
	message: string
	confirmText?: string
	cancelText?: string
	variant?: 'danger' | 'warning' | 'info'
}

// Estado global compartido
const isOpen = ref(false)
const options = ref<ConfirmModalOptions>({
	title: '',
	message: '',
	confirmText: 'Confirmar',
	cancelText: 'Cancelar',
	variant: 'info',
})

let resolvePromise: ((value: boolean) => void) | null = null

export function useModal() {
	const confirm = (modalOptions: ConfirmModalOptions): Promise<boolean> => {
		options.value = { ...options.value, ...modalOptions }
		isOpen.value = true

		return new Promise<boolean>((resolve) => {
			resolvePromise = resolve
		})
	}

	const handleConfirm = () => {
		isOpen.value = false
		resolvePromise?.(true)
		resolvePromise = null
	}

	const handleCancel = () => {
		isOpen.value = false
		resolvePromise?.(false)
		resolvePromise = null
	}

	return {
		isOpen,
		options,
		confirm,
		handleConfirm,
		handleCancel,
	}
}
