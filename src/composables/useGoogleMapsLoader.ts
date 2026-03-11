import { ref } from 'vue'
import { Loader, LoaderOptions } from '@googlemaps/js-api-loader'

const isLoaded = ref(false)
const isLoading = ref(false)
const error = ref<string | null>(null)
let loadPromise: Promise<typeof google> | null = null
let initialized = false

// Load a superset of libraries needed across the app
const REQUIRED_LIBS = ['places', 'geometry', 'marker'] as const

export function useGoogleMapsLoader() {
	if (!initialized) {
		initialized = true

		if (typeof window !== 'undefined' && (window as any).google?.maps) {
			// Already loaded (avoid the “already loaded outside” warning)
			isLoaded.value = true
			loadPromise = Promise.resolve(google)
		} else {
			isLoading.value = true
			const options: LoaderOptions = {
				apiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
				version: 'weekly',
				libraries: Array.from(new Set([...REQUIRED_LIBS])),
				language: 'es',
				region: 'MX',
			}
			const loader = new Loader(options)
			loadPromise = loader
				.load()
				.then((g) => {
					isLoaded.value = true
					return g
				})
				.catch((e: any) => {
					error.value = e?.message ?? String(e)
					throw e
				})
				.finally(() => {
					isLoading.value = false
				})
		}
	}

	return { isLoaded, isLoading, error, loadPromise: loadPromise! }
}
