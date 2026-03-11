<template>
	<div class="relative">
		<textarea
			:id="name"
			:name="name"
			:placeholder="placeholder"
			:disabled="disabled"
			:required="required"
			:value="modelValue"
			@input="handleInput"
			@focus="isFocused = true"
			@blur="isFocused = false"
			:class="inputClasses + ' peer resize-none'"
			rows="4"
		></textarea>
		<label
			v-if="label"
			:for="name"
			:class="[
				'absolute left-4 top-3 font-medium text-landora-primary bg-white px-1 transition-all duration-200 pointer-events-none',
				isFocused || modelValue ? '-translate-y-5 text-xs top-2' : 'scale-100 text-sm',
			]"
		>
			{{ label }}
		</label>
	</div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

interface Props {
	name: string
	label?: string
	modelValue: string
	placeholder?: string
	disabled?: boolean
	required?: boolean
}

const props = withDefaults(defineProps<Props>(), {
	placeholder: '',
	disabled: false,
	required: false,
})

const emit = defineEmits<{
	'update:modelValue': [value: string]
}>()

const isFocused = ref(false)

const inputClasses = computed(() => {
	const base =
		'w-full text-sm px-4 py-2 border border-gray-300 rounded-md focus-visible:outline-none focus:ring-2 focus:ring-landora-primary focus:border-landora-primary bg-white text-gray-900'
	const disabled = props.disabled ? 'opacity-50 cursor-not-allowed' : ''
	return `${base} ${disabled}`
})

const handleInput = (event: Event) => {
	const target = event.target as HTMLTextAreaElement
	emit('update:modelValue', target.value)
}
</script>
