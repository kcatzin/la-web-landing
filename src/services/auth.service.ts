import { ApiService } from './api'
import type { LoginCredentials, RegisterCredentials, LoginResponse, ForgotPasswordResponse, ForgotPasswordRequest, ResetPasswordResponse, ResetPasswordRequest } from '@/types/user.types'

export class AuthService {
	static async login(credentials: LoginCredentials): Promise<LoginResponse> {
		return ApiService.post<LoginResponse>('/login', credentials)
	}

	static async register(credentials: RegisterCredentials): Promise<LoginResponse> {
		return ApiService.post<LoginResponse>('/users', credentials)
	}

	static async logout(): Promise<void> {
		return ApiService.post<void>('/auth/logout')
	}

	static async forgotPassword(data: ForgotPasswordRequest): Promise<ForgotPasswordResponse> {
		return ApiService.post<ForgotPasswordResponse>('/password/forgot', data)
	}

	static async resetPassword(data: ResetPasswordRequest): Promise<ResetPasswordResponse> {
		return ApiService.post<ResetPasswordResponse>('/password/reset', data)
	}
}
