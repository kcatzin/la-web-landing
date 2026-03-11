import { UpdateProfile } from '@/types/user.types'

// Validación de correo electrónico
export const validateEmail = (email: string): { isValid: boolean; error?: string } => {
	if (!email) {
		return { isValid: false, error: 'El correo es obligatorio' }
	}

	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
	if (!emailRegex.test(email)) {
		return { isValid: false, error: 'Ingresa un correo válido' }
	}

	return { isValid: true }
}

// Validación de teléfono (10 dígitos)
export const validatePhone = (phone: string): { isValid: boolean; error?: string } => {
	if (!phone) {
		return { isValid: false, error: 'El teléfono es obligatorio' }
	}

	const phoneRegex = /^\d{10}$/
	if (!phoneRegex.test(phone)) {
		return { isValid: false, error: 'El teléfono debe tener exactamente 10 dígitos' }
	}

	return { isValid: true }
}

export const validateBirthday = (birthday: string): { isValid: boolean; error?: string } => {
	if (!birthday) {
		return { isValid: false, error: 'La fecha de nacimiento es obligatoria' }
	}

	const birthDate = new Date(birthday)
	const today = new Date()

	// Verificar que la fecha sea válida
	if (isNaN(birthDate.getTime())) {
		return { isValid: false, error: 'Ingresa una fecha válida' }
	}

	// Verificar que no sea una fecha futura
	if (birthDate > today) {
		return { isValid: false, error: 'La fecha de nacimiento no puede ser futura' }
	}

	// Calcular la edad
	const age = calculateAge(birthDate, today)

	if (age < 18) {
		return { isValid: false, error: 'Debes tener al menos 18 años' }
	}

	return { isValid: true }
}

// Función helper para calcular la edad exacta
const calculateAge = (birthDate: Date, today: Date): number => {
	let age = today.getFullYear() - birthDate.getFullYear()
	const monthDiff = today.getMonth() - birthDate.getMonth()

	// Si no ha llegado el cumpleaños este año, restar 1
	if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
		age--
	}

	return age
}

// Validación de nombre (mínimo 3 caracteres)
export const validateName = (name: string): { isValid: boolean; error?: string } => {
	if (!name) {
		return { isValid: false, error: 'El nombre es obligatorio' }
	}

	if (name.trim().length < 3) {
		return { isValid: false, error: 'El nombre debe tener al menos 3 caracteres' }
	}

	return { isValid: true }
}

// Validación de contraseña
export const validatePassword = (password: string): { isValid: boolean; error?: string } => {
	if (!password) {
		return { isValid: false, error: 'La contraseña es obligatoria' }
	}

	if (password.length < 8) {
		return { isValid: false, error: 'La contraseña debe tener al menos 8 caracteres' }
	}

	if (!/[A-Z]/.test(password)) {
		return { isValid: false, error: 'La contraseña debe tener al menos una mayúscula' }
	}

	if (!/[a-z]/.test(password)) {
		return { isValid: false, error: 'La contraseña debe tener al menos una minúscula' }
	}

	if (!/\d/.test(password)) {
		return { isValid: false, error: 'La contraseña debe tener al menos un número' }
	}

	if (!/[^A-Za-z0-9]/.test(password)) {
		return { isValid: false, error: 'La contraseña debe tener al menos un carácter especial' }
	}

	return { isValid: true }
}

// Validación de confirmación de contraseña
export const validatePasswordConfirmation = (
	password: string,
	confirmation: string
): { isValid: boolean; error?: string } => {
	if (!confirmation) {
		return { isValid: false, error: 'Confirma tu contraseña' }
	}

	if (password !== confirmation) {
		return { isValid: false, error: 'Las contraseñas no coinciden' }
	}

	return { isValid: true }
}

// Validación completa del formulario de registro
export const validateRegisterForm = (form: {
	name: string
	email: string
	password: string
	password_confirmation: string
	phone_number: string
	country_json?: any | null
	state_json?: any | null
	birthday: string
}): { isValid: boolean; errors: Record<string, string> } => {
	const errors: Record<string, string> = {}

	const nameValidation = validateName(form.name)
	if (!nameValidation.isValid) errors.name = nameValidation.error!

	const emailValidation = validateEmail(form.email)
	if (!emailValidation.isValid) errors.email = emailValidation.error!

	const phoneValidation = validatePhone(form.phone_number)
	if (!phoneValidation.isValid) errors.phone_number = phoneValidation.error!

	if (!form.country_json) errors.country_json = 'El país es obligatorio'
	if (!form.state_json) errors.state_json = 'El estado es obligatorio'

	const birthdayValidation = validateBirthday(form.birthday)
	if (!birthdayValidation.isValid) errors.birthday = birthdayValidation.error!

	const passwordValidation = validatePassword(form.password)
	if (!passwordValidation.isValid) errors.password = passwordValidation.error!

	const passwordConfirmationValidation = validatePasswordConfirmation(
		form.password,
		form.password_confirmation
	)
	if (!passwordConfirmationValidation.isValid)
		errors.password_confirmation = passwordConfirmationValidation.error!

	return {
		isValid: Object.keys(errors).length === 0,
		errors,
	}
}

export const validateEditProfileForm = (
	form: UpdateProfile
): { isValid: boolean; errors: Record<string, string> } => {
	const errors: Record<string, string> = {}

	const nameValidation = validateName(form.name)
	if (!nameValidation.isValid) errors.name = nameValidation.error!

	const emailValidation = validateEmail(form.email)
	if (!emailValidation.isValid) errors.email = emailValidation.error!

	const phoneValidation = validatePhone(form.phone_number)
	if (!phoneValidation.isValid) errors.phone_number = phoneValidation.error!

	if (!form.country_json) errors.country_json = 'El país es obligatorio'
	if (!form.state_json) errors.state_json = 'El estado es obligatorio'

	const birthdayValidation = validateBirthday(form.birthday)
	if (!birthdayValidation.isValid) errors.birthday = birthdayValidation.error!

	return {
		isValid: Object.keys(errors).length === 0,
		errors,
	}
}

export const validateUpdateCredentials = (credentials: {
	password: string
	password_confirmation: string
}): { isValid: boolean; errors: Record<string, string> } => {
	const errors: Record<string, string> = {}

	const passwordValidation = validatePassword(credentials.password)
	if (!passwordValidation.isValid) errors.password = passwordValidation.error!

	const passwordConfirmationValidation = validatePasswordConfirmation(
		credentials.password || '',
		credentials.password_confirmation
	)
	if (!passwordConfirmationValidation.isValid)
		errors.password_confirmation = passwordConfirmationValidation.error!

	return {
		isValid: Object.keys(errors).length === 0,
		errors,
	}
}
