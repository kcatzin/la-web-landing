/**
 * Design Tokens simplificados para la fase de construcción
 */

// Colores del sistema (simplificado)
export const colors = {
	// Colores principales de Landora
	primary: {
		500: '#006847',
		600: '#003F2A',
	},

	// Color de acento
	accent: {
		400: '#74DE78',
		500: '#43b146',
	},

	// Colores neutros básicos
	neutral: {
		50: '#f9fafb',
		400: '#9ca3af',
		500: '#6b7280',
		900: '#111827',
	},

	// Colores de estado esenciales
	semantic: {
		success: '#10b981',
		warning: '#f59e0b',
		error: '#ef4444',
	},
} as const

// Tipografía esencial
export const typography = {
	fontSize: {
		xs: '0.75rem',
		sm: '0.875rem',
		md: '1rem',
		lg: '1.125rem',
		xl: '1.25rem',
		'2xl': '1.5rem',
		'3xl': '1.875rem',
	},

	fontWeight: {
		light: 300,
		normal: 400,
		medium: 500,
		semibold: 600,
		bold: 700,
	},

	lineHeight: {
		tight: 1.25,
		normal: 1.5,
		relaxed: 1.625,
		loose: 2,
	},
} as const

// Espaciado básico
export const spacing = {
	sm: '0.5rem',
	md: '1rem',
	lg: '1.5rem',
	xl: '2rem',
} as const

// Utilidades simples
export function getColor(path: string): string {
	const keys = path.split('.')
	let value: any = colors

	for (const key of keys) {
		value = value[key]
		if (value === undefined) {
			return '#000000'
		}
	}

	return value
}

// Tipos básicos para TypeScript
export type FontSizeToken = keyof typeof typography.fontSize
export type FontWeightToken = keyof typeof typography.fontWeight
