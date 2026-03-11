<template>
	<div class="relative">
		<select
			:id="name"
			:name="name"
			:disabled="disabled || loadingStates || !country"
			:required="required"
			:value="selectedValue"
			@change="handleChange"
			@focus="isFocused = true"
			@blur="isFocused = false"
			:class="selectClasses"
			class="peer"
		>
			<option value="">
				{{ !country 
					? '' 
					: loadingStates 
						? 'Cargando estados...' 
						: '' 
				}}
			</option>
			<option v-for="state in states" :key="state.id" :value="state.id">
				{{ state.name }}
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
import { computed, ref, watch } from 'vue'
import { useCountryStateCity, type Country, type State } from '@/composables/useCountryStateCity'

interface Props {
	name: string
	label?: string
	modelValue: State | null
	country: Country | null
	disabled?: boolean
	required?: boolean
}

const props = withDefaults(defineProps<Props>(), {
	disabled: false,
	required: false,
})

const emit = defineEmits<{
	'update:modelValue': [value: State | null]
}>()

const { states, loadingStates, loadStates } = useCountryStateCity()
const isFocused = ref(false)

const selectedValue = computed(() => {
	return props.modelValue?.id?.toString() || ''
})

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
    
    if (props.disabled || loadingStates.value || !props.country) {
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
	const stateId = target.value
	
	if (!stateId) {
		emit('update:modelValue', null)
		return
	}
	
	const selectedState = states.value.find(state => state.id.toString() === stateId)
	emit('update:modelValue', selectedState || null)
}

// Cargar estados cuando cambie el país
watch(() => props.country, (newCountry) => {
	if (newCountry) {
		loadStates(newCountry.iso2)
	}
	// Limpiar selección de estado cuando cambie el país
	emit('update:modelValue', null)
}, { immediate: true })
</script>
