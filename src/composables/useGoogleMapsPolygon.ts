import { ref, computed, watchEffect, Ref } from 'vue'

import { LatLng, MapStyle, GoogleMapsPolygonOptions, PolygonRef } from '@/types/maps.types'

// Extendemos la interfaz de Window para incluir 'google'
declare global {
	interface Window {
		google: {
			maps: {
				event: {
					addListener: (
						instance: any,
						eventName: string,
						handler: (...args: any[]) => void
					) => void
				}
				geometry?: {
					spherical: {
						computeArea: (
							path: google.maps.LatLng[] | google.maps.MVCArray<google.maps.LatLng>
						) => number
					}
				}
			}
		}
	}
}

export default function useGoogleMapsPolygon(options: GoogleMapsPolygonOptions = {}) {
	const {
		initialPath = [],
		initialMode = 'add', // 'add', 'edit', 'view'
		threshold = 0.0001, // ~10 metros aprox
		initialCenter = { lat: 19.4326, lng: -99.1332 }, // CDMX por defecto
	} = options

	const path: Ref<LatLng[]> = ref(initialPath || [])
	const isClosed: Ref<boolean> = ref(initialPath && initialPath.length >= 3)
	const mode: Ref<'add' | 'edit' | 'view'> = ref(initialMode)
	const center: Ref<LatLng> = ref(initialCenter)
	const polygonRef: Ref<PolygonRef | null> = ref(null)
	const polygonArea: Ref<number> = ref(0)
	const polygonCenter: Ref<LatLng | null> = ref(null)

	// Crear una copia reactiva del path para forzar la re-renderización
	const polylinePath = computed<LatLng[]>(() => [...path.value])

	// Mapstyle para ocultar POIs
	const mapStyle: MapStyle[] = [
		{
			featureType: 'poi',
			stylers: [{ visibility: 'off' }],
		},
	]

	// Calcular el área del polígono
	function calculateArea(): number {
		if (!isClosed.value || path.value.length < 3 || !window.google?.maps?.geometry?.spherical) {
			return 0
		}

		try {
			// Convertir el array de LatLng a un array de google.maps.LatLng
			const googleLatLngs = path.value.map(
				(point) => new window.google.maps.LatLng(point.lat, point.lng)
			)

			// Calcular el área usando la API de geometría de Google Maps
			const area = window.google.maps.geometry.spherical.computeArea(googleLatLngs)
			return area
		} catch (error) {
			console.error('Error al calcular el área:', error)
			return 0
		}
	}

	// Calcular el centro del polígono
	function calculateCenter(): LatLng | null {
		if (!isClosed.value || path.value.length < 3) {
			return null
		}

		try {
			// Método simple: promedio de todas las coordenadas
			let sumLat = 0
			let sumLng = 0

			for (const point of path.value) {
				sumLat += point.lat
				sumLng += point.lng
			}

			return {
				lat: sumLat / path.value.length,
				lng: sumLng / path.value.length,
			}
		} catch (error) {
			console.error('Error al calcular el centro:', error)
			return null
		}
	}

	// Actualizar área y centro cuando el path cambia
	watchEffect(() => {
		if (isClosed.value && path.value.length >= 3) {
			polygonArea.value = calculateArea()
			polygonCenter.value = calculateCenter()
		} else {
			polygonArea.value = 0
			polygonCenter.value = null
		}
	})

	function handleClick(event: google.maps.MapMouseEvent): void {
		if (mode.value !== 'add' || isClosed.value) return

		const lat = event.latLng!.lat()
		const lng = event.latLng!.lng()
		const newPoint: LatLng = { lat, lng }

		if (path.value.length >= 3) {
			const first = path.value[0]
			const dist = Math.sqrt(Math.pow(lat - first.lat, 2) + Math.pow(lng - first.lng, 2))
			if (dist < threshold) {
				path.value = [...path.value, first] // cerrar el polígono
				isClosed.value = true
				return
			}
		}

		path.value = [...path.value, newPoint]
	}

	function resetDrawing(): void {
		path.value = []
		isClosed.value = false
		polygonArea.value = 0
		polygonCenter.value = null
	}

	function updatePathFromPolygon(): void {
		if (isClosed.value && polygonRef.value && polygonRef.value.polygon) {
			try {
				const newPath: LatLng[] = []
				const polygon = polygonRef.value.polygon
				const paths = polygon.getPath()

				// Actualiza todas las posiciones del polígono
				for (let i = 0; i < paths.getLength(); i++) {
					const point = paths.getAt(i)
					newPath.push({ lat: point.lat(), lng: point.lng() })
				}

				path.value = newPath

				// Actualizar área y centro
				polygonArea.value = calculateArea()
				polygonCenter.value = calculateCenter()
			} catch (error) {
				console.error('Error al actualizar el path:', error)
			}
		}
	}

	// Verifica si el polígono tiene el número mínimo de vértices requeridos
	function hasValidVertexCount(
		pathArray: google.maps.MVCArray<google.maps.LatLng> | null
	): boolean {
		if (!pathArray) return false
		const len = pathArray.getLength ? pathArray.getLength() : 0
		// Un polígono necesita al menos 3 vértices
		return len >= 3
	}

	// Setup para los eventos de Google Maps
	function setupPolygonEvents(): void {
		if (isClosed.value && polygonRef.value && polygonRef.value.polygon) {
			const polygon = polygonRef.value.polygon
			if (!polygon._listenerSetup) {
				// Obtener el MVCArray que contiene los vértices
				const pathArray = polygon.getPath()

				// Agregar listeners para cambios en los vértices individuales
				window.google.maps.event.addListener(pathArray, 'set_at', () => {
					updatePathFromPolygon()
				})

				window.google.maps.event.addListener(pathArray, 'insert_at', () => {
					updatePathFromPolygon()
				})

				window.google.maps.event.addListener(pathArray, 'remove_at', () => {
					// Verifica si el polígono aún tiene el número mínimo de vértices requeridos
					if (!hasValidVertexCount(pathArray)) {
						resetDrawing()
					} else {
						updatePathFromPolygon()
					}
				})

				// Listener para cuando se arrastra el polígono
				window.google.maps.event.addListener(polygon, 'dragend', () => {
					updatePathFromPolygon()
				})

				// Listener para eliminar vertices con click derecho
				window.google.maps.event.addListener(
					polygon,
					'rightclick',
					(e: google.maps.PolyMouseEvent) => {
						if (mode.value !== 'view' && e.vertex !== undefined) {
							const pathArray = polygon.getPath()

							// Verifica si eliminar este vértice haría que el polígono fuera inválido
							if (pathArray.getLength() <= 3) {
								alert(
									'Un polígono necesita al menos 3 vértices. Para eliminar este punto, primero añade más vértices.'
								)
								return
							}

							// Eliminar el vértice seleccionado
							pathArray.removeAt(e.vertex)

							// Actualizar los datos del path
							updatePathFromPolygon()
						}
					}
				)

				// Bandera para evitar listeners duplicados
				polygon._listenerSetup = true
			}
		}
	}

	// Configurar la supervisión del polígono
	watchEffect(() => {
		setupPolygonEvents()
	})

	// Esta función es para eventos del componente
	function onPathChanged(): void {
		updatePathFromPolygon()
	}

	// Cambiar el modo del mapa
	function setMode(newMode: 'add' | 'edit' | 'view'): void {
		mode.value = newMode
	}

	// Establecer un nuevo polígono
	function setPolygon(newPath: LatLng[] | null | undefined): void {
		path.value = newPath || []
		isClosed.value = newPath ? newPath.length >= 3 : false

		// Actualizar área y centro
		if (isClosed.value) {
			polygonArea.value = calculateArea()
			polygonCenter.value = calculateCenter()
		} else {
			polygonArea.value = 0
			polygonCenter.value = null
		}
	}

	// Obtener el polígono actual
	function getPolygon(): LatLng[] {
		return [...path.value]
	}

	// Formatear área para mostrar
	function formatArea(area: number): string {
		if (area < 1) {
			return '0 m²'
		}

		if (area < 10000) {
			// Menos de 1 hectárea, mostrar en metros cuadrados
			return `${Math.round(area)} m²`
		} else {
			// Más de 1 hectárea, mostrar en hectáreas
			const hectares = area / 10000
			return `${hectares.toFixed(2)} hectáreas`
		}
	}

	// Formatear coordenadas para mostrar
	function formatCoordinates(coords: LatLng | null): string {
		if (!coords) return 'No disponible'
		return `${coords.lat.toFixed(6)}, ${coords.lng.toFixed(6)}`
	}

	return {
		path,
		isClosed,
		mode,
		center,
		polylinePath,
		mapStyle,
		polygonRef,
		polygonArea,
		polygonCenter,

		// Métodos
		handleClick,
		resetDrawing,
		updatePathFromPolygon,
		onPathChanged,
		setMode,
		setPolygon,
		getPolygon,
		formatArea,
		formatCoordinates,
	}
}
