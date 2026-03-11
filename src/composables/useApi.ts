// Composable para manejo de API calls
import { ref } from 'vue'

export interface ApiOptions {
	baseURL?: string
	headers?: Record<string, string>
}

export function useApi(options: ApiOptions = {}) {
	const isLoading = ref(false)
	const error = ref<string | null>(null)

	const { baseURL = import.meta.env.VITE_CONSTRUCTION_API_URL, headers = {} } = options

	const request = async <T>(endpoint: string, options: RequestInit = {}): Promise<T> => {
		isLoading.value = true
		error.value = null

		try {
			const response = await fetch(`${baseURL}${endpoint}`, {
				headers: {
					Accept: 'application/json',
					'Content-Type': 'application/json',
					...headers,
				},
				...options,
			})

			if (!response.ok) {
				const data = await response.json()
				throw new Error(data.error || 'Error en la solicitud')
			}

			const data = await response.json()
			return data
		} catch (err) {
			error.value = err instanceof Error ? err.message : 'Error desconocido'
			throw err
		} finally {
			isLoading.value = false
		}
	}

	const get = <T>(endpoint: string): Promise<T> => {
		return request<T>(endpoint, { method: 'GET' })
	}

	const post = <T>(endpoint: string, data?: any): Promise<T> => {
		return request<T>(endpoint, {
			method: 'POST',
			body: data ? JSON.stringify(data) : undefined,
		})
	}

	const put = <T>(endpoint: string, data?: any): Promise<T> => {
		return request<T>(endpoint, {
			method: 'PUT',
			body: data ? JSON.stringify(data) : undefined,
		})
	}

	const del = <T>(endpoint: string): Promise<T> => {
		return request<T>(endpoint, { method: 'DELETE' })
	}

	return {
		isLoading,
		error,
		get,
		post,
		put,
		delete: del,
	}
}
