<script setup lang="ts">
import { onMounted, ref } from 'vue'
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
import { useLandPlotPublicDetail } from '@/composables/useLandPlotPublicDetail'
import BaseTitle from '@/components/common/BaseTitle.vue'
import BaseText from '@/components/common/BaseText.vue'
import { useGoogleMapLandDetail } from '@/composables/useGoogleMapLandDetail'
import GoogleMaps from '@/components/common/GoogleMaps.vue'
import { faFileAlt } from '@fortawesome/free-solid-svg-icons'
import { useLandPlotDocuments } from '@/composables/useLandPlotDocuments'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const props = defineProps<{
	id: string | number
}>()

const modules = [FreeMode, Navigation, Thumbs]

const { calculateLandPercentage } = useGoogleMapLandDetail()

const { landPlot, loading, error, loadLandPlot } = useLandPlotPublicDetail(Number(props.id))

const { documentTypes, getDocumentTypes } = useLandPlotDocuments()

const thumbsSwiper = ref(null)

const setThumbsSwiper = (swiper: any) => {
	thumbsSwiper.value = swiper
}

onMounted(() => {
	useMeta({
		title: 'Landora :: Mi terreno',
		description:
			'Tu espacio digital para gestionar tus terrenos. Carga tus fichas técnicas, consulta su valor estimado y organiza tu patrimonio territorial con inteligencia.',
		//keywords: 'landora, gestión, empresarial, plataforma, innovación',
		//ogImage: '/images/landora-og-home.jpg'
	})
	loadLandPlot()
	getDocumentTypes()
})
</script>
<template>
	<AppLayout>
		<div
			v-if="!loading && landPlot && !error"
			class="max-w-2xl mx-auto py-20 px-4 md:px-0 grid gap-2"
		>
			<section>
				<BaseTitle
					v-if="landPlot.name"
					size="2xl"
					weight="bold"
					variant="primary"
					level="h1"
				>
					{{ landPlot.name }}
				</BaseTitle>

				<BaseText v-if="landPlot.address" tag="p" variant="muted" size="sm">
					{{ landPlot.address }}
				</BaseText>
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
				El terreno representa el
				{{ calculateLandPercentage(Number(landPlot.total_area)).percentage.toFixed(12) }}%
				de la superficie terrestre
			</BaseTitle>

			<section class="grid gap-8 mt-6" v-if="landPlot.address && landPlot.coordinates">
				<GoogleMaps
					:landInfo="landPlot"
					:landId="props.id"
					:initialPath="landPlot.polygon"
					:address="landPlot.address"
					:center="{
						lat: parseFloat(landPlot.coordinates.lat),
						lng: parseFloat(landPlot.coordinates.lon),
					}"
					mode="view"
				/>
			</section>

			<section v-if="landPlot.description" class="grid gap-4 mt-6">
				<BaseTitle size="lg" weight="bold" variant="primary" level="h2" align="left">
					Información del Terreno
				</BaseTitle>
				<BaseText tag="p" variant="black" size="sm" align="justify">
					{{ landPlot.description }}
				</BaseText>
			</section>

			<section class="grid md:grid-cols-[2fr_1fr] gap-4 mt-6">
				<div
					class="grid gap-4 h-fit"
					v-if="landPlot.topography || landPlot.land_use || landPlot.total_area"
				>
					<BaseTitle size="lg" weight="bold" variant="primary" level="h2" align="left">
						Características
					</BaseTitle>

					<div class="flex gap-4">
						<div v-if="landPlot.topography" class="grid items-center">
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
								{{ landPlot.topography }}
							</BaseText>
						</div>
						<div v-if="landPlot.land_use" class="grid items-center">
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
								{{ landPlot.land_use }}
							</BaseText>
						</div>
						<div v-if="landPlot.total_area" class="grid items-center">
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
								{{ `${landPlot.total_area} m²` }}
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
