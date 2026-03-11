<template>
	<div class="relative">
		<slot name="select" />
		<label
			v-if="label"
			:for="name"
			:class="[
				'absolute left-4 top-1/2 -translate-y-1/2 font-medium text-landora-primary bg-white px-1 transition-all duration-200 pointer-events-none',
				'-translate-y-5 text-xs top-3',
			]"
		>
			{{ label }}
		</label>
	</div>
</template>

<script setup lang="ts">

interface Props {
	name: string
	value?: string
	label?: string
	disabled?: boolean
	required?: boolean
}

withDefaults(defineProps<Props>(), {
	disabled: false,
	required: false,
})
</script>
