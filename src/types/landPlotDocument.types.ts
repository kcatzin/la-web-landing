export interface Document {
	id: number
	land_plot_id: number
	name: string
	description: string
	type: string
	created_at: string
	updated_at: string
	missing_fields: string
}

export interface CreateDocument {
	name: string
	description: string
	type: string
	document: File
}

export interface UpdateDocument {
	name?: string
	description?: string
	type: string
	document: File
}

export interface DocumentType {
	name: string
	value: string
}
