<script setup lang="ts">
import { computed } from 'vue'
import BaseInput from '@/components/common/BaseInput.vue'
import { useGooglePlacesAutocomplete } from '@/composables/useGooglePlacesAutocomplete'

interface Props {
	modelValue: string
	name: string // Hacer name requerido
	label?: string
	placeholder?: string
	required?: boolean
	disabled?: boolean
	locationRestriction?: {
		south: number
		west: number
		north: number
		east: number
	}
}

const props = withDefaults(defineProps<Props>(), {
	required: false,
	disabled: false,
})

const emit = defineEmits<{
	'update:modelValue': [value: string]
	'place-selected': [coordinates: { lat: string; lon: string }, placeId: string]
}>()

const {
	suggestions,
	isLoaded,
	isLoading,
	error,
	fetchSuggestions,
	fetchPlaceDetails,
	clearSuggestions,
} = useGooglePlacesAutocomplete({
	region: 'MX',
	locationRestriction: props.locationRestriction,
})

const inputValue = computed({
	get: () => props.modelValue,
	set: (value: string) => emit('update:modelValue', value),
})

const handleInput = () => {
	if (isLoaded.value) {
		fetchSuggestions(inputValue.value)
	}
}

const selectSuggestion = async (suggestion: { description: string; place_id: string }) => {
	inputValue.value = suggestion.description
	clearSuggestions()

	const coordinates = await fetchPlaceDetails(suggestion.place_id)
	if (coordinates) {
		emit('place-selected', coordinates, suggestion.place_id)
	}
}
</script>

<template>
	<div class="relative">
		<BaseInput
			v-model="inputValue"
			:placeholder="placeholder"
			:name="name"
			:label="label"
			:required="required"
			:disabled="disabled || !isLoaded"
			:readonly="isLoading"
			@input="handleInput"
			:autocomplete="'off'"
		/>

		<!-- Indicador de carga -->
		<div v-if="isLoading" class="absolute right-3 top-1/2 transform -translate-y-1/2">
			<div class="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
		</div>

		<!-- Lista de sugerencias -->
		<ul
			v-if="suggestions.length && isLoaded"
			class="absolute left-0 right-0 bg-white border border-gray-200 z-10 rounded shadow mt-1 max-h-60 overflow-y-auto"
		>
			<li
				v-for="suggestion in suggestions"
				:key="suggestion.place_id"
				@click="selectSuggestion(suggestion)"
				class="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm border-b border-gray-100 last:border-b-0 text-landora-primary"
			>
				{{ suggestion.description }}
			</li>
		</ul>

		<!-- Error del composable -->
		<p v-if="error" class="text-xs text-red-600 mt-1">
			{{ error }}
		</p>
	</div>
</template>
