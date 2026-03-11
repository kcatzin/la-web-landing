<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useGoogleMapsLoader } from '@/composables/useGoogleMapsLoader'
import { GoogleMap, Polyline, Polygon, InfoWindow } from 'vue3-google-map'
import useGoogleMapsPolygon from '@/composables/useGoogleMapsPolygon'
import BaseButton from './BaseButton.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
	faCodeBranch,
	faEarthAmerica,
	faLocation,
	faPencil,
} from '@fortawesome/free-solid-svg-icons'
import { showError } from '@/helpers/toastHelper'
import { useUpdateLandPlot } from '@/composables/useUpdateLandPlot'
import { useModal } from '@/composables/useModal'
import { LandPlot } from '@/types/landPlot.types'
import { LatLng } from '@/types/maps.types'

const props = defineProps<{
	landId: number | string
	landInfo: LandPlot | null
	address: string | undefined
	center: LatLng | { lat: 19.4326; lng: -99.1332 }
	initialPath: Array<LatLng> | undefined
	mode: 'add' | 'edit' | 'view' // 'view', 'edit', 'add'
}>()

const { isLoaded, error: mapsLoadError } = useGoogleMapsLoader()

// Emitir cambios en el polígono
const emit = defineEmits(['update:polygon'])
const { confirm } = useModal()

const {
	path,
	isClosed,
	polylinePath,
	mapStyle,
	polygonRef,
	polygonArea,
	polygonCenter,
	handleClick,
	resetDrawing,
	onPathChanged,
	updatePathFromPolygon,
	formatArea,
	formatCoordinates,
} = useGoogleMapsPolygon({
	initialPath: props.initialPath || undefined,
	initialMode: props.mode,
	initialCenter: props.center,
})

const { form, updateLandPlot, deletePolygon } = useUpdateLandPlot(props)

const isEditable = computed(() => props.mode === 'add' || props.mode === 'edit')
const isDraggable = computed(() => props.mode === 'add' || props.mode === 'edit')
const centerCoordinates = computed(() => ({
	lat: props.center.lat,
	lng: props.center.lng,
}))

// Determinar el estado del polígono
const polygonStatus = computed(() => {
	if (!isClosed.value) return 'Dibujando'
	if (props.mode === 'edit') return 'Editando'
	if (props.mode === 'view') return 'Visualizando'
	return 'Completado'
})

const savePolygon = () => {
	if (path.value.length < 3) {
		showError('El polígono debe tener al menos 3 vértices.')
		return
	}
	if (!isClosed.value) {
		showError('El polígono debe estar cerrado antes de guardar.')
		return
	}

	form.value.polygon = path.value
	if (polygonCenter.value) {
		form.value.lat = String(polygonCenter.value.lat)
		form.value.lon = String(polygonCenter.value.lng)
	} else {
		form.value.lat = ''
		form.value.lon = ''
	}
	form.value.address = props.address
	updateLandPlot().catch((error) => {
		showError('Error al guardar el polígono: ' + error.message)
	})
}

const handleDeletePolygon = async () => {
	if (props.initialPath === undefined || props.initialPath === null) {
		resetDrawing()
		return
	}

	const confirmed = await confirm({
		title: '¿Eliminar polígono?',
		message: 'Esta acción no se puede deshacer. Se eliminará el polígono permanentemente.',
		confirmText: 'Eliminar polígono',
		cancelText: 'Cancelar',
		variant: 'danger',
	})

	if (confirmed) {
		await deletePolygon()

		if (form.value.polygon === undefined || form.value.polygon === null) {
			resetDrawing()
		}
	}
}

// Emitir el polígono cuando cambie
watch(
	path,
	(newPath) => {
		emit('update:polygon', [...newPath])
	},
	{ deep: true }
)

watch(
	polygonRef,
	(newVal) => {
		if (newVal && newVal.polygon) {
			updatePathFromPolygon()
		}
	},
	{ deep: true }
)

const showInfo = ref(false)
</script>

