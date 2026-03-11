<template>
	<div class="flex flex-col items-center gap-2 w-full">
		<div class="w-full aspect-[16/9] relative">
			<label
				:for="id"
				class="absolute inset-0 w-full h-full bg-gray-100 rounded-lg flex items-center justify-center cursor-pointer border-2 border-dashed border-gray-300 hover:border-landora-primary transition"
			>
				<template v-if="previewSrc">
					<img
						:src="previewSrc"
						alt="Previsualización"
						class="object-cover w-full h-full rounded-lg"
					/>
				</template>
				<template v-else>
					<span class="flex flex-col items-center text-gray-400">
						<FontAwesomeIcon :icon="faPlusCircle" size="xl" />
					</span>
				</template>
				<input
					:id="id"
					type="file"
					accept="image/*"
					class="hidden"
					@change="onFileChange"
				/>
			</label>
		</div>
		<!-- Mostrar "Quitar foto" solo si hay un archivo nuevo seleccionado -->
		<button
			v-if="hasNewFile"
			type="button"
			class="text-xs text-red-500 hover:underline mt-1"
			@click="removePhoto"
		>
			Quitar foto
		</button>
	</div>
</template>

<script setup lang="ts">
import { faPlusCircle } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { computed, ref, watch } from 'vue'

const props = defineProps<{
	id: string
	modelValue?: File | null
	initialUrl?: string | null
}>()

const emit = defineEmits<{
	(e: 'update:modelValue', file: File | null): void
}>()

// DataURL del archivo recién seleccionado (si existe)
const filePreviewUrl = ref<string | null>(null)

watch(
	() => props.modelValue,
	(file) => {
		if (file) {
			const reader = new FileReader()
			reader.onload = (e) => {
				filePreviewUrl.value = e.target?.result as string
			}
			reader.readAsDataURL(file)
		} else {
			filePreviewUrl.value = null
		}
	},
	{ immediate: true }
)

// Prioriza el archivo nuevo; si no hay, usa la URL inicial existente
const previewSrc = computed(() => filePreviewUrl.value ?? props.initialUrl ?? null)
const hasNewFile = computed(() => !!filePreviewUrl.value)

function onFileChange(event: Event) {
	const target = event.target as HTMLInputElement
	const file = target.files?.[0] || null
	emit('update:modelValue', file)
}

function removePhoto() {
	// Quita solo el archivo nuevo seleccionado; la imagen inicial seguirá visible
	emit('update:modelValue', null)
}
</script>
