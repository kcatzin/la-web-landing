<script setup lang="ts">
import { computed } from 'vue'
import { useTextClasses, useColorVariant } from '../../composables/useTextClasses'

/**
 * BaseText - Componente base para texto y párrafos
 *
 * @param tag - Elemento HTML a renderizar
 * @param variant - Variante de color/estilo
 * @param size - Tamaño del texto
 * @param weight - Peso de la fuente
 * @param align - Alineación del texto
 */
interface Props {
	/** Elemento HTML a renderizar */
	tag?: 'p' | 'span' | 'small' | 'em' | 'strong' | 'div'
	/** Variante de color/estilo */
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
	/** Tamaño del texto */
	size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
	/** Peso de la fuente */
	weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold'
	/** Alineación del texto */
	align?: 'left' | 'center' | 'right' | 'justify'
	/** Altura de línea */
	leading?: 'tight' | 'normal' | 'relaxed' | 'loose'
}

const props = withDefaults(defineProps<Props>(), {
	tag: 'p',
	variant: 'primary',
	size: 'md',
	weight: 'normal',
	align: 'left',
	leading: 'normal',
})

// Usar composables para consistencia
const { tailwindClasses } = useTextClasses({
	size: props.size,
	weight: props.weight,
	align: props.align,
	leading: props.leading,
})

const { variantClass } = useColorVariant('base-text', { variant: props.variant })

const textClasses = computed(() => [
	'base-text',
	`base-text--${props.tag}`,
	variantClass.value,
	...tailwindClasses.value,
])
</script>

<template>
	<component :is="tag" :class="textClasses">
		<slot />
	</component>
</template>

<style scoped>
.base-text {
	margin: 0;
	font-family: inherit;
}

/* Variantes de color */
.base-text--variant-primary {
	color: var(--color-landora-primary);
}

.base-text--variant-secondary {
	color: var(--color-landora-secondary);
}

.base-text--variant-muted {
	color: #9ca3af;
	opacity: 0.8;
}

.base-text--variant-accent {
	color: var(--color-landora-accent);
}

.base-text--variant-white {
	color: var(--color-landora-white);
}

.base-text--variant-black {
	color: var(--color-landora-black);
}

.base-text--variant-success {
	color: #10b981;
}

.base-text--variant-warning {
	color: #f59e0b;
}

.base-text--variant-error {
	color: #ef4444;
}

/* Estilos específicos por tag */
.base-text--small {
	font-size: 0.875rem;
}

.base-text--em {
	font-style: italic;
}

.base-text--strong {
	font-weight: 600;
}
</style>
