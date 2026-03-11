<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseFile from '@/components/common/BaseFile.vue'
import BaseText from '@/components/common/BaseText.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import { useLandPlotDocuments } from '@/composables/useLandPlotDocuments'
import { showError } from '@/helpers/toastHelper'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCheckCircle, faFileAlt } from '@fortawesome/free-solid-svg-icons'
import { LandPlot } from '@/types/landPlot.types'

const props = defineProps<{
	landPlot: LandPlot
}>()

const emit = defineEmits<{
	reload: []
}>()

const {
	documentTypes,
	selectedFiles,
	loading,
	isSubmitting,
	error,
	setFile,
	saveDocuments,
	getSelectedFilesCount,
	hasSelectedFiles,
} = useLandPlotDocuments()

// Manejar cambios de archivo
function handleFileChange(documentTypeValue: string, file: File | null) {
	setFile(documentTypeValue, file)
}

// Función para eliminar archivo seleccionado
function removeFile(documentTypeValue: string) {
	setFile(documentTypeValue, null)
}

// Función para limpiar todos los archivos
function clearAllFiles() {
	Object.keys(selectedFiles.value).forEach((key) => {
		setFile(key, null)
	})
}

// Información sobre archivos seleccionados
const selectedFilesInfo = computed(() => {
	const count = getSelectedFilesCount()
	if (count === 0) return 'No hay archivos seleccionados'
	if (count === 1) return '1 archivo seleccionado'
	return `${count} archivos seleccionados`
})

// Guardar documentos
async function saveDocumentChanges() {
	if (!props.landPlot) {
		showError('ID del terreno requerido')
		return
	}

	const success = await saveDocuments(props.landPlot)
	if (success) {
		if (!hasSelectedFiles()) {
			emit('reload')
		}
	}
}
</script>

<template>
	<div class="w-full mx-auto">
		<!-- Header -->
		<div class="text-center mb-8">
			<BaseTitle level="h2" variant="primary" size="2xl" weight="bold">
				Documentación del Terreno
			</BaseTitle>
		</div>

		<!-- Indicador de carga -->
		<div v-if="loading" class="text-center py-12">
			<div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
			<BaseText tag="p" variant="muted" size="sm" class="mt-2">
				Cargando tipos de documentos...
			</BaseText>
		</div>

		<!-- Contenido principal -->
		<div v-else class="space-y-8">
			<!-- Grid de documentos -->
			<div class="card-static p-6">
				<div class="grid gap-6 md:grid-cols-2">
					<div
						v-for="document in documentTypes"
						:key="document.value"
						class="relative flex gap-1 items-center"
					>
						<BaseFile
							:id="`document_${document.value}`"
							:name="`document_${document.value}`"
							:label="document.name"
							:model-value="selectedFiles[document.value]"
							accept=".pdf"
							@update:model-value="(file) => handleFileChange(document.value, file)"
						/>

						<FontAwesomeIcon
							v-if="
								(landPlot?.documents ?? []).some(
									(doc) => doc.type === document.value
								)
							"
							:icon="faCheckCircle"
							class="text-landora-primary"
						/>
					</div>
				</div>
			</div>

			<!-- Información de archivos seleccionados -->
			<div v-if="!loading" class="text-center">
				<BaseText tag="p" variant="muted" size="sm">
					{{ selectedFilesInfo }}
				</BaseText>
			</div>

			<!-- Vista previa de archivos seleccionados -->
			<div v-if="hasSelectedFiles()" class="bg-gray-50 rounded-lg p-6">
				<div class="flex justify-between items-center mb-4">
					<BaseTitle level="h3" variant="black" size="lg" weight="semibold">
						Archivos listos para subir
					</BaseTitle>
					<button
						@click="clearAllFiles"
						class="text-red-500 hover:text-red-700 text-xs px-3 py-1 rounded border border-red-300 hover:bg-red-50 transition-colors"
					>
						Limpiar todo
					</button>
				</div>

				<div class="space-y-3">
					<div
						v-for="[docType, file] in Object.entries(selectedFiles).filter(
							([_, f]) => f !== null
						)"
						:key="docType"
						class="flex items-center justify-between bg-white p-3 rounded border shadow-sm"
					>
						<div class="flex items-center">
							<FontAwesomeIcon :icon="faFileAlt" class="w-4 h-4 text-gray-500 mr-2" />

							<div class="flex flex-col">
								<span class="text-sm font-medium text-gray-900">{{
									file?.name
								}}</span>
								<span class="text-xs text-gray-500">
									{{
										documentTypes.find((d) => d.value === docType)?.name ||
										docType
									}}
								</span>
							</div>
						</div>

						<div class="flex items-center space-x-3">
							<span class="text-xs text-gray-500">
								{{ (file?.size! / 1024 / 1024).toFixed(2) }} MB
							</span>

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

			<!-- Error general -->
			<BaseText v-if="error" tag="p" variant="error" size="sm" align="center">
				{{ error }}
			</BaseText>

			<!-- Botones de acción -->
			<div class="flex justify-end items-center pt-6">
				<BaseButton
					variant="primary"
					size="sm"
					@click="saveDocumentChanges"
					:disabled="!hasSelectedFiles() || isSubmitting"
				>
					{{
						isSubmitting
							? `Subiendo ${getSelectedFilesCount()} archivo(s)...`
							: 'Subir archivos'
					}}
				</BaseButton>
			</div>
		</div>
	</div>
</template>
