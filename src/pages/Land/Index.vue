<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { useMeta } from '@/composables/useMeta'
import AppLayout from '@/components/layout/AppLayout.vue'
import { Swiper, SwiperSlide } from 'swiper/vue'

// Import Swiper styles
import 'swiper/css'

import 'swiper/css/free-mode'
import 'swiper/css/navigation'
import 'swiper/css/thumbs'

import SurfaceImage from '@/assets/images/icons/superficie.png'
import TopographyImage from '@/assets/images/icons/topografia.png'
import FieldUseImage from '@/assets/images/icons/uso_suelo.png'

// import required modules
import { FreeMode, Navigation, Thumbs } from 'swiper/modules'
import { useLandPlotDetail } from '@/composables/useLandPlotDetail'
import BaseTitle from '@/components/common/BaseTitle.vue'
import BaseText from '@/components/common/BaseText.vue'
import { useGoogleMapLandDetail } from '@/composables/useGoogleMapLandDetail'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faFileAlt, faTriangleExclamation } from '@fortawesome/free-solid-svg-icons'
import { useLandPlotDocuments } from '@/composables/useLandPlotDocuments'
import BaseButton from '@/components/common/BaseButton.vue'
import { router } from '@/router'
import BasePopover from '@/components/common/BasePopover.vue'
import SocialSharePopover from '@/components/common/SocialSharePopover.vue'
import GoogleMaps from '@/components/common/GoogleMaps.vue'

const props = defineProps<{
	id: string | number
}>()

const modules = [FreeMode, Navigation, Thumbs]
const { calculateLandPercentage } = useGoogleMapLandDetail()

const { landPlot, loading, error, loadLandPlot } = useLandPlotDetail(Number(props.id))

const { documentTypes, getDocumentTypes } = useLandPlotDocuments()

const thumbsSwiper = ref(null)

const setThumbsSwiper = (swiper: any) => {
	thumbsSwiper.value = swiper
}

onMounted(async () => {
	useMeta({
		title: 'Landora :: Mi terreno',
		description:
			'Tu espacio digital para gestionar tus terrenos. Carga tus fichas técnicas, consulta su valor estimado y organiza tu patrimonio territorial con inteligencia.',
		//keywords: 'landora, gestión, empresarial, plataforma, innovación',
		//ogImage: '/images/landora-og-home.jpg'
	})
	await loadLandPlot()
	if (!loading.value && error.value) {
		router.push({ name: 'not-found' })
	}
	await getDocumentTypes()
})

const shareUrl = computed(() => {
	if (!landPlot.value) return ''
	return `${window.location.origin}/share/terreno/${landPlot.value.id}`
})

const shareTitle = computed(() => {
	if (!landPlot.value) return ''
	return `${landPlot.value.name} - Landora`
})

const shareDescription = computed(() => {
	if (!landPlot.value) return ''
	return `Conoce este terreno en ${landPlot.value.address}. ${landPlot.value.total_area} m² - ${landPlot.value.topography}`
})

