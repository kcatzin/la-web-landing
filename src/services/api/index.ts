import axios, { AxiosInstance, AxiosRequestConfig } from 'axios'
import { requestInterceptor, responseInterceptor, errorInterceptor } from './interceptors'
import type { ApiResponse, ApiError } from './types'

// Crear instancia de Axios
const api: AxiosInstance = axios.create({
	baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
	timeout: 10000,
	headers: {
		'Content-Type': 'application/json',
	},
})

// Aplicar interceptores
api.interceptors.request.use(requestInterceptor)
api.interceptors.response.use(responseInterceptor, errorInterceptor)

// Clase para manejar las peticiones API
export class ApiService {
	static async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
		try {
			const response = await api.get<ApiResponse<T>>(url, config)
			return response.data.data
		} catch (error: any) {
			throw this.handleError(error)
		}
	}

	static async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
		try {
			const response = await api.post<ApiResponse<T>>(url, data, config)
			return response.data.data
		} catch (error: any) {
			throw this.handleError(error)
		}
	}

	static async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
		try {
			const response = await api.put<ApiResponse<T>>(url, data, config)
			return response.data.data
		} catch (error: any) {
			throw this.handleError(error)
		}
	}

	static async postFormData<T>(url: string, formData: FormData): Promise<T> {
		try {
			const response = await api.post<ApiResponse<T>>(url, formData, {
				headers: {
					'Content-Type': 'multipart/form-data',
				},
			})
			return response.data.data
		} catch (error) {
			throw this.handleError(error)
		}
	}

	static async putFormData<T>(url: string, formData: FormData): Promise<T> {
		try {
			formData.append('_method', 'PUT')

			const response = await api.post<ApiResponse<T>>(url, formData, {
				headers: {
					'Content-Type': 'multipart/form-data',
				},
			})
			return response.data.data
		} catch (error) {
			throw this.handleError(error)
		}
	}

	static async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
		try {
			const response = await api.delete<ApiResponse<T>>(url, config)
			return response.data.data
		} catch (error: any) {
			throw this.handleError(error)
		}
	}

	static async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
		try {
			const response = await api.patch<ApiResponse<T>>(url, data, config)
			return response.data.data
		} catch (error: any) {
			throw this.handleError(error)
		}
	}

	private static handleError(error: any): ApiError {
		const apiError: ApiError = {
			message: 'Ha ocurrido un error inesperado',
			status: 500,
		}

		if (error.response) {
			apiError.status = error.response.status
			apiError.message = error.response.data?.message || error.message
			apiError.code = error.response.data?.code
		} else if (error.request) {
			apiError.message = 'Error de conexión. Verifica tu conexión a internet.'
			apiError.status = 0
		} else {
			apiError.message = error.message
		}

		return apiError
	}
}

export { api }
export * from './types'
