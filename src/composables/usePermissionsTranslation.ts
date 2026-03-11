export function usePermissionsTranslation() {
	// Define types for translation structure
	type Section = 'basic_information' | 'location' | 'documents' | 'photos' | 'features'

	type Field =
		| 'name'
		| 'description'
		| 'price'
		| 'currency'
		| 'size'
		| 'measurement_unit'
		| 'address'
		| 'city'
		| 'state'
		| 'country'
		| 'coordinates'
		| 'land_plot_plan'
		| 'ownership_document'
		| 'commercial_appraisal'
		| 'legal_letter'
		| 'environmental_impact_study'
		| 'zoning_certificate'
		| 'utilities_report'
		| string // Allow string for flexibility

	type FieldDetails = {
		label: string
		description: string
	}

	type Translations = {
		sections: Record<Section, string>
		fields: Record<Field, FieldDetails>
	}

	const translations: Translations = {
		sections: {
			basic_information: 'Información Básica',
			location: 'Ubicación',
			documents: 'Documentos',
			features: 'Características',
			photos: 'Fotos',
		},
		fields: {
			// Básicos
			name: {
				label: 'Nombre',
				description: 'El nombre que le has dado a la propiedad.',
			},
			description: {
				label: 'Descripción',
				description: 'La descripción general de tu terreno.',
			},
			// Ubicación
			address: {
				label: 'Dirección',
				description: 'La dirección física, coordenadas y el polígono del terreno.',
			},
			coordinates: {
				label: 'Coordenadas',
				description: 'La ubicación exacta en el mapa.',
			},
			polygon: {
				label: 'Polígono',
				description: 'La forma y dimensiones del terreno en el mapa.',
			},
			kmz: {
				label: 'Archivo KMZ',
				description: 'La forma y dimensiones del terreno en el mapa.',
			},
			// Características
			total_area: {
				label: 'Superficie total',
				description: 'La superficie total del terreno.',
			},
			land_use: {
				label: 'Uso del suelo',
				description: 'El propósito para el cual se utiliza el terreno.',
			},
			topography: {
				label: 'Topografía',
				description: 'La forma y dimensiones del terreno en el mapa.',
			},
			photos: {
				label: 'Fotos',
				description: 'Imágenes que muestran el terreno.',
			},
			// Documentos
			land_plot_plan: {
				label: 'Plano del terreno',
				description: 'Documento técnico que muestra las dimensiones del terreno.',
			},
			ownership_document: {
				label: 'Documento de propiedad',
				description: 'Comprobante legal de titularidad del terreno.',
			},
			commercial_appraisal: {
				label: 'Avalúo comercial',
				description: 'Documento que indica el valor comercial de la propiedad.',
			},
			legal_letter: {
				label: 'Carta legal',
				description: 'Documento legal relacionado con el terreno.',
			},
			environmental_impact_study: {
				label: 'Estudio de impacto ambiental',
				description: 'Documento que evalúa el impacto ambiental del terreno.',
			},
			zoning_certificate: {
				label: 'Certificado de zonificación',
				description: 'Documento que certifica la zonificación del terreno.',
			},
			utilities_report: {
				label: 'Informe de servicios',
				description: 'Documento que detalla los servicios disponibles en el terreno.',
			},
			construction_permit: {
				label: 'Permiso de construcción',
				description: 'Documento que autoriza la construcción en el terreno.',
			},
		},
	}

	const getSectionLabel = (section: string): string => {
		return translations.sections[section as Section] || section
	}

	const getFieldLabel = (field: string): string => {
		return translations.fields[field as Field]?.label || field
	}

	const getFieldDescription = (field: string): string => {
		return translations.fields[field as Field]?.description || 'Información sobre este campo.'
	}

	const isSensible = (key: string) => {
		const sensibleKeys = [
			'location',
			'polygon',
			'land_plot_plan',
			'ownership_document',
			'commercial_appraisal',
			'legal_letter',
		]
		return sensibleKeys.includes(key)
	}

	const isRequired = (key: string) => {
		const requiredKeys = ['name', 'description', 'photos']
		return requiredKeys.includes(key)
	}

	return {
		getSectionLabel,
		getFieldLabel,
		getFieldDescription,
		isSensible,
		isRequired,
	}
}
