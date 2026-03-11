export interface Mission {
	id: number
	status: string
	mission: MissionResource
	created_at?: string
	updated_at?: string
	deleted_at?: string
}

export interface MissionResource {
	id: number
	name: string
	slug: string
	created_at?: string
	updated_at?: string
	deleted_at?: string
}