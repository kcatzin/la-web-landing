<script setup lang="ts">
import BaseTitle from '@/components/common/BaseTitle.vue'
import UserLandsItem from './userLandsItem.vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/navigation'
import { Navigation } from 'swiper/modules'
import BaseButton from '@/components/common/BaseButton.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faTriangleExclamation, faUpload } from '@fortawesome/free-solid-svg-icons'
import { router } from '@/router'
import { useListLandPlot } from '@/composables/useListLandPlot'
import BaseText from '@/components/common/BaseText.vue'

const modules = [Navigation]

const { landPlots, loading, getMyLandPlots } = useListLandPlot()

// Función para manejar el refresh de la lista
const handleRefreshLandPlots = () => {
	getMyLandPlots()
}
</script>

<template>
	<div class="w-full grid">
		<div class="flex flex-col sm:flex-row items-center justify-between gap-3">
			<BaseTitle level="h2" variant="black" size="xl" weight="bold" class="mt-6" align="left">
				Terrenos cargados
			</BaseTitle>
			<BaseButton
				variant="primary"
				size="sm"
				class="w-fit"
				@click="router.push({ name: 'create-land' })"
			>
				Cargar terreno
				<FontAwesomeIcon :icon="faUpload" class="ml-2" />
			</BaseButton>
		</div>

		<div v-if="loading" class="grid py-12">
			<div class="bg-white rounded-lg shadow-md overflow-hidden animate-pulse w-full">
				<div class="h-48 bg-white"></div>
				<div class="p-4">
					<div class="h-4 bg-white rounded mb-2"></div>
					<div class="h-3 bg-white rounded w-3/4 mb-2"></div>
					<div class="h-3 bg-white rounded w-1/2 mb-4"></div>
					<div class="flex gap-2">
						<div class="h-8 bg-white rounded flex-1"></div>
						<div class="h-8 bg-white rounded flex-1"></div>
					</div>
				</div>
			</div>
		</div>

		<div v-else>
			<div v-if="landPlots.length === 0" class="grid py-12 w-full">
				<div class="bg-white rounded-lg shadow-md overflow-hidden w-full">
					<div class="px-4 py-6 text-center">
						<FontAwesomeIcon
							size="2x"
							:icon="faTriangleExclamation"
							class="text-gray-400"
						/>
						<BaseText
							variant="muted"
							size="sm"
							weight="normal"
							class="mb-4"
							align="center"
						>
							No tienes terrenos cargados
						</BaseText>
					</div>
				</div>
			</div>

			<div v-else class="grid">
				<Swiper
					:slidesPerView="'auto'"
					:centeredSlides="true"
					:spaceBetween="30"
					:navigation="true"
					:modules="modules"
					class="w-full"
				>
					<SwiperSlide v-for="landPlot in landPlots.filter(landPlot => landPlot.can.delete)" :key="landPlot.id" class="mb-16">
						<UserLandsItem
							:landPlot="landPlot"
							@refresh-land-plots="handleRefreshLandPlots"
						/>
					</SwiperSlide>
				</Swiper>
			</div>
		</div>
	</div>
</template>
<style>
.swiper-slide {
	/* Center slide text vertically */
	display: flex;
	justify-content: center;
	align-items: center;
	width: 50%;
}

@media (max-width: 640px) {
	.swiper-slide {
		width: 95%;
	}
}

.swiper-button-disabled {
	opacity: 0.7 !important;
	cursor: not-allowed !important;
}

.swiper-button-prev {
	left: 40% !important;
	top: 99% !important;
	background: rgba(189, 189, 189, 0.918) !important;
	padding: 12px !important;
	border-radius: 100% !important;
	width: 15px !important;
	height: 15px !important;
}

.swiper-button-next {
	right: 40% !important;
	top: 99% !important;
	background: rgba(189, 189, 189, 0.918) !important;
	padding: 12px !important;
	border-radius: 100% !important;
	width: 15px !important;
	height: 15px !important;
}

.swiper-button-prev::after,
.swiper-button-next::after {
	color: #fff !important;
	font-size: 14px !important;
}
</style>
