<template>
	<div class="flex items-center gap-2">
		<input
			:id="name"
			:name="name"
			type="checkbox"
			:checked="modelValue"
			:disabled="disabled"
			@change="handleChange"
			:required="required"
			class="h-4 w-4 accent-landora-primary border-gray-300 rounded focus:ring-0 focus:ring-landora-primary disabled:opacity-50 disabled:cursor-not-allowed"
		/>
		<label
			v-if="label"
			:for="name"
			class="text-sm text-landora-primary font-medium cursor-pointer select-none"
		>
			{{ label }} <span v-if="withLink"><BaseLink :to="to" size="sm" variant="primary" :external="false" target="_blank" class="!px-0 underline">{{ linkText }}</BaseLink></span>
		</label>
	</div>
</template>

<script setup lang="ts">
import BaseLink from './BaseLink.vue'

interface Props {
	name: string
	label?: string
	modelValue: boolean
	disabled?: boolean
	required?: boolean
	withLink?: boolean
	linkText?: string
    to?: string | { name: string; hash?: string; params?: Record<string, any> }
}

withDefaults(defineProps<Props>(), {
	disabled: false,
	required: false,
	withLink: false,
	to: '/',
})

const emit = defineEmits<{
	'update:modelValue': [value: boolean]
}>()

function handleChange(event: Event) {
	const target = event.target as HTMLInputElement
	emit('update:modelValue', target.checked)
}
</script>
