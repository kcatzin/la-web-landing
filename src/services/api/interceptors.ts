import { InternalAxiosRequestConfig, AxiosResponse } from 'axios'
import { useAuthStore } from '@/stores/auth'

export const requestInterceptor = (config: InternalAxiosRequestConfig) => {
	const authStore = useAuthStore()

	if (authStore.token && config.headers) {
		config.headers.Authorization = `Bearer ${authStore.token}`
	}

	return config
}

export const responseInterceptor = (response: AxiosResponse) => {
	return response
}

export const errorInterceptor = (error: any) => {
	const authStore = useAuthStore()

	if (error.response?.status === 401) {
		authStore.logout()
	}

	return Promise.reject(error)
}
