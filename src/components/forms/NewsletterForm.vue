<template>
	<form @submit.prevent="handleSubmit" class="space-y-4">
		<div class="grid grid-cols-2 gap-4">
			<BaseInput
				v-model="name"
				id="NAME"
				name="name"
				type="text"
				placeholder="Tu nombre"
				label="Nombre"
			/>
			<BaseInput
				v-model="email"
				id="email"
				name="email"
				type="email"
				placeholder="tu@email.com"
				label="Email"
			/>
		</div>

		<BaseButton
			type="submit"
			variant="accent"
			:size="size"
			:disabled="isSubmitting"
			class="w-full"
		>
			{{ isSubmitting ? 'Enviando...' : props.actionText }}
		</BaseButton>

		<p v-if="message" class="text-sm text-center" :class="messageClass">
			{{ message }}
		</p>
	</form>
</template>

<script setup lang="ts">
import BaseButton from '@/components/common/BaseButton.vue'
import BaseInput from '@/components/common/BaseInput.vue'
import { useNewsletterForm } from '@/composables/useNewsletterForm'

const props = defineProps<{
	actionText: string
	size: 'md' | 'lg' | 'sm'
}>()

const { email, name, isSubmitting, message, messageClass, handleSubmit } = useNewsletterForm()
</script>
