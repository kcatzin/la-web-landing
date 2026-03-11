<script setup lang="ts">
import BaseButton from '@/components/common/BaseButton.vue'
import BaseInput from '@/components/common/BaseInput.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import { useContactForm } from '@/composables/useContactForm'
import BaseTextArea from '../common/BaseTextArea.vue'

const { name, email, subject, message, isSubmitting, sendMessage } = useContactForm()

function onSubmit(e: Event) {
	e.preventDefault()
	sendMessage()
}
</script>
<template>
	<form class="grid gap-6" @submit="onSubmit">
		<BaseTitle level="h2" variant="primary" size="2xl" weight="bold" align="left">
			Formulario de contacto
		</BaseTitle>

		<div class="grid md:grid-cols-2 gap-4">
			<BaseInput
				v-model="name"
				id="contactName"
				name="contactName"
				type="text"
				label="Nombre"
				placeholder="Nombre"
			/>
            <BaseInput
				v-model="email"
				id="contactEmail"
				name="contactEmail"
				type="email"
				label="Correo electrónico"
				placeholder="Correo electrónico"
			/>
            <BaseInput
				v-model="subject"
				id="contactSubject"
				name="contactSubject"
				type="text"
				label="Asunto"
				placeholder="Asunto"
                class="col-span-2"
			/>
            <BaseTextArea
				v-model="message"
				id="contactMessage"
				name="contactMessage"
				label="Mensaje"
				placeholder="Mensaje"
                class="col-span-2"
			/>
		</div>

		<BaseButton
			type="submit"
			variant="primary"
			size="md"
			:disabled="isSubmitting"
			class="w-full"
		>
			{{ isSubmitting ? 'Enviando...' : 'Enviar mensaje' }}
		</BaseButton>
	</form>
</template>
