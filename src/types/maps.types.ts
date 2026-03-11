// Defining interfaces for types
export interface LatLng {
	lat: number
	lng: number
}

export interface MapStyle {
	featureType: string
	stylers: Array<{ [key: string]: string }>
}

export interface GoogleMapsPolygonOptions {
	initialPath?: LatLng[]
	initialMode?: 'add' | 'edit' | 'view'
	threshold?: number
	initialCenter?: LatLng
}

// Extendemos los tipos para el polígono
export interface PolygonObject extends google.maps.Polygon {
	_listenerSetup?: boolean
}

export interface PolygonRef {
	polygon: PolygonObject
}
