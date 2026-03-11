import { computed } from 'vue'

/**
 * Composable para generar clases de texto consistentes usando Tailwind CSS
 * Evita duplicación de lógica entre BaseTitle y BaseText
 */

export interface TextStyleProps {
	size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
	weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold'
	align?: 'left' | 'center' | 'right' | 'justify'
	leading?: 'tight' | 'normal' | 'relaxed' | 'loose'
}

export function useTextClasses(props: TextStyleProps) {
	const sizeClass = computed(() => {
		if (!props.size) return ''
		return `text-${props.size}`
	})

	const weightClass = computed(() => {
		if (!props.weight) return ''
		return `font-${props.weight}`
	})

	const alignClass = computed(() => {
		if (!props.align) return ''
		return `text-${props.align}`
	})

	const leadingClass = computed(() => {
		if (!props.leading || props.leading === 'normal') return 'leading-normal'
		return `leading-${props.leading}`
	})

	const tailwindClasses = computed(() =>
		[sizeClass.value, weightClass.value, alignClass.value, leadingClass.value].filter(Boolean)
	)

	return {
		tailwindClasses,
		sizeClass,
		weightClass,
		alignClass,
		leadingClass,
	}
}

/**
 * Composable para variantes de color consistentes
 */
export interface ColorVariantProps {
	variant?:
		| 'primary'
		| 'secondary'
		| 'muted'
		| 'accent'
		| 'white'
		| 'success'
		| 'warning'
		| 'error'
		| 'black'
}

export function useColorVariant(componentName: string, props: ColorVariantProps) {
	const variantClass = computed(() => {
		if (!props.variant) return ''
		return `${componentName}--variant-${props.variant}`
	})

	return {
		variantClass,
	}
}

/**
 * Utilidades para validar props de Tailwind
 */
export const TAILWIND_SIZES = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const
export const TAILWIND_WEIGHTS = ['light', 'normal', 'medium', 'semibold', 'bold'] as const
export const TAILWIND_ALIGNMENTS = ['left', 'center', 'right', 'justify'] as const
export const TAILWIND_LEADINGS = ['tight', 'normal', 'relaxed', 'loose'] as const

export function validateTailwindClass(value: string, allowedValues: readonly string[]): boolean {
	return allowedValues.includes(value)
}
