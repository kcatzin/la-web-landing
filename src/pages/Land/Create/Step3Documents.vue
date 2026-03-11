<script setup lang="ts">
import BaseButton from '@/components/common/BaseButton.vue'
import BaseFile from '@/components/common/BaseFile.vue'
import BaseText from '@/components/common/BaseText.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import { useLandPlotDocuments } from '@/composables/useLandPlotDocuments'
import { faFileAlt } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { computed, onMounted } from 'vue'
import { useLandPlotDetail } from '@/composables/useLandPlotDetail'
import { router } from '@/router'

const props = defineProps<{
	landId: string
	landData: Record<string, any>
}>()

const {
	loading: loadingLandPlot,
	error: landplotError,
	loadLandPlot,
} = useLandPlotDetail(parseInt(props.landId))

const emit = defineEmits<{
	(e: 'next', data: { landId: string | null }): void
}>()

const {
	documentTypes,
	selectedFiles,
	loading,
	isSubmitting,
	error,
	setFile,
	saveDocumentsById,
	getSelectedFilesCount,
	hasSelectedFiles,
} = useLandPlotDocuments()

async function handleNext() {
	if (!props.landId) {
		return
	}

	const success = await saveDocumentsById(parseInt(props.landId))
	if (success) {
		emit('next', { landId: props.landId })
	}
}

// Manejar cambios de archivo - usar el value del documento como clave
function handleFileChange(documentTypeValue: string, file: File | null) {
	setFile(documentTypeValue, file)
}

// Información sobre archivos seleccionados
const selectedFilesInfo = computed(() => {
	const count = getSelectedFilesCount()
	if (count === 0) return 'No hay archivos seleccionados'
	if (count === 1) return '1 archivo seleccionado'
	return `${count} archivos seleccionados`
})

// Función para eliminar archivo específico
function removeFile(documentTypeValue: string) {
	setFile(documentTypeValue, null)
}

onMounted(async () => {
	if (props.landId && !isNaN(parseInt(props.landId))) {
		await loadLandPlot()
		if (!loadingLandPlot.value && landplotError.value) {
			// Si no hay errores, continuar al siguiente paso
			router.push({ name: 'not-found' })
		}
	} else {
		router.push({ name: 'not-found' })
	}
})
</script>

<template>
	<div class="grid gap-6 px-0 md:px-12">
		<div>
			<BaseTitle level="h2" variant="primary" size="2xl" weight="bold" align="center">
				¡Sube la documentación que tengas!
			</BaseTitle>
			<BaseText tag="p" variant="black" size="lg" weight="bold" align="center">
				Guarda y organiza tus archivos para que nunca los pierdas.
			</BaseText>
		</div>

		<!-- Indicador de carga -->
		<div v-if="loading" class="text-center">
			<div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
			<BaseText tag="p" variant="muted" size="sm" class="mt-2">
				Cargando tipos de documentos...
			</BaseText>
		</div>

		<!-- Grid de documentos -->
		<div v-else class="grid gap-6 md:grid-cols-2">
			<BaseFile
				v-for="document in documentTypes"
				:key="document.value"
				:id="`document_${document.value}`"
				:name="`document_${document.value}`"
				:label="document.name"
				:model-value="selectedFiles[document.value]"
				accept=".pdf"
				@update:model-value="(file) => handleFileChange(document.value, file)"
			/>
		</div>

		<!-- Información de archivos seleccionados -->
		<div v-if="!loading" class="w-full">
			<BaseText tag="p" variant="muted" size="sm" align="center" class="text-center">
				{{ selectedFilesInfo }}
			</BaseText>
		</div>

		<!-- Vista previa de archivos seleccionados -->
		<div v-if="hasSelectedFiles()" class="bg-gray-100 p-4 rounded-lg">
			<BaseText tag="p" variant="black" size="sm" weight="medium" class="mb-3">
				Archivos listos para subir:
			</BaseText>
			<div class="space-y-2">
				<div
					v-for="[docType, file] in Object.entries(selectedFiles).filter(
						([_, f]) => f !== null
					)"
					:key="docType"
					class="flex items-center justify-between bg-white p-2 rounded border"
				>
					<div class="flex items-center">
						<FontAwesomeIcon :icon="faFileAlt" class="w-4 h-4 text-gray-500 mr-2" />

						<div class="flex flex-col">
							<span class="text-sm text-gray-700">{{ file?.name }}</span>
							<span class="text-xs text-gray-500">
								{{
									documentTypes.find((d) => d.value === docType)?.name || docType
								}}
							</span>
						</div>
					</div>
					<div class="flex items-center space-x-2">
						<span class="text-xs text-gray-500">
							{{ (file?.size! / 1024 / 1024).toFixed(2) }} MB
						</span>

						<!-- Botón para eliminar archivo -->
						<button
							@click="removeFile(docType)"
							class="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50 transition-colors"
							title="Eliminar archivo"
						>
							<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
								<path
									fill-rule="evenodd"
									d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
									clip-rule="evenodd"
								/>
							</svg>
						</button>
					</div>
				</div>
			</div>
		</div>

		<!-- Error -->
		<BaseText v-if="error" tag="p" variant="error" size="xs" weight="normal" align="center">
			{{ error }}
		</BaseText>

		<BaseText tag="p" variant="muted" size="xs" weight="normal" align="center">
			Puedes guardar aquí cualquier archivo relacionado con tu terreno: escrituras, recibos,
			contratos, croquis, planos, etc.
			<br />
			No es obligatorio y puedes hacerlo más adelante desde tu panel.
		</BaseText>

		<BaseButton
			:disabled="isSubmitting || loading"
			@click="handleNext"
			variant="primary"
			size="sm"
			class="w-fit m-auto"
		>
			{{ isSubmitting ? `Subiendo ${getSelectedFilesCount()} archivo(s)...` : 'Continuar' }}
		</BaseButton>
	</div>
</template>
