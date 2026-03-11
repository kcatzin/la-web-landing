import { onMounted, ref } from 'vue'
import { showError, showSuccess, showLoading, dismissToast } from '@/helpers/toastHelper'
import { LandPlotDocumentService } from '@/services/landPlotDocuments.service'
import { CreateDocument, DocumentType } from '@/types/landPlotDocument.types'
import { Id } from 'vue3-toastify'
import { LandPlot } from '@/types/landPlot.types'

export function useLandPlotDocuments() {
	const documentTypes = ref<DocumentType[]>([])
	const selectedFiles = ref<Record<string, File | null>>({})
	const loading = ref(true)
	const isSubmitting = ref(false)
	const error = ref<string | null>(null)
	const toastId = ref<Id | null>(null)

	async function getDocumentTypes() {
		loading.value = true
		error.value = null

		try {
			const response = await LandPlotDocumentService.getDocumentTypes()
			// Convert object to array
			documentTypes.value = Object.values(response) as DocumentType[]

			// Inicializar selectedFiles con las claves de los tipos de documento
			const filesObj: Record<string, File | null> = {}

			// Usar las claves del objeto respuesta como keys para selectedFiles
			Object.keys(response).forEach((key) => {
				filesObj[key] = null
			})

			selectedFiles.value = filesObj
		} catch (e: any) {
			error.value = e.message || 'Ocurrió un error al cargar los tipos de documentos'
			showError(error.value!)
		} finally {
			loading.value = false
		}
	}

	function setFile(documentTypeValue: string, file: File | null) {
		selectedFiles.value[documentTypeValue] = file
	}

	async function saveDocumentsById(landPlotId: number): Promise<boolean> {
		if (!landPlotId) {
			error.value = 'ID del terreno requerido'
			showError(error.value!)
			return false
		}

		// Filtrar solo los archivos seleccionados
		const filesToUpload = Object.entries(selectedFiles.value).filter(
			([_, file]) => file !== null
		)

		if (filesToUpload.length === 0) {
			// Si no hay archivos, no es un error, simplemente continúa
			return true
		}

		toastId.value = showLoading(`Subiendo ${filesToUpload.length} documento(s)...`)
		isSubmitting.value = true
		error.value = null

		try {
			// Subir cada documento por separado
			const uploadPromises = filesToUpload.map(async ([documentTypeKey, file]) => {
				const documentData: CreateDocument = {
					name: file!.name,
					description: 'n/a',
					type: documentTypeKey, // Usar la clave del objeto como type
					document: file!,
				}

				return await LandPlotDocumentService.createDocument(landPlotId, documentData)
			})

			// Esperar a que todos se suban
			const results = await Promise.all(uploadPromises)

			showSuccess(`${results.length} documento(s) subido(s) exitosamente`)

			// Limpiar archivos seleccionados después del éxito
			Object.keys(selectedFiles.value).forEach((key) => {
				selectedFiles.value[key] = null
			})

			return true
		} catch (e: any) {
			error.value = e.message || 'Ocurrió un error al guardar los documentos'
			showError(error.value!)
			return false
		} finally {
			if (toastId.value) {
				dismissToast(toastId.value)
				toastId.value = null
			}
			isSubmitting.value = false
		}
	}

	async function saveDocuments(landPlot: LandPlot): Promise<boolean> {
		if (!landPlot) {
			error.value = 'ID del terreno requerido'
			showError(error.value!)
			return false
		}

		// Filtrar solo los archivos seleccionados
		const filesToUpload = Object.entries(selectedFiles.value).filter(
			([_, file]) => file !== null
		)

		if (filesToUpload.length === 0) {
			// Si no hay archivos, no es un error, simplemente continúa
			return true
		}

		toastId.value = showLoading(`Subiendo ${filesToUpload.length} documento(s)...`)
		isSubmitting.value = true
		error.value = null

		try {
			// Subir cada documento por separado
			const uploadPromises = filesToUpload.map(async ([documentTypeKey, file]) => {
				const documentData: CreateDocument = {
					name: file!.name,
					description: 'n/a',
					type: documentTypeKey, // Usar la clave del objeto como type
					document: file!,
				}

				const documentsLoaded = landPlot.documents.filter(
					(doc) => doc.type === documentTypeKey
				)

				if (documentsLoaded.length > 0) {
					// Si el documento ya existe, actualizarlo
					return await LandPlotDocumentService.updateDocument(
						landPlot.id,
						documentsLoaded[0].id,
						documentData
					)
				}

				return await LandPlotDocumentService.createDocument(landPlot.id, documentData)
			})

			// Esperar a que todos se suban
			const results = await Promise.all(uploadPromises)

			showSuccess(`${results.length} documento(s) subido(s) exitosamente`)

			// Limpiar archivos seleccionados después del éxito
			Object.keys(selectedFiles.value).forEach((key) => {
				selectedFiles.value[key] = null
			})

			return true
		} catch (e: any) {
			error.value = e.message || 'Ocurrió un error al guardar los documentos'
			showError(error.value!)
			return false
		} finally {
			if (toastId.value) {
				dismissToast(toastId.value)
				toastId.value = null
			}
			isSubmitting.value = false
		}
	}

	// Función para obtener información de archivos seleccionados
	const getSelectedFilesCount = () => {
		return Object.values(selectedFiles.value).filter((file) => file !== null).length
	}

	const hasSelectedFiles = () => {
		return getSelectedFilesCount() > 0
	}

	onMounted(() => {
		getDocumentTypes()
	})

	return {
		documentTypes,
		selectedFiles,
		loading,
		isSubmitting,
		error,
		setFile,
		saveDocuments,
		saveDocumentsById,
		getSelectedFilesCount,
		hasSelectedFiles,
		getDocumentTypes,
	}
}