<template>
	<div class="relative">
		<div
			v-if="props.mode !== 'view'"
			class="border border-gray-200 rounded mb-2 p-2 bg-gray-50"
		>
			<p class="text-gray-400 text-xs">Instrucciones:</p>
			<ul class="pl-4 list-disc text-gray-400 text-xs">
				<li v-if="props.mode === 'add'">
					Haz clic en el mapa para comenzar a dibujar el polígono en el mapa.
				</li>
				<li v-if="props.mode === 'add'">
					Continúa haciendo clic para agregar más puntos. Para cerrar el polígono, haz
					clic cerca del punto inicial.
				</li>
				<li v-if="isEditable">
					Puedes arrastrar los vértices para ajustar la forma. Haz clic derecho en un
					vértice para eliminarlo.
				</li>
				<li v-if="isDraggable">
					Una vez que tengas el polígono completado, puedes ajustar la posición en el mapa
					dándole click y arrastrando.
				</li>
			</ul>
		</div>

		<div
			:class="[props.mode !== 'view' ? 'md:grid-cols-[2fr_1fr]' : '', 'relative grid  gap-2']"
		>
			<GoogleMap
				v-if="isLoaded && !mapsLoadError"
				style="width: 100%; height: 500px"
				:center="centerCoordinates"
				:zoom="20"
				:clickable-icons="false"
				:street-view-control="false"
				:map-type-control="false"
				:styles="mapStyle"
				:map-type-id="'satellite'"
				@click="handleClick"
				class="rounded-md shadow-xl border border-gray-200"
			>
				<Polyline
					v-if="!isClosed && path.length > 1 && props.mode === 'add'"
					:options="{
						path: polylinePath,
						strokeColor: '#FF8C00',
						strokeOpacity: 0.9,
						strokeWeight: 3,
					}"
				/>

				<Polygon
					v-if="isClosed"
					ref="polygonRef"
					:options="{
						paths: path,
						strokeColor: '#32CD32',
						strokeOpacity: 0.8,
						strokeWeight: 2,
						fillColor: '#32CD32',
						fillOpacity: 0.35,
						editable: isEditable,
						draggable: isDraggable,
					}"
					@mouseup="onPathChanged"
					@mousedown="onPathChanged"
					@dragend="onPathChanged"
					@set_at="onPathChanged"
					@insert_at="onPathChanged"
					@click="showInfo = !showInfo"
				/>

				<InfoWindow
					v-if="showInfo && mode === 'view'"
					:options="{
						position: centerCoordinates,
					}"
					@closeclick="showInfo = false"
				>
					<div id="content" class="p-2 max-w-xs grid gap-4">
						<h1 class="text-black text-xl font-bold">{{ landInfo?.name }}</h1>
						<div class="grid gap-2 text-black">
							<p>
								{{ landInfo?.address || 'No hay dirección disponible' }}
							</p>
							<p>Área: {{ formatArea(polygonArea) }}</p>
							<p>Coordenadas: {{ formatCoordinates(polygonCenter) }}</p>
						</div>
					</div>
				</InfoWindow>
			</GoogleMap>

			<div
				v-if="props.mode !== 'view'"
				class="rounded-md shadow-xl border border-gray-200 p-4 h-fit grid gap-2"
			>
				<div class="grid md:grid-cols-2 gap-4">
					<p class="col-span-2 text-sm text-gray-600">Información del polígono</p>

					<div class="flex gap-2 col-span-2 text-gray-400 items-center text-xs">
						<FontAwesomeIcon :icon="faLocation"></FontAwesomeIcon>
						<p>Coordenadas: {{ formatCoordinates(polygonCenter) }}</p>
					</div>
					<div class="flex gap-2 col-span-2 text-gray-400 items-center text-xs">
						<FontAwesomeIcon :icon="faEarthAmerica"></FontAwesomeIcon>
						<p>Área: {{ formatArea(polygonArea) }}</p>
					</div>
					<div class="flex gap-2 col-span-2 text-gray-400 items-center text-xs">
						<FontAwesomeIcon :icon="faCodeBranch"></FontAwesomeIcon>
						<p>Vertices: {{ path.length }}</p>
					</div>
					<div class="flex gap-2 col-span-2 text-gray-400 items-center text-xs">
						<FontAwesomeIcon :icon="faPencil"></FontAwesomeIcon>
						<p>Estado: {{ polygonStatus }}</p>
					</div>

					<BaseButton
						:disabled="path.length < 1"
						@click="handleDeletePolygon"
						variant="ghostAlert"
						size="sm"
						>Eliminar</BaseButton
					>
					<BaseButton variant="outline" size="sm" @click="savePolygon"
						>Guardar</BaseButton
					>
				</div>
			</div>
		</div>
	</div>
</template>
