<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseInput from '@/components/common/BaseInput.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faPen, faSave } from '@fortawesome/free-solid-svg-icons'
import { useProfile } from '@/composables/useProfile'
import BaseTitle from '../common/BaseTitle.vue'
import { useModal } from '@/composables/useModal'
import CountrySelect from '@/components/common/CountrySelect.vue'
import StateSelect from '@/components/common/StateSelect.vue'

const {
	error,
	errorCredentials,
	loading,
	loadingCredentials,
	form,
	credentialsForm,
	displayImage,
	handleFileChange,
	updateProfile,
	updatePassword,
	deleteAccount,
} = useProfile()

const { confirm } = useModal()

const fileInputRef = ref<HTMLInputElement | null>(null)

function triggerFileInput() {
	fileInputRef.value?.click()
}

function onSubmit(e: Event) {
	e.preventDefault()
	updateProfile()
}

function onSubmitPassword(e: Event) {
	e.preventDefault()
	updatePassword()
}

function onFileChange(event: Event) {
	const target = event.target as HTMLInputElement
	const file = target.files?.[0]
	if (file) {
		handleFileChange(file)
	}
}

const handleDeleteAccount = async () => {
	const confirmed = await confirm({
		title: '¿Eliminar cuenta?',
		message: 'Esta acción no se puede deshacer. Se eliminarán todos tus datos permanentemente.',
		confirmText: 'Eliminar cuenta',
		cancelText: 'Cancelar',
		variant: 'danger',
	})

	if (confirmed) {
		deleteAccount()
	}
}
</script>
<template>
	<form class="grid gap-6" @submit="onSubmit">
		<div
			class="m-auto w-40 h-40 border-4 border-dashed border-gray-200 rounded-full flex items-center justify-center relative p-4"
		>
			<img
				:src="displayImage"
				alt="Profile Picture"
				class="w-full h-full object-cover rounded-full"
			/>
			<input
				@change="onFileChange"
				type="file"
				accept="image/*"
				class="absolute opacity-0 w-full h-full pointer-events-none"
				ref="fileInputRef"
			/>
			<div
				id="profile-picture-btn"
				role="button"
				@click="triggerFileInput"
				class="absolute right-0 top-4 bg-gray-400 rounded-full p-2 w-6 h-6 flex items-center justify-center text-white cursor-pointer hover:bg-gray-500"
			>
				<FontAwesomeIcon :icon="faPen" class="text-xs" />
			</div>
		</div>

		<div class="card p-6 grid gap-4">
			<BaseTitle size="lg" align="center">Mi cuenta</BaseTitle>

			<div class="grid md:grid-cols-2 gap-4">
				<BaseInput
					v-model="form.name"
					id="firstName"
					name="firstName"
					type="text"
					label="Nombre"
					placeholder="Nombre"
					class="md:col-span-2"
				/>
				<BaseInput
					v-model="form.email"
					id="signupEmail"
					name="signupEmail"
					type="email"
					label="Correo electrónico"
					placeholder="Correo electrónico"
				/>
				<BaseInput
					v-model="form.phone_number"
					id="telephone"
					name="telephone"
					type="tel"
					label="Teléfono"
					placeholder="Teléfono"
					:maxlength="10"
				/>
				<CountrySelect
					v-model="form.country_json"
					id="country"
					name="country"
					label="País"
					required
				/>
				
				<StateSelect
					v-model="form.state_json"
					id="state"
					name="state"
					label="Estado"
					:country="form.country_json"
					required
				/>
				
				<BaseInput
					v-model="form.birthday"
					id="birthdate"
					name="birthdate"
					type="date"
					label="Fecha de nacimiento"
					placeholder="Fecha de nacimiento"
					class="md:col-span-2"
				/>
			</div>

			<div v-if="error" class="text-red-500 text-sm text-center">{{ error }}</div>

			<div class="flex justify-end gap-4">
				<BaseButton variant="primary" size="sm" :disabled="loading">
					{{ loading ? 'Guardando...' : 'Guardar' }}
					<FontAwesomeIcon :icon="faSave" class="ml-2" />
				</BaseButton>
			</div>
		</div>
	</form>

	<form class="grid gap-6 mt-6" @submit="onSubmitPassword">
		<hr class="border-t border-gray-200" />

		<div class="card p-6 grid gap-4">
			<BaseTitle size="lg" align="center">Seguridad</BaseTitle>

			<div class="grid md:grid-cols-2 gap-4">
				<BaseInput
					v-model="credentialsForm.password"
					id="password"
					name="password"
					type="password"
					label="Contraseña"
					placeholder="Contraseña"
				/>
				<BaseInput
					v-model="credentialsForm.password_confirmation"
					id="confirmPassword"
					name="confirmPassword"
					type="password"
					label="Confirmar contraseña"
					placeholder="Confirmar contraseña"
				/>
			</div>

			<div v-if="errorCredentials" class="text-red-500 text-sm text-center">
				{{ errorCredentials }}
			</div>

			<div class="flex justify-end gap-4">
				<BaseButton variant="primary" size="sm" :disabled="loadingCredentials">
					{{ loadingCredentials ? 'Guardando...' : 'Guardar' }}
					<FontAwesomeIcon :icon="faSave" class="ml-2" />
				</BaseButton>
			</div>
		</div>
	</form>

	<div class="mt-6 text-center">
		<BaseButton @click="handleDeleteAccount" variant="ghostAlert" size="sm">
			Eliminar cuenta
		</BaseButton>
	</div>
</template>
