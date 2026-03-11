<script setup lang="ts">
import { computed } from 'vue'
import { useTextClasses, useColorVariant } from '../../composables/useTextClasses'

/**
 * BaseTitle - Componente base para títulos y headings
 *
 * @param level - Nivel semántico del título (h1-h6, p)
 * @param variant - Variante de estilo del título
 * @param size - Tamaño visual del título
 * @param weight - Peso de la fuente
 */
interface Props {
	/** Nivel semántico del título */
	level?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
	/** Variante de color/estilo */
	variant?: 'primary' | 'secondary' | 'muted' | 'accent' | 'white' | 'black' | 'error'
	/** Tamaño visual */
	size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
	/** Peso de la fuente */
	weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold'
	/** Alineación del texto */
	align?: 'left' | 'center' | 'right'
}

const props = withDefaults(defineProps<Props>(), {
	level: 'h1',
	variant: 'primary',
	size: 'lg',
	weight: 'semibold',
	align: 'left',
})

// Usar composables para consistencia
const { tailwindClasses } = useTextClasses({
	size: props.size,
	weight: props.weight,
	align: props.align,
})

const { variantClass } = useColorVariant('base-title', { variant: props.variant })

const titleClasses = computed(() => [
	'base-title',
	`base-title--${props.level}`,
	variantClass.value,
	...tailwindClasses.value,
])
</script>

<template>
	<component :is="level" :class="titleClasses">
		<slot />
	</component>
</template>

<style scoped>
.base-title {
	margin: 0;
	line-height: 1.25;
	font-family: inherit;
}

/* Variantes de color */
.base-title--variant-primary {
	color: var(--color-landora-primary);
}

.base-title--variant-secondary {
	color: var(--color-landora-secondary);
}

.base-title--variant-muted {
	color: #9ca3af;
}

.base-title--variant-accent {
	color: var(--color-landora-accent);
}

.base-title--variant-white {
	color: var(--color-landora-white);
}

.base-title--variant-black {
	color: var(--color-landora-black);
}
.base-title--variant-error {
	color: var(--color-red-500);
}
</style>
