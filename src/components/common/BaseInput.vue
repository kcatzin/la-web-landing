<template>
	<div class="relative base-input">
		<input
			:id="name"
			:name="name"
			:type="inputType"
			:placeholder="placeholder"
			:disabled="disabled"
			:required="required"
			:value="modelValue"
			@input="handleInput"
			@focus="isFocused = true"
			@blur="isFocused = false"
			:class="inputClasses"
			v-bind="inputAttributes"
			class="peer"
			:autocomplete="autocomplete"
		/>
		<label
			v-if="label"
			:for="name"
			:class="[
				'absolute left-4 top-1/2 -translate-y-1/2 font-medium text-landora-primary bg-white px-1 transition-all duration-200 pointer-events-none',
				isFocused || modelValue ? '-translate-y-5 text-xs top-3' : 'scale-100 text-sm',
			]"
		>
			{{ label }}
		</label>
		<!-- Botón mostrar/ocultar contraseña -->
		<BaseButton
			v-if="type === 'password'"
			type="button"
			@click="togglePassword"
			variant="ghost"
			size="sm"
			class="absolute right-1 top-1/2 -translate-y-1/2 !outline-none focus:!outline-none !ring-0 focus:!ring-0 focus:!ring-offset-0"
			tabindex="-1"
		>
			<FontAwesomeIcon :icon="showPassword ? faEyeSlash : faEye" />
		</BaseButton>
	</div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import BaseButton from './BaseButton.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'

interface Props {
	name: string
	label?: string
	modelValue: string
	type?: string
	placeholder?: string
	disabled?: boolean
	required?: boolean
	maxlength?: number
	autocomplete?: string
}

const props = withDefaults(defineProps<Props>(), {
	type: 'text',
	placeholder: '',
	disabled: false,
	required: false,
	autocomplete: 'on',
})

const emit = defineEmits<{
	'update:modelValue': [value: string]
}>()

const inputAttributes = computed(() => {
	const attrs: Record<string, any> = {}

	if (props.maxlength !== undefined) {
		attrs.maxlength = props.maxlength
	}

	return attrs
})

const isFocused = ref(false)
const showPassword = ref(false)

const inputType = computed(() => {
	return props.type === 'password' && showPassword.value ? 'text' : props.type
})

const inputClasses = computed(() => {
	const base =
		'w-full text-base sm:text-sm px-4 py-3 border border-gray-300 rounded-md appearance-none focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-landora-primary focus:border-landora-primary bg-white text-gray-900 placeholder:text-white focus:placeholder:text-gray-400'
	const disabled = props.disabled ? 'opacity-50 cursor-not-allowed' : ''
	return `${base} ${disabled}`
})

const handleInput = (event: Event) => {
	const target = event.target as HTMLInputElement
	emit('update:modelValue', target.value)
}

function togglePassword() {
	showPassword.value = !showPassword.value
}
</script>
<style>
/* Safari/iOS normaliza estilos nativos del input */
.base-input input {
	-webkit-appearance: none;
	appearance: none;
	background-clip: padding-box; /* evita inner shadow */
	caret-color: #111827; /* gris-900 */
}

/* Evita zoom al enfocar en iOS (requiere >=16px) */
@supports (-webkit-touch-callout: none) {
	.base-input input {
		font-size: 16px;
	}
}

/* Corrige autofill amarillo y color de texto en Safari */
.base-input input:-webkit-autofill,
.base-input input:-webkit-autofill:focus {
	-webkit-text-fill-color: #111827; /* gris-900 */
	transition: background-color 9999s ease-out 0s; /* oculta fondo amarillo */
}

/* Opcional: elimina resaltado al tocar en iOS */
.base-input input {
	-webkit-tap-highlight-color: transparent;
}
</style>
