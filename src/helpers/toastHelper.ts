import { toast, Id } from 'vue3-toastify'
import 'vue3-toastify/dist/index.css'

export function showSuccess(message: string) {
	toast.success(message, { autoClose: 5000 })
}

export function showError(message: string) {
	toast.error(message, { autoClose: 5000 })
}

export function showInfo(message: string) {
	toast.info(message, { autoClose: 5000 })
}

export function showWarning(message: string) {
	toast.warning(message, { autoClose: 5000 })
}

export function showLoading(message: string) {
	// Devuelve el id del toast para poder cerrarlo después
	return toast.loading(message, { autoClose: false })
}

export function dismissToast(id: Id) {
	toast.remove(id)
}

export function dismissAll() {
	toast.clearAll()
}
