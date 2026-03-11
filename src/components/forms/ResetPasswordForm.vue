<script setup lang="ts">
import BaseInput from '@/components/common/BaseInput.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { usePasswordRecovery } from '@/composables/usePasswordRecovery'

const route = useRoute()
const { resetPasswordData, loading, resetPassword } = usePasswordRecovery()

function onSubmit(e: Event) {
	e.preventDefault()
	resetPassword()
}

onMounted(() => {
    // Obtener token y email de la URL
    const token = route.query.token as string
    const email = route.query.email as string
    
    // Asignarlos al resetPasswordData
    resetPasswordData.value.token = token
    resetPasswordData.value.email = email
    
})
</script>

<template>
	<form class="grid gap-6" @submit="onSubmit">
		<BaseTitle level="h2" variant="primary" size="2xl" weight="bold" align="center">
			Nueva contraseña
		</BaseTitle>
		<BaseInput
			v-model="resetPasswordData.password"
			id="newPassword"
			name="newPassword"
			type="password"
			label="Nueva contraseña"
			placeholder="Nueva contraseña"
			required
		/>
		<BaseInput
			v-model="resetPasswordData.password_confirmation"
			id="confirmPassword"
			name="confirmPassword"
			type="password"
			label="Confirmar contraseña"
			placeholder="Confirmar contraseña"
			required
		/>
		<BaseButton
			type="submit"
			variant="primary"
			size="md"
			:disabled="loading"
			class="w-full"
		>
			{{ loading ? 'Guardando...' : 'Guardar contraseña' }}
		</BaseButton>
	</form>
</template>
