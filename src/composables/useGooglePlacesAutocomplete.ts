import { ref } from 'vue'
import { useGoogleMapsLoader } from './useGoogleMapsLoader'

interface PlaceSuggestion {
	description: string
	place_id: string
}
interface PlaceCoordinates {
	lat: string
	lon: string
}
interface Bounds {
	south: number
	west: number
	north: number
	east: number
}
interface Options {
	region?: string
	locationRestriction?: Bounds
	minLength?: number
}

export function useGooglePlacesAutocomplete(options: Options) {
	const { isLoaded, error, loadPromise } = useGoogleMapsLoader()

	const suggestions = ref<PlaceSuggestion[]>([])
	const inFlight = ref(false)

	const fetchSuggestions = async (query: string): Promise<void> => {
		if (!isLoaded.value || !query?.trim() || query.length < (options.minLength || 3)) {
			suggestions.value = []
			return
		}
		inFlight.value = true
		try {
			const request = {
				input: query,
				region: options.region || 'MX',
				...(options.locationRestriction && {
					locationRestriction: options.locationRestriction,
				}),
			}

			const { suggestions: preds } =
				await google.maps.places.AutocompleteSuggestion.fetchAutocompleteSuggestions(
					request
				)

			suggestions.value = (preds ?? []).map((p) => ({
				description: p.placePrediction?.text?.text || '',
				place_id: p.placePrediction?.placeId || '',
			}))
		} catch (e: any) {
			error.value = 'Error al obtener sugerencias'
			suggestions.value = []
		} finally {
			inFlight.value = false
		}
	}

	const fetchPlaceDetails = async (placeId: string): Promise<PlaceCoordinates | null> => {
		if (!isLoaded.value) return null
		try {
			await loadPromise
			// New Places SDK v3
			const place = new google.maps.places.Place({ id: placeId, requestedLanguage: 'es' })
			await place.fetchFields({ fields: ['location'] })
			if (!place.location) return null
			return {
				lat: place.location.lat().toString(),
				lon: place.location.lng().toString(),
			}
		} catch {
			error.value = 'Error al obtener detalles del lugar'
			return null
		}
	}

	const clearSuggestions = () => (suggestions.value = [])

	return {
		suggestions,
		isLoaded,
		isLoading: inFlight,
		error,
		fetchSuggestions,
		fetchPlaceDetails,
		clearSuggestions,
	}
}
