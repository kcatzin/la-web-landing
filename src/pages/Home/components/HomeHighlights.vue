<script setup lang="ts">
import BaseText from '@/components/common/BaseText.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import { onMounted, ref, computed } from 'vue'
import { AdvancedMarker, GoogleMap, InfoWindow } from 'vue3-google-map'
import { useGoogleMapsLoader } from '@/composables/useGoogleMapsLoader'

// Tipado (opcional)
type LandPlot = {
	id: number
	title: string
	coords: { lat: number; lng: number }
	address: string
	link: string
}

const landplots = ref<LandPlot[]>([
	{
		id: 1,
		title: 'Paraíso',
		coords: { lat: 21.220761, lng: -89.632904 },
		address: 'Progreso, Paraíso, C.P. 97320, Mérida, Yuc.',
		link: 'https://tresraices.mx/',
	},
	{
		id: 2,
		title: 'Costa Dorada',
		coords: { lat: 21.289311, lng: -89.606848 },
		address: 'C.P. 97330, Chicxulub, Yuc.',
		link: 'https://tresraices.mx/',
	},
])

const mapId = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID
const centerCoordinates = { lat: 21.242499, lng: -89.616812 }

// Controla un único InfoWindow abierto
const selectedId = ref<number | null>(null)
const openInfoWindow = (id: number) => {
	selectedId.value = id
}
const closeInfoWindow = () => {
	selectedId.value = null
}
const selectedPlot = computed(() => {
	return landplots.value.find((p) => p.id === selectedId.value) ?? null
})
onMounted(() => {
	// Cualquier lógica adicional al montar el componente
	selectedId.value = null
})
const { isLoaded } = useGoogleMapsLoader()
</script>

<template>
	<section id="destacados" class="mx-auto max-w-5xl px-6 lg:px-8 grid items-center py-12">
		<BaseTitle level="h2" variant="primary" size="2xl" weight="bold" align="center">
			Destacados
		</BaseTitle>
		<BaseText tag="p" variant="primary" size="xs" align="center">
			Terrenos en México con alto potencial de valorización.
		</BaseText>
		<BaseText tag="p" variant="primary" size="xs" align="center">
			Explora hoy estas oportunidades para hacer crecer tu patrimonio.
		</BaseText>

		<GoogleMap
			v-if="isLoaded"
			:map-id="mapId"
			style="width: 100%; height: 500px"
			:center="centerCoordinates"
			:zoom="12"
			:clickable-icons="false"
			:street-view-control="false"
			:map-type-control="false"
			:map-type-id="'satellite'"
			class="rounded-md shadow-xl border border-gray-200 mt-8"
			@click="closeInfoWindow"
		>
			<AdvancedMarker
				v-for="landPlot in landplots"
				:key="landPlot.id"
				:options="{ position: landPlot.coords, title: landPlot.title }"
				@gmp-click.stop="openInfoWindow(landPlot.id)"
			/>
			<InfoWindow
				v-if="selectedPlot"
				:options="
					selectedPlot
						? { position: selectedPlot.coords, ariaLabel: selectedPlot.title }
						: undefined
				"
				class="p-2 max-w-xs grid gap-2"
				@closeclick="closeInfoWindow"
			>
				<h1 class="text-black text-lg font-semibold">{{ selectedPlot.title }}</h1>
				<div class="text-black text-sm">{{ selectedPlot.address }}</div>
			</InfoWindow>
		</GoogleMap>
	</section>
</template>
