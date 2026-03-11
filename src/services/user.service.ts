import { UserActivity } from '@/types/userActivity.types'
import { ApiService } from './api'
import type { Country, State, UpdateCredentials, UpdateProfile, User } from '@/types/user.types'

// Helper para aplanar objetos/arrays en FormData con notación bracket
function appendFormData(formData: FormData, key: string, value: unknown) {
	// Ignorar undefined y null
	if (value === undefined || value === null) return

	// File / Blob
	if (value instanceof File || value instanceof Blob) {
		formData.append(key, value)
		return
	}

	// Date
	if (value instanceof Date) {
		formData.append(key, value.toISOString())
		return
	}

	// Array
	if (Array.isArray(value)) {
		value.forEach((item, index) => {
			appendFormData(formData, `${key}[${index}]`, item)
		})
		return
	}

	// Object plano
	if (typeof value === 'object') {
		Object.entries(value as Record<string, unknown>).forEach(([k, v]) => {
			appendFormData(formData, `${key}[${k}]`, v)
		})
		return
	}

	// Primitivos (string | number | boolean)
	formData.append(key, String(value))
}

export class UserService {
	static async getProfile(): Promise<User> {
		return ApiService.get<User>(`/me?include[]=missions.mission`)
	}

	static async updateProfile(id: number, userData: Partial<UpdateProfile>): Promise<User> {
		// Verificar si hay un archivo en los datos
		const hasFile = userData.avatar instanceof File

		if (hasFile) {
			// Usar FormData para archivos y aplanar correctamente objetos/arrays
			const formData = new FormData()

			Object.entries(userData).forEach(([key, value]) => {
				appendFormData(formData, key, value as unknown)
			})

			return ApiService.putFormData<User>(`/users/${id}`, formData)
		}

		// Para datos sin archivos, usar JSON normal
		return ApiService.put<User>(`/users/${id}`, userData)
	}

	static async updatePassword(id: number, credentials: UpdateCredentials): Promise<void> {
		return ApiService.patch<void>(`/users/${id}/update-password`, credentials)
	}

	static async deleteUser(id: number): Promise<void> {
		return ApiService.delete<void>(`/users/${id}`)
	}

	static async sendVerifyNotification(): Promise<any> {
		return ApiService.post<any>(`/email/verify/notify`)
	}

	static async getUserActivity(): Promise<UserActivity[]> {
		return ApiService.get<UserActivity[]>(`/user/activities`)
	}


	static async getCountries(): Promise<Country[]> {
		return await ApiService.get<Country[]>(
			'/countries?fields=iso2'
		)

	}

	static async getStatesByCountry(iso2: string): Promise<State[]> {
		return await ApiService.get<State[]>(
			`/states?filters[country_code]=${iso2}`
		)
	}
}
