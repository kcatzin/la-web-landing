<script setup lang="ts">
import BaseText from '@/components/common/BaseText.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import NewItem from './NewItem.vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/navigation'
import { FreeMode, Navigation, Pagination, Thumbs } from 'swiper/modules'
import { ref } from 'vue'
import ThumbNewItem from './ThumbNewItem.vue'
import YouTubeModal from '@/components/common/YoutubeModal.vue'
import capacidadElectrica from '@/assets/images/news/Expansion_electrica_en_Yucatan2x.webp'
import boomInmobiliario from '@/assets/images/news/El_boom_inmobiliario_que_acelera2x.webp'
import crecimientoYucatan from '@/assets/images/news/Por_que_el_crecimiento_de_Yucatan_beneficia2x.webp'
import preciosVivienda from '@/assets/images/news/Precios_de_vivienda_en_el_sureste2x.webp'
import insfraestructura from '@/assets/images/news/Infraestructura_y_retos_urbanos_de_Merida.webp'


interface VideoData {
  id: string;
  link: string;
  title: string;
}

const news = [
	{
		id: 1,
		image: capacidadElectrica,
		title: 'Expansión eléctrica en Yucatán: más energía para tu futura vivienda',
		type: 'Artículo',
		link: 'https://www.milenio.com/estados/yucatan-avanza-hacia-autosuficiencia-energetica-con-nuevas-plantas-cfe',
		description: '',
	},
	{
		id: 2,
		image: boomInmobiliario,
		title: 'El boom inmobiliario que acelera el crecimiento de Mérida',
		type: 'Artículo',
		link: 'https://mvsnoticias.com/yucatan/2025/6/30/boom-inmobiliario-impulsa-crecimiento-acelerado-en-merida-699538.html',
		description: '',
	},
	{
		id: 3,
		image: crecimientoYucatan,
		title: 'Por qué el crecimiento de Yucatán beneficia a quienes invierten en tierra',
		type: 'Video',
		link: 'https://www.youtube.com/watch?v=4DF_eP4mrt8',
		description: '',
	},
	{
		id: 4,
		image: preciosVivienda,
		title: 'Precios de vivienda en el sureste suben 51%: lo que se espera para 2026',
		type: 'Artículo',
		link: 'https://www.lajornadamaya.mx/nacional/247093/el-boom-inmobiliario-del-sureste-precios-suben-hasta-51-por-ciento-y-se-anticipan-cifras-record-para-2026-merida-cancun-playa-del-carmen-progreso-uman',
		description: '',
	},
	{
		id: 5,
		image: insfraestructura,
		title: 'Infraestructura y retos urbanos de Mérida: lo que debes saber antes de invertir',
		type: 'Video',
		link: 'https://www.youtube.com/watch?v=0v6ckM86tGA',
		description: '',
	},
]

const modules = [FreeMode, Navigation, Thumbs, Pagination]

const thumbsSwiper = ref(null)
const currentVideoData = ref<VideoData | undefined>(undefined);
const isVideoModalOpen = ref(false);

const setThumbsSwiper = (swiper: any) => {
	thumbsSwiper.value = swiper
}

const openVideoModal = (videoData: VideoData) => {
    currentVideoData.value = videoData
    isVideoModalOpen.value = true
}

const closeVideoModal = () => {
    isVideoModalOpen.value = false
    currentVideoData.value = undefined
}
</script>
<template>
	<section id="noticias" class="mx-auto max-w-5xl px-6 lg:px-8 md:px-0 py-12">
		<BaseTitle level="h2" variant="primary" size="2xl" weight="bold" align="center">
			Noticias relevantes
		</BaseTitle>
		<BaseText tag="p" variant="primary" size="xs" align="center">
			No te pierdas lo que está sucediendo en el mercado inmobiliario. 
		</BaseText>
		<BaseText tag="p" variant="primary" size="xs" align="center">
			Contenidos relevantes para decidir mejor en el momento correcto.
		</BaseText>

		<section class="mt-6 grid grid-cols-1 md:grid-cols-[400px_1fr] gap-2 card-static p-4 items-center" >
			<swiper
				@swiper="setThumbsSwiper"
				:direction="'vertical'"
				:loop="true"
				:pagination="{ clickable: true }"
				:spaceBetween="10"
				:slidesPerView="3"
				:freeMode="true"
				:watchSlidesProgress="true"
				:modules="modules"
				class="mySwiper !hidden md:!block !w-full h-80"
			>
				<swiper-slide v-for="newItem in news" :key="newItem.id" class="!w-full">
					<ThumbNewItem  :article="newItem"/>
				</swiper-slide>
			</swiper>
			<swiper
				:style="{
					'--swiper-navigation-color': '#fff',
					'--swiper-pagination-color': '#fff',
				}"
				:loop="true"
				:spaceBetween="10"
				:navigation="false"
				:pagination="{ clickable: true }"
				:thumbs="{ swiper: thumbsSwiper }"
				:modules="modules"
				class="mySwiper2 w-full h-full" >
				<swiper-slide v-for="newItem in news" :key="newItem.id" v-slot="{ isActive }" class="pt-4 pb-8">
					<NewItem :article="newItem" :isActive="isActive"  @open-video-modal="openVideoModal"/>
				</swiper-slide>
			</swiper>
				
			</section>
	</section>

	<!-- Modal de YouTube -->
    <YouTubeModal
        :is-open="isVideoModalOpen"
        :video-data="currentVideoData"
        @close="closeVideoModal"
    />
</template>

<style>
.mySwiper2 > .swiper-pagination {
	display: block !important;
}

.swiper-pagination-bullet-active {
	background: var(--color-landora-primary) !important;
}

@media screen and (min-width: 768px) {
	.mySwiper2 > .swiper-pagination {
		display: none !important;
	}
}
</style>
