<template>
	<div class="relative">
        <select
            :id="name"
            :name="name"
            :disabled="disabled"
            :required="required"
            :value="modelValue"
            @change="handleChange"
            @focus="isFocused = true"
            @blur="isFocused = false"
            :class="selectClasses"
            class="peer"
        >
            <option v-for="option in options" :key="option.value" :value="option.value">
                {{ option.label }}
            </option>
        </select>
        <label
            v-if="label"
            :for="name"
            :class="labelClasses"
        >
            {{ label }}
        </label>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

interface Option {
	value: string
	label: string
}

interface Props {
	name: string
	label?: string
	modelValue: string
	options: Option[]
	disabled?: boolean
	required?: boolean
}

const props = withDefaults(defineProps<Props>(), {
	disabled: false,
	required: false,
})

const emit = defineEmits<{
	'update:modelValue': [value: string]
}>()

const isFocused = ref(false)

const selectClasses = computed(() => {
	const base = [
        'w-full text-sm px-4 py-3 border border-gray-300 rounded-md',
        'focus-visible:outline-none focus:ring-2 focus:ring-landora-primary focus:border-landora-primary',
        'bg-white text-gray-900',
        // Estilos específicos para Safari
        '-webkit-appearance-none appearance-none',
        'bg-white bg-[url("data:image/svg+xml,%3csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 20 20\'%3e%3cpath stroke=\'%236b7280\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'1.5\' d=\'M6 8l4 4 4-4\'/%3e%3c/svg%3e")]',
        'bg-no-repeat bg-right-2 bg-[length:1.5em_1.5em] pr-10'
    ]
    
    if (props.disabled) {
        base.push('opacity-50 cursor-not-allowed')
    }
    
    return base.join(' ')
})

const labelClasses = computed(() => {
    const base = [
        'absolute left-4 top-1/2 -translate-y-1/2 font-medium text-landora-primary',
		'bg-white px-1 transition-all duration-200 pointer-events-none',
        'z-10'
    ]

    if (isFocused.value || props.modelValue) {
        base.push('-translate-y-5 text-xs top-3')
    } else {
        base.push('scale-100 text-sm')
    }
    
    return base.join(' ')
})

const handleChange = (event: Event) => {
	const target = event.target as HTMLSelectElement
	emit('update:modelValue', target.value)
}
</script>
