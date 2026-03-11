<template>
	<div class="flex flex-col items-center">
		<label
			:for="id"
			class="flex items-center gap-2 cursor-pointer text-landora-primary hover:text-landora-primary font-semibold text-base py-2 px-4 rounded transition-colors duration-200"
		>
			<FontAwesomeIcon :icon="icon ? icon : faFileAlt" class="text-lg" />
			<span class="text-xs">{{ label }}</span>
			<input :id="id" type="file" class="hidden" :accept="accept" @change="onFileChange" />
		</label>
		<span v-if="fileName" class="text-xs text-gray-500 mt-1 truncate max-w-xs">{{
			fileName
		}}</span>
	</div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faFileAlt } from '@fortawesome/free-solid-svg-icons'

const props = defineProps<{
	id: string
	label: string
	icon?: any
	accept?: string
	modelValue?: File | null
}>()

const emit = defineEmits<{
	(e: 'update:modelValue', file: File | null): void
}>()

const fileName = ref('')

watch(
	() => props.modelValue,
	(file) => {
		fileName.value = file ? file.name : ''
	},
	{ immediate: true }
)

function onFileChange(event: Event) {
	const target = event.target as HTMLInputElement
	const file = target.files?.[0] || null
	emit('update:modelValue', file)
}
</script>
