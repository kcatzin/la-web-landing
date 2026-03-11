import {
	CreateDocument,
	UpdateDocument,
	Document,
	DocumentType,
} from '@/types/landPlotDocument.types'
import { ApiService } from './api'

export class LandPlotDocumentService {
	static async getDocumentTypes(): Promise<DocumentType[]> {
		return ApiService.get<DocumentType[]>(`/land-plots/documents/types`)
	}

	static async createDocument(
		landPlotId: number,
		documentData: CreateDocument
	): Promise<Document> {
		// Usar FormData para archivos
		const formData = new FormData()

		Object.keys(documentData).forEach((key) => {
			const value = documentData[key as keyof CreateDocument]
			if (value !== undefined && value !== null) {
				if (value instanceof File) {
					formData.append(key, value)
				} else {
					formData.append(key, String(value))
				}
			}
		})
		return ApiService.postFormData<Document>(`/land-plots/${landPlotId}/documents`, formData)
	}

	static async updateDocument(
		landPlotId: number,
		documentId: number,
		documentData: Partial<UpdateDocument>
	): Promise<Document> {
		// Usar FormData para archivos
		const formData = new FormData()

		Object.keys(documentData).forEach((key) => {
			const value = documentData[key as keyof UpdateDocument]
			if (value !== undefined && value !== null) {
				if (value instanceof File) {
					formData.append(key, value)
				} else {
					formData.append(key, String(value))
				}
			}
		})
		return ApiService.putFormData<Document>(
			`/land-plots/${landPlotId}/documents/${documentId}`,
			formData
		)
	}

	static async deleteDocument(landPlotId: number, documentId: number): Promise<void> {
		return ApiService.delete<void>(`/land-plots/${landPlotId}/documents/${documentId}`)
	}
}
