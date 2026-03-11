export function useGoogleMapLandDetail() {
	// Función para calcular el porcentaje
	function calculateLandPercentage(areaInSquareMeters: number) {
		const earthLandSurfaceKm2 = 148940000 // km²
		const earthLandSurfaceM2 = earthLandSurfaceKm2 * 1000000 // m²

		const percentage = (areaInSquareMeters / earthLandSurfaceM2) * 100

		return {
			percentage: percentage,
			percentageFormatted: percentage.toExponential(2), // Notación científica
			readablePercentage: `1 de cada ${Math.round(earthLandSurfaceM2 / areaInSquareMeters).toLocaleString()}`,
		}
	}

	return {
		calculateLandPercentage,
	}
}
