// Type for permissions including dynamic document types
export interface Permissions {
	[key: string]: boolean
	name: boolean
	description: boolean
	location: boolean
	polygon: boolean
	totalArea: boolean
	landUse: boolean
	topography: boolean
	photos: boolean
}

export interface Permission {
	id: number
	section: string
	field: string
	public: number // 0 or 1
}
