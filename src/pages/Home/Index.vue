<template>
	<AppLayout>
		<HomeHero />

		<div
			v-if="!loadingVideo && videoSrc !== ''"
			class="max-w-5xl mx-auto pt-8 px-6 md:px-0 lg:px-8"
		>
			<div class="max-w-5xl mx-auto">
				<VideoPlayer
					:src="videoSrc"
					:poster="videoPlaceholder"
					title="Landora"
					:lazy="true"
					:controls="true"
					:autoplay="false"
					:rounded="true"
					:shadow="true"
					class="w-full"
				/>
			</div>
		</div>

		<HomeNews />
		<HomeDash />
		<HomeHighlights />

		<div class="mb-12 text-center">
			<BaseButton
				variant="primary"
				size="sm"
				class="w-fit mb-4"
				@click="router.push({ name: 'create-land' })"
			>
				Carga tu primer terreno
				<FontAwesomeIcon :icon="faCircleArrowUp" class="ml-2" />
			</BaseButton>
			<BaseTitle level="h3" variant="primary" size="xl" weight="medium" align="center">
				y empieza a construir tu inventario
			</BaseTitle>
		</div>
	</AppLayout>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useMeta } from '@/composables/useMeta'
import AppLayout from '@/components/layout/AppLayout.vue'
import HomeHighlights from '@/pages/Home/components/HomeHighlights.vue'
import HomeNews from '@/pages/Home/components/HomeNews.vue'
import HomeDash from '@/pages/Home/components/HomeDash.vue'
import HomeHero from '@/pages/Home/components/HomeHero.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import VideoPlayer from '@/components/common/VideoPlayer.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCircleArrowUp } from '@fortawesome/free-solid-svg-icons'
import { router } from '@/router'
import { PublicService } from '@/services/public.service'
import videoPlaceholder from '@/assets/images/video-placeholder.png'

const loadingVideo = ref(true)
const videoSrc = ref('')

onMounted(async () => {
	useMeta({
		title: 'Landora :: Inicio',
		description:
			'Tu espacio digital para gestionar tus terrenos. Carga tus fichas técnicas, consulta su valor estimado y organiza tu patrimonio territorial con inteligencia.',
		//keywords: 'landora, gestión, empresarial, plataforma, innovación',
		//ogImage: '/images/landora-og-home.jpg'
	})

	await PublicService.getVideo()
		.then((response) => {
			if (response) {
				videoSrc.value = response
				loadingVideo.value = false
			}
		})
		.catch(() => {
			loadingVideo.value = false
		})
})
</script>
