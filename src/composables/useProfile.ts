import { ref, onMounted, computed } from 'vue'
import { UserService } from '@/services'
import { useAuthStore } from '@/stores/auth'
import { UpdateCredentials, type UpdateProfile, type User } from '@/types/user.types'
import { validateEditProfileForm, validateUpdateCredentials } from '@/utils/validations'
import { dismissToast, showError, showLoading, showSuccess } from '@/helpers/toastHelper'
import { Id } from 'vue3-toastify'
import profilePlaceHolder from '@/assets/images/profile-placeholder.png'
import { useCountryStateCity } from '@/composables/useCountryStateCity'

export function useProfile(loadCountriesOnInit = true) {
	const authStore = useAuthStore()
	const { countries, states, loadCountries, loadStates } = useCountryStateCity()
	const profile = ref<User | null>(null)
	const loading = ref(false)
	const loadingCredentials = ref(false)
	const error = ref<string | null>(null)
	const errors = ref<Record<string, string>>({})
	const toastId = ref<Id | null>(null)
	const errorCredentials = ref<string | null>(null)
	const errorsCredentials = ref<Record<string, string>>({})
	const previewImage = ref<string | null>(null)

	const user = ref(authStore.user)

	const form = ref<UpdateProfile>({
		avatar: user.value?.avatar || undefined,
		name: user.value?.name || '',
		email: user.value?.email || '',
		country_json: null,
		state_json: null,
		birthday: user.value?.birthday || '',
		phone_number: user.value?.phone_number || '',
	})

	// Función para buscar y asignar país y estado automáticamente
	const initializeCountryAndState = async () => {
		if (!user.value?.country && !user.value?.state) return

		try {
			// Cargar países si aún no están cargados
			if (countries.value.length === 0) {
				await loadCountries()
			}

			// Buscar y asignar país
			if (user.value.country) {
				const foundCountry = countries.value.find(
					(country) => country.name.toLowerCase() === user.value?.country?.toLowerCase()
				)
				if (foundCountry) {
					form.value.country_json = foundCountry

					// Cargar estados para este país y buscar el estado
					if (user.value.state) {
						await loadStates(foundCountry.iso2)
						const foundState = states.value.find(
							(state) => state.name.toLowerCase() === user.value?.state?.toLowerCase()
						)
						if (foundState) {
							form.value.state_json = foundState
						}
					}
				}
			}
		} catch (error) {
			console.error('Error initializing country and state:', error)
		}
	}

	const credentialsForm = ref<UpdateCredentials>({
		password: '',
		password_confirmation: '',
	})

	const displayImage = computed(() => {
		if (previewImage.value) {
			return previewImage.value
		}
		return user.value?.avatar || profilePlaceHolder
	})

	const handleFileChange = (file: File) => {
		form.value.avatar = file

		// Crear preview de la imagen
		const reader = new FileReader()
		reader.onload = (e) => {
			previewImage.value = e.target?.result as string
		}
		reader.readAsDataURL(file)
	}

	const resetPreview = () => {
		previewImage.value = null
	}

	// Validación simple
	function validate() {
		const validation = validateEditProfileForm(form.value)
		if (!validation.isValid) {
			errors.value = validation.errors
			error.value = Object.values(validation.errors)[0] // Primer error para mostrar

			return false
		}

		errors.value = {}
		error.value = null
		return true
	}

	function validatePassword() {
		const validation = validateUpdateCredentials(credentialsForm.value)

		if (!validation.isValid) {
			errorsCredentials.value = validation.errors
			errorCredentials.value = Object.values(validation.errors)[0] // Primer error para mostrar
			return false
		}

		errorsCredentials.value = {}
		errorCredentials.value = null
		return true
	}

	const loadProfile = async () => {
		loading.value = true
		error.value = null
		try {
			profile.value = await UserService.getProfile()
			// Actualizar el store con los datos más recientes
			authStore.updateUser(profile.value)
			user.value = profile.value

			// Actualizar el formulario con los nuevos datos
			form.value = {
				avatar: user.value?.avatar || undefined,
				name: user.value?.name || '',
				email: user.value?.email || '',
				country_json: null,
				state_json: null,
				birthday: user.value?.birthday || '',
				phone_number: user.value?.phone_number || '',
			}

			// Buscar y asignar automáticamente país y estado
			if (loadCountriesOnInit) {
				await initializeCountryAndState()
			}
		} catch (e: any) {
			error.value = e.message || 'Error al cargar el perfil'
			showError('Error al cargar el perfil')
		} finally {
			loading.value = false
		}
	}

	const updateProfile = async () => {
		if (!validate()) return

		toastId.value = showLoading('Guardando datos...')
		loading.value = true
		error.value = null

		try {
			// Limpiar los datos antes de enviar
			const updateData = {
				avatar: form.value.avatar,
				name: form.value.name,
				email: form.value.email,
				birthday: form.value.birthday,
				phone_number: form.value.phone_number,
				state_json: {
					name: form.value.state_json?.name || '',
					code: form.value.state_json?.iso2 || '',
				},
				country_json: {
					name: form.value.country_json?.name || '',
					code: form.value.country_json?.iso2 || '',
				},
				state_id: form.value.state_json?.id,
				country_id: form.value.country_json?.id,
			}

			// Si avatar no es un File válido, no lo envíes
			if (!(updateData.avatar instanceof File)) {
				delete updateData.avatar
			}

			UserService.updateProfile(authStore.user?.id || 0, updateData)
			profile.value = await UserService.getProfile()
			authStore.updateUser(profile.value)
			user.value = profile.value
			resetPreview()
			showSuccess('Perfil actualizado correctamente')
		} catch (e: any) {
			error.value = e.message || 'Error al actualizar el perfil'
			showError('Error al actualizar el perfil')
		} finally {
			dismissToast(toastId.value!)
			toastId.value = null
			loading.value = false
		}
	}

	const updatePassword = async () => {
		if (!validatePassword()) return
		toastId.value = showLoading('Cambiando credenciales...')

		loadingCredentials.value = true
		error.value = null

		try {
			await UserService.updatePassword(authStore.user?.id || 0, credentialsForm.value)
			showSuccess('Contraseña actualizada correctamente')
		} catch (e: any) {
			errorCredentials.value = e.message || 'Error al actualizar la contraseña'
			showError('Error al actualizar la contraseña')
		} finally {
			dismissToast(toastId.value!)
			toastId.value = null
			loadingCredentials.value = false
		}
	}

	const deleteAccount = async () => {
		toastId.value = showLoading('Eliminando cuenta...')

		loading.value = true
		error.value = null

		try {
			await UserService.deleteUser(authStore.user?.id || 0)
			authStore.logout()
			showSuccess('Cuenta eliminada correctamente')
		} catch (e: any) {
			error.value = e.message || 'Error al eliminar la cuenta'
			showError('Error al eliminar la cuenta')
		} finally {
			dismissToast(toastId.value!)
			toastId.value = null
			loading.value = false
		}
	}

	onMounted(async () => {
		if (authStore.isAuthenticated && !profile.value) {
			await loadProfile()
		} else if (authStore.isAuthenticated && user.value) {
			// Si ya tenemos el usuario pero no se han inicializado país y estado
			if (loadCountriesOnInit) {
				await initializeCountryAndState()
			}
		}
	})

	return {
		profile,
		loading,
		loadingCredentials,
		error,
		errorCredentials,
		form,
		credentialsForm,
		user,
		displayImage,
		previewImage,
		handleFileChange,
		resetPreview,
		loadProfile,
		updateProfile,
		updatePassword,
		deleteAccount,
		initializeCountryAndState,
	}
}
