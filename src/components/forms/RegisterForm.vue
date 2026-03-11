<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseInput from '@/components/common/BaseInput.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import BaseText from '@/components/common/BaseText.vue'
import BaseLink from '@/components/common/BaseLink.vue'
import BaseCheckbox from '@/components/common/BaseCheckbox.vue'
import CountrySelect from '@/components/common/CountrySelect.vue'
import StateSelect from '@/components/common/StateSelect.vue'
import { useSignUp } from '@/composables/useSignUp'

const { form, ableToReceiveUpdates, termsAccepted, isSubmitting, signUp } = useSignUp()

const passwordRules = computed(() => ({
	length: form.value.password?.length >= 8,
	upper: /[A-Z]/.test(form.value.password),
	lower: /[a-z]/.test(form.value.password),
	number: /\d/.test(form.value.password),
	special: /[!@#$%^&*]/.test(form.value.password),
}))

const showPasswordRules = computed(() => form.value.password && form.value.password.length > 0)

const passwordsMatch = computed(() => {
	if (!form.value.password_confirmation) return false
	return form.value.password === form.value.password_confirmation
})

const showPasswordMismatch = computed(
	() =>
		form.value.password_confirmation &&
		form.value.password_confirmation.length > 0 &&
		!passwordsMatch.value
)

const allPasswordRulesValid = computed(() => {
	const rules = passwordRules.value
	return rules.length && rules.upper && rules.lower && rules.number && rules.special
})

const canSubmit = computed(() => {
	return (
		allPasswordRulesValid.value &&
		form.value.password_confirmation?.length > 0 &&
		passwordsMatch.value
	)
})

function onSubmit(e: Event) {
	e.preventDefault()
	if (canSubmit.value) {
		signUp()
	}
}
</script>

<template>
	<form class="grid gap-6" @submit="onSubmit">
		<BaseTitle level="h2" variant="primary" size="2xl" weight="bold" align="center">
			Registrarse
		</BaseTitle>

		<div class="grid md:grid-cols-2 gap-4">
			<BaseInput
				v-model="form.name"
				id="firstName"
				name="firstName"
				type="text"
				label="Nombre completo"
				placeholder="Nombre completo"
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
				:maxlength="10"
				placeholder="Teléfono"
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
			<div>
				<BaseInput
					v-model="form.password"
					id="password"
					name="password"
					type="password"
					label="Contraseña"
					placeholder="Contraseña"
				/>

				<ul v-if="showPasswordRules" class="text-sm mt-1 space-y-1">
					<li :class="passwordRules.length ? 'text-green-600' : 'text-gray-400'">✔ Al menos 8 caracteres</li>
					<li :class="passwordRules.upper ? 'text-green-600' : 'text-gray-400'">✔ Una letra mayúscula</li>
					<li :class="passwordRules.lower ? 'text-green-600' : 'text-gray-400'">✔ Una letra minúscula</li>
					<li :class="passwordRules.number ? 'text-green-600' : 'text-gray-400'">✔ Un número</li>
					<li :class="passwordRules.special ? 'text-green-600' : 'text-gray-400'">✔ Un carácter especial (!@#$%^&*)</li>
				</ul>
			</div>

			<div>
				<BaseInput
					v-model="form.password_confirmation"
					id="confirmPassword"
					name="confirmPassword"
					type="password"
					label="Confirmar contraseña"
					placeholder="Confirmar contraseña"
				/>

				<p v-if="showPasswordMismatch" class="text-red-600 text-sm mt-1">
					Las contraseñas no coinciden
				</p>
			</div>

		</div>

		<div class="grid justify-center gap-4">
			<BaseCheckbox
				name="terms"
				label="Acepto los"
				v-model="termsAccepted"
				aria-required="true"
				required
				:with-link="true"
				:link-text="'términos y condiciones'"
				:to="{ name: 'tyc' }"
			/>

			<BaseCheckbox
				name="updates"
				label="Quiero recibir noticias y actualizaciones"
				v-model="ableToReceiveUpdates"
			/>
		</div>

		<BaseButton
			type="submit"
			variant="primary"
			size="md"
			:disabled="isSubmitting || !canSubmit"
			class="w-full"
		>
			{{ isSubmitting ? 'Enviando...' : 'Registrarse' }}
		</BaseButton>

		<BaseText tag="p" variant="primary" size="sm" align="center">
			¿Ya tienes cuenta?
			<BaseLink :to="{ name: 'login' }" size="sm" variant="primary" :external="false"
				>Inicia sesión</BaseLink
			>
		</BaseText>
	</form>
</template>
