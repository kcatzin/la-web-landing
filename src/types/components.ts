// Tipos para la API
export interface NewsletterSubscription {
	email: string
	timestamp: Date
}

export interface ApiResponse<T> {
	success: boolean
	data?: T
	message?: string
	error?: string
}

// Tipos para componentes
export interface ButtonProps {
	variant?: 'primary' | 'secondary' | 'accent'
	size?: 'sm' | 'md' | 'lg'
	disabled?: boolean
}

export interface LottieProps {
	animationData: any
	width?: string
	loop?: boolean
	autoplay?: boolean
}

// Tipos para BaseTitle
export interface BaseTitleProps {
	level?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
	variant?: 'primary' | 'secondary' | 'muted' | 'accent' | 'white'
	size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
	weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold'
	align?: 'left' | 'center' | 'right'
}

// Tipos para BaseText
export interface BaseTextProps {
	tag?: 'p' | 'span' | 'small' | 'em' | 'strong' | 'div'
	variant?:
		| 'primary'
		| 'secondary'
		| 'muted'
		| 'accent'
		| 'white'
		| 'success'
		| 'warning'
		| 'error'
	size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
	weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold'
	align?: 'left' | 'center' | 'right' | 'justify'
	leading?: 'tight' | 'normal' | 'relaxed' | 'loose'
}

// Tipos comunes para componentes de texto
export type TextVariant = 'primary' | 'secondary' | 'muted' | 'accent' | 'white'
export type TextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type FontWeight = 'light' | 'normal' | 'medium' | 'semibold' | 'bold'
export type TextAlign = 'left' | 'center' | 'right' | 'justify'
