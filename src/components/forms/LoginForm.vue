<script setup lang="ts">
import BaseButton from '@/components/common/BaseButton.vue'
import BaseInput from '@/components/common/BaseInput.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import BaseText from '@/components/common/BaseText.vue'
import BaseLink from '@/components/common/BaseLink.vue'
import { useLogin } from '@/composables/useLogin'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faQuestionCircle } from '@fortawesome/free-solid-svg-icons'

const { email, password, isSubmitting, login } = useLogin()

function onSubmit(e: Event) {
	e.preventDefault()
	login()
}
</script>
<template>
	<form class="grid gap-6" @submit="onSubmit">
		<BaseTitle level="h2" variant="primary" size="2xl" weight="bold" align="center">
			Iniciar sesión
		</BaseTitle>

		<div class="grid gap-4">
			<BaseInput
				v-model="email"
				id="authEmail"
				name="authEmail"
				type="email"
				label="Correo electrónico"
				placeholder="Correo electrónico"
			/>
			<BaseInput
				v-model="password"
				id="password"
				name="password"
				type="password"
				label="Contraseña"
				placeholder="Contraseña"
			/>
			<BaseLink :to="{ name: 'forgot-password' }" size="sm" variant="primary" :external="false" class="w-fit">
				<FontAwesomeIcon :icon="faQuestionCircle" />
				Olvidé mi contraseña
			</BaseLink>
		</div>

		<BaseButton
			type="submit"
			variant="primary"
			size="md"
			:disabled="isSubmitting"
			class="w-full"
		>
			{{ isSubmitting ? 'Enviando...' : 'Iniciar sesión' }}
		</BaseButton>

		<BaseText tag="p" variant="primary" size="sm" align="center">
			¿Aún no tienes cuenta?
			<BaseLink :to="{ name: 'register' }" size="sm" variant="primary" :external="false"
				>Regístrate</BaseLink
			>
		</BaseText>
	</form>
</template>
