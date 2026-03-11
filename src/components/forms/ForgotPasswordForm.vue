<script setup lang="ts">
import BaseInput from '@/components/common/BaseInput.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import BaseText from '@/components/common/BaseText.vue'
import { usePasswordRecovery } from '@/composables/usePasswordRecovery'

const { forgotPasswordData, loading, recoverPassword } = usePasswordRecovery()

function onSubmit(e: Event) {
	e.preventDefault()
	recoverPassword()
}
</script>

<template>
	<form class="grid gap-6" @submit="onSubmit">
		<BaseTitle level="h2" variant="primary" size="2xl" weight="bold" align="center">
			Recuperar contraseña
		</BaseTitle>
		<BaseText tag="p" size="sm" align="center">
			Ingresa tu correo y te enviaremos un enlace para restablecer tu contraseña.
		</BaseText>
		<BaseInput
			v-model="forgotPasswordData.email"
			id="forgotEmail"
			name="forgotEmail"
			type="email"
			label="Correo electrónico"
			placeholder="Correo electrónico"
			required
		/>
		<BaseButton
			type="submit"
			variant="primary"
			size="md"
			:disabled="loading"
			class="w-full"
		>
			{{ loading ? 'Enviando...' : 'Enviar enlace' }}
		</BaseButton>
	</form>
</template>
