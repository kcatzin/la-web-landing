<template>
	<button :class="buttonClasses" :disabled="disabled" @click="handleClick">
		<slot />
	</button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
	variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'ghostAlert' | 'danger'
	size?: 'xs' | 'sm' | 'md' | 'lg'
	disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
	variant: 'primary',
	size: 'md',
	disabled: false,
})

const emit = defineEmits<{
	click: []
}>()

const buttonClasses = computed(() => {
	const base =
		'font-semibold rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer focus:ring-opacity-50'

	const variants = {
		primary:
			'border border-landora-primary hover:border-landora-secondary bg-landora-primary hover:bg-landora-secondary text-white focus:ring-landora-primary',
		secondary:
			'border border-landora-secondary hover:border-landora-primary bg-landora-secondary hover:bg-landora-primary text-white focus:ring-landora-secondary',
		accent: 'border border-landora-accent hover:border-landora-accent-hover bg-landora-accent hover:bg-landora-accent-hover text-white focus:ring-landora-accent',
		outline:
			'border border-landora-primary bg-transparent text-landora-primary hover:bg-landora-primary hover:text-white focus:ring-landora-primary',
		ghost: 'border-0 bg-transparent text-landora-primary hover:text-landora-secondary focus:ring-landora-primary',
		ghostAlert: 'border-0 bg-transparent text-red-500 hover:text-red-400 focus:ring-red-500',
		danger: 'border border-red-500 bg-red-500 text-white hover:bg-red-400 focus:ring-red-500',
	}

	const sizes = {
		xs: 'px-2 py-1 text-xs',
		sm: 'px-3 py-1.5 text-sm',
		md: 'px-4 py-2 text-base',
		lg: 'px-6 py-3 text-lg',
	}

	const disabled = props.disabled ? 'opacity-50 cursor-not-allowed' : ''

	return `${base} ${variants[props.variant]} ${sizes[props.size]} ${disabled}`
})

const handleClick = () => {
	if (!props.disabled) {
		emit('click')
	}
}
</script>
