import { CreateLand, LandPlot, UpdateLand } from '@/types/landPlot.types'
import { ApiService } from './api'

export class LandPlotService {
	static async getLands(): Promise<LandPlot[]> {
		return ApiService.get<LandPlot[]>(`/land-plots`)
	}

	static async getLandPublicInfoById(id: number): Promise<LandPlot> {
		return ApiService.get<LandPlot>(`/land-plots/${id}/public`)
	}

	static async getLandById(id: number): Promise<LandPlot> {
		return ApiService.get<LandPlot>(`/land-plots/${id}?include[]=documents`)
	}

	static async createLand(landData: CreateLand): Promise<LandPlot> {
		return ApiService.post<LandPlot>('/land-plots', landData)
	}

	static async updateLand(id: number, landData: Partial<UpdateLand>): Promise<LandPlot> {
		// Verificar si hay un archivo en los datos
		const hasFile =
			landData.kmz instanceof File || landData.photos?.some((file) => file instanceof File)

		if (hasFile) {
			// Usar FormData para archivos
			const formData = new FormData()

			Object.keys(landData).forEach((key) => {
				const value = landData[key as keyof UpdateLand]
				if (value !== undefined && value !== null) {
					if (key === 'photos' && Array.isArray(value)) {
						// Manejo especial para el array de photos
						const validPhotos = value.filter(
							(photo): photo is File => photo instanceof File
						)
						validPhotos.forEach((photo) => {
							formData.append('photos[]', photo) // Usar notación de array
						})
					} else if (value instanceof File) {
						formData.append(key, value)
					} else {
						formData.append(key, String(value))
					}
				}
			})

			if (landData.polygon) {
				formData.append('polygon', JSON.stringify(landData.polygon))
			}

			return ApiService.putFormData<LandPlot>(`/land-plots/${id}`, formData)
		}

		// Para datos sin archivos, usar JSON normal
		return ApiService.put<LandPlot>(`/land-plots/${id}`, landData)
	}

	static async deleteLandPlot(id: number): Promise<void> {
		return ApiService.delete<void>(`/land-plots/${id}`)
	}

	static async deletePolygon(id: number): Promise<LandPlot> {
		return ApiService.patch<LandPlot>(`/land-plots/${id}/delete-polygon`)
	}

	static async getPublicSettingsByLandId(id: string | number): Promise<any> {
		return ApiService.get<any>(`/land-plots/${id}/public/settings`)
	}

	static async updatePublicSettingsByLandId(
		settingId: string | number,
		value?: boolean
	): Promise<any> {
		return ApiService.patch<any>(`/land-plots/public/settings/${settingId}`, {
			isPublic: value,
		})
	}
}
