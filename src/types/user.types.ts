import { LandPlot } from './landPlot.types'
import { Mission } from './mission'

export interface User {
	id: number
	name: string
	email: string
	country: string
	state: string
	birthday: string
	phone_number: string
	avatar: string
	login_count: number
	createdAt: string
	updatedAt: string
	land_plots?: LandPlot[]
	missions?: Mission[]
	email_verified_at?: string | null
}
export interface Country {
	id: number
	iso2: string
	name: string
}

export interface State {
	id: number
	name: string
}

export interface LoginCredentials {
	email: string
	password: string
	device_name: string
}

export interface RegisterCredentials {
	name: string
	email: string
	password: string
	password_confirmation: string
	country_json?: any | null
	state_json?: any | null
	country_id?: null
	state_id?: null
	birthday: string
	phone_number: string
}

export interface UpdateProfile {
	name: string
	email: string
	country_json?: any | null
	state_json?: any | null
	birthday: string
	phone_number: string
	avatar?: string | File | null
}

export interface UpdateCredentials {
	password: string
	password_confirmation: string
}

export interface LoginResponse {
	token: string
	user: User
}

export interface ForgotPasswordRequest {
	email: string
}

export interface ForgotPasswordResponse {
	message: string
}

export interface ResetPasswordRequest {
	token: string
	email: string
	password: string
	password_confirmation: string
}

export interface ResetPasswordResponse {
	message: string
}
