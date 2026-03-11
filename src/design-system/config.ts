/**
 * Configuración global del sistema de componentes
 */

import { reactive, readonly } from 'vue'
import { colors } from './tokens'

interface ComponentConfig {
	// Configuración de BaseTitle
	title: {
		defaultLevel: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
		defaultVariant: string
		defaultSize: string
		defaultWeight: string
	}

	// Configuración de BaseText
	text: {
		defaultTag: 'p' | 'span' | 'small' | 'em' | 'strong' | 'div'
		defaultVariant: string
		defaultSize: string
		defaultWeight: string
		defaultLeading: string
	}

	// Configuración básica de colores
	colors: {
		primary: string
		accent: string
		background: string
	}
}

const defaultConfig: ComponentConfig = {
	title: {
		defaultLevel: 'h1',
		defaultVariant: 'primary',
		defaultSize: 'lg',
		defaultWeight: 'semibold',
	},

	text: {
		defaultTag: 'p',
		defaultVariant: 'primary',
		defaultSize: 'md',
		defaultWeight: 'normal',
		defaultLeading: 'normal',
	},

	colors: {
		primary: colors.primary[500],
		accent: colors.accent[400],
		background: '#ffffff',
	},
}

// Estado reactivo global
const config = reactive<ComponentConfig>({ ...defaultConfig })

// Funciones para configurar el sistema
export function useComponentConfig() {
	const updateConfig = (newConfig: Partial<ComponentConfig>) => {
		Object.assign(config, newConfig)
	}

	const resetConfig = () => {
		Object.assign(config, defaultConfig)
	}

	const updateColors = (colors: Partial<ComponentConfig['colors']>) => {
		Object.assign(config.colors, colors)

		// Aplicar variables CSS automáticamente
		if (typeof window !== 'undefined') {
			const root = document.documentElement

			if (colors.primary) {
				root.style.setProperty('--color-landora-primary', colors.primary)
			}

			if (colors.accent) {
				root.style.setProperty('--color-landora-accent', colors.accent)
			}

			if (colors.background) {
				root.style.setProperty('--color-background', colors.background)
			}
		}
	}

	return {
		config: readonly(config),
		updateConfig,
		resetConfig,
		updateColors,
	}
}

// Plugin simplificado para Vue 3
export default {
	install(app: any, options: Partial<ComponentConfig> = {}) {
		// Aplicar configuración inicial
		Object.assign(config, options)

		// Hacer disponible globalmente
		app.config.globalProperties.$componentConfig = config
		app.provide('componentConfig', config)
	},
}
