<script setup lang="ts">
import { computed } from 'vue'

interface Props {
	variant?: 'primary' | 'secondary' | 'accent' | 'white'
	size?: 'sm' | 'md' | 'lg'
	to: string | { name: string; hash?: string; params?: Record<string, any> }
	external?: boolean
	target?: '_self' | '_blank'
}

const props = withDefaults(defineProps<Props>(), {
	to: '/',
	variant: 'primary',
	size: 'md',
	external: false,
	target: '_self'
})

// Detectar si es una ruta interna o externa
const isExternal = computed(() => {
	return props.external
})

const linkHref = computed(() => (typeof props.to === 'string' ? props.to : undefined))

const linkClasses = computed(() => {
	const base =
		'inline-block transition-colors duration-200 focus:outline-none focus:ring-none focus:ring-offset-2 cursor-pointer focus:ring-opacity-50'

	const variants = {
		primary: 'text-landora-primary hover:text-landora-secondary',
		secondary: 'text-landora-secondary hover:text-landora-primary',
		accent: 'text-landora-accent hover:text-landora-accent-hover',
		white: 'text-landora-white hover:text-landora-white-hover',
	}

	const sizes = {
		sm: 'px-3 py-1.5 text-sm',
		md: 'px-4 py-2 text-base',
		lg: 'px-6 py-3 text-lg',
	}

	return `${base} ${variants[props.variant]} ${sizes[props.size]}`
})
</script>
<template>
	<a
		v-if="isExternal"
		:href="linkHref"
		:class="linkClasses"
		target="_blank"
		rel="noopener noreferrer"
	>
		<slot />
	</a>
	<router-link v-else :to="to" :class="linkClasses" :target="target">
		<slot />
	</router-link>
</template>