const shareImage = computed(() => {
	if (!landPlot.value?.photos || landPlot.value.photos.length === 0) return ''
	return landPlot.value.photos[0]
})
</script>
<template>
	<AppLayout>
		<div
			v-if="!loading && landPlot && !error"
			class="max-w-2xl mx-auto py-20 px-4 md:px-0 grid gap-2"
		>
			<section>
				<div class="flex items-center gap-4">
					<BaseTitle size="2xl" weight="bold" variant="primary" level="h1">
						{{ landPlot.name }}
					</BaseTitle>
					<BasePopover v-if="landPlot.status !== 'completed'">
						<template #reference>
							<img
								src="https://imagesbucket-colorines.s3.eu-central-1.amazonaws.com/img/Vector.png"
								alt="Advertencia"
								class="w-5 h-5 cursor-help"
							/>
						</template>
						<template #content>
							<BaseText size="xs" variant="primary">
								Es importante que termines de cargar los datos de tu terreno. Esto
								te permitirá tener mayor control y aprovechar Landora.
							</BaseText>
						</template>
					</BasePopover>
				</div>

				<BaseText tag="p" variant="muted" size="sm">
					{{ landPlot.address || 'No hay dirección disponible' }}
				</BaseText>
			</section>

			<section class="flex justify-between items-center">
				<BaseButton
					v-if="landPlot.can.update"
					variant="ghost"
					size="xs"
					@click="router.push({ name: 'edit-land', params: { id: landPlot.id } })"
				>
					Editar
				</BaseButton>			

				<BaseText
					v-if="landPlot.status !== 'completed'"
					tag="p"
					size="xs"
					class="relative inline-block bg-yellow-100 text-gray-900 px-4 py-2 rounded-md border border-yellow-100 italic text-left"
					>
					Completa la información de tu terreno para poder compartirlo.
					<span
						class="absolute top-1/2 -right-3 w-0 h-0 border-t-[8px] border-b-[8px] border-l-[8px] border-t-transparent border-b-transparent border-l-yellow-300 -translate-y-1/2"
					></span>
				</BaseText>
					
				<div
					:class="{
					'opacity-50 pointer-events-none': landPlot.status !== 'completed',
					'justify-self-end': true
					}"
				>
					<SocialSharePopover
					:title="shareTitle"
					:description="shareDescription"
					:url="shareUrl"
					:image="shareImage"
					/>
				</div>				
			</section>

			<section
				v-if="landPlot.photos && landPlot.photos.length > 0"
				class="mt-6 grid grid-cols-[1fr_100px] md:grid-cols-[1fr_150px] gap-2"
			>
				<swiper
					:style="{
						'--swiper-navigation-color': '#fff',
						'--swiper-pagination-color': '#fff',
					}"
					:loop="true"
					:spaceBetween="10"
					:navigation="true"
					:thumbs="{ swiper: thumbsSwiper }"
					:modules="modules"
					class="mySwiper2 w-full h-full"
				>
					<swiper-slide v-for="(photo, idx) in landPlot.photos" :key="idx" class="!w-full"
						><img :src="photo" class="rounded-lg w-full h-full object-cover" />
					</swiper-slide>
				</swiper>
				<swiper
					@swiper="setThumbsSwiper"
					:direction="'vertical'"
					:spaceBetween="10"
					:slidesPerView="4"
					:freeMode="true"
					:watchSlidesProgress="true"
					:modules="modules"
					class="mySwiper !w-full h-80"
				>
					<swiper-slide v-for="(photo, idx) in landPlot.photos" :key="idx" class="!w-full"
						><img :src="photo" class="rounded-lg w-full h-full object-cover" />
					</swiper-slide>
				</swiper>
			</section>

			<BaseTitle
				v-if="landPlot.total_area"
				size="lg"
				weight="bold"
				variant="primary"
				level="h2"
				align="center"
				class="pt-6"
			>
				Tu terreno representa el
				{{ calculateLandPercentage(Number(landPlot.total_area)).percentage.toFixed(12) }}%
				de la superficie terrestre
			</BaseTitle>

			<section class="grid gap-8 mt-6" v-if="landPlot.address && landPlot.coordinates">
				<GoogleMaps
					:landInfo="landPlot"
					:landId="landPlot.id"
					:initialPath="landPlot.polygon"
					:address="landPlot.address"
					:center="{
						lat: parseFloat(landPlot.coordinates.lat),
						lng: parseFloat(landPlot.coordinates.lon),
					}"
					mode="view"
				/>
			</section>
			<section v-else class="px-6 py-12 card text-center">
				<BaseText tag="p" variant="black" size="sm" align="center">
					No hay información disponible para mostrar en el mapa.
				</BaseText>
			</section>

			<section class="grid md:grid-cols-[2fr_1fr] gap-4 mt-6">
				<div class="grid gap-4 h-fit">
					<BaseTitle size="lg" weight="bold" variant="primary" level="h2" align="left">
						Información del Terreno
					</BaseTitle>
					<BaseText tag="p" variant="black" size="sm" align="justify">
						{{ landPlot.description || 'No hay descripción disponible' }}
					</BaseText>

					<BaseTitle size="lg" weight="bold" variant="primary" level="h2" align="left">
						Características
					</BaseTitle>

					<div class="flex gap-4">
						<div class="grid items-center">
							<img :src="TopographyImage" alt="Topografía" class="w-[100px] m-auto" />
							<BaseText
								tag="span"
								variant="primary"
								weight="bold"
								size="xs"
								class="text-center"
								align="center"
							>
								Topografía
							</BaseText>
							<BaseText
								tag="span"
								variant="black"
								size="xs"
								class="text-center"
								align="center"
							>
								{{ landPlot.topography || 'No hay información disponible' }}
							</BaseText>
						</div>
						<div class="grid items-center">
							<img
								:src="FieldUseImage"
								alt="Uso del Suelo"
								class="w-[100px] m-auto"
							/>
							<BaseText
								tag="span"
								variant="primary"
								weight="bold"
								size="xs"
								class="text-center"
								align="center"
							>
								Uso de suelo
							</BaseText>
							<BaseText
								tag="span"
								variant="black"
								size="xs"
								class="text-center"
								align="center"
							>
								{{ landPlot.land_use || 'No hay información disponible' }}
							</BaseText>
						</div>
						<div class="grid items-center">
							<img :src="SurfaceImage" alt="Superficie" class="w-[100px] m-auto" />
							<BaseText
								tag="span"
								variant="primary"
								weight="bold"
								size="xs"
								class="text-center"
								align="center"
							>
								Superficie
							</BaseText>
							<BaseText
								tag="span"
								variant="black"
								size="xs"
								class="text-center"
								align="center"
							>
								{{ `${landPlot.total_area} m²` || 'No hay información disponible' }}
							</BaseText>
						</div>
					</div>
				</div>
				<div class="grid gap-4 h-fit">
					<BaseTitle size="lg" weight="bold" variant="primary" level="h2" align="left">
						Documentos adjuntos
					</BaseTitle>
					<ul
						class="list-none pl-2 text-black grid gap-2"
						v-if="landPlot.documents && landPlot.documents.length > 0"
					>
						<li
							v-for="(document, idx) in landPlot.documents"
							:key="idx"
							class="flex gap-2"
						>
							<a
								class="flex gap-2 items-center"
								:href="document.document"
								download
								target="_blank"
							>
								<FontAwesomeIcon :icon="faFileAlt" />
								<span class="text-xs">{{
									documentTypes.filter((doc) => doc.value === document.type)[0]
										?.name
								}}</span>
							</a>
						</li>
					</ul>
					<div v-else>
						<BaseText tag="p" variant="black" size="sm">
							No hay documentos adjuntos disponibles.
						</BaseText>
					</div>
				</div>
			</section>
		</div>
	</AppLayout>
</template>
