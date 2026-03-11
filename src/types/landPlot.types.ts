export interface LandPlot {
	user: object
	documents: Document[]
	photos: string[]
	id: number
	name: string
	status: string
	address: string
	coordinates: {
		lat: string
		lon: string
	}
	polygon: Array<{ lat: number; lng: number }>
	total_area: string
	land_use: string
	topography: string
	description: string
	created_at: string
	updated_at: string
	missing_fields: string
	can: {
		update: boolean
		delete: boolean
	}
}

export interface CreateLand {
	name: string
}

export interface UpdateLand {
	name?: string
	address?: string
	lat?: string
	lon?: string
	total_area?: string
	land_use?: string
	topography?: string
	description?: string
	kmz?: File
	polygon?: Array<{ lat: number; lng: number }>
	photos?: (File | null)[]
}

export interface Document {
	id: number
	name: string
	type: string
	document: string
	land_plot_id: number
	description: string
}
