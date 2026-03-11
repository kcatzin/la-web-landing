<script setup lang="ts">
import EditLandPlotDocumentsForm from '@/components/forms/EditLandPlotDocumentsForm.vue'
import EditLandPlotForm from '@/components/forms/EditLandPlotForm.vue'
import AppLayout from '@/components/layout/AppLayout.vue'
import { onMounted, ref } from 'vue'
import { useMeta } from '@/composables/useMeta'
import { useLandPlotDetail } from '@/composables/useLandPlotDetail'
import BaseText from '@/components/common/BaseText.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import { router } from '@/router'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowLeft, faGear, faTriangleExclamation } from '@fortawesome/free-solid-svg-icons'
import BaseTitle from '@/components/common/BaseTitle.vue'
import BaseLink from '@/components/common/BaseLink.vue'
import ShareSettingsSlide from './Components/ShareSettingsSlide.vue'

const props = defineProps<{
	id: string | number
}>()

onMounted(() => {
	useMeta({
		title: 'Landora :: Mi terreno',
		description:
			'Tu espacio digital para gestionar tus terrenos. Carga tus fichas técnicas, consulta su valor estimado y organiza tu patrimonio territorial con inteligencia.',
		//keywords: 'landora, gestión, empresarial, plataforma, innovación',
		//ogImage: '/images/landora-og-home.jpg'
	})
})

const { landPlot, loading, error, loadLandPlot } = useLandPlotDetail(Number(props.id))
const modalIsOpen = ref(false)

onMounted(async () => {
	await loadLandPlot()
	if (landPlot.value && !landPlot.value.can.update) {
		router.push({ name: 'home' })
	}
})
</script>
<template>
	<AppLayout>
		<div v-if="loading" class="max-w-5xl mx-auto py-20 px-4 grid gap-6 card mt-20">
			<div
				class="animate-spin rounded-full h-12 w-12 border-b-2 border-landora-primary mx-auto"
			></div>
			<BaseText tag="p" variant="primary" size="md" class="mt-4" align="center">
				Cargando datos del terreno...
			</BaseText>
		</div>

		<!-- Error state -->
		<div
			v-else-if="error && !landPlot"
			class="max-w-5xl mx-auto py-20 grid gap-6 card mt-20 px-6 justify-center text-center"
		>
			<FontAwesomeIcon :icon="faTriangleExclamation" size="3x" class="text-red-500 m-auto" />
			<BaseText tag="p" variant="error" size="lg" align="center">
				{{ error }}
			</BaseText>
			<BaseButton
				variant="outline"
				size="sm"
				@click="router.push({ name: 'home' })"
				class="mt-4 w-fit m-auto"
			>
				Regresar al inicio
			</BaseButton>
		</div>
		<section v-else-if="landPlot" class="max-w-5xl mx-auto py-20 px-4 md:px-0 grid gap-6">
			<!-- Header -->
			<div class="grid md:flex gap-4 md:justify-between">
				<div class="flex gap-3 text-center items-center">
					<BaseLink :to="{ name: 'profile' }" :size="'sm'" class="self-center">
						<FontAwesomeIcon
							:icon="faArrowLeft"
							class="text-landora-primary"
							size="xl"
						/>
					</BaseLink>
					<BaseTitle level="h1" variant="primary" size="2xl" weight="bold">
						Editar Terreno
					</BaseTitle>
				</div>

				<div class="flex justify-end">
					<BaseButton
						variant="outline"
						size="sm"
						@click="modalIsOpen = !modalIsOpen"
						class="self-center"
					>
						<FontAwesomeIcon :icon="faGear" class="mr-2" />
						Configuración
					</BaseButton>
				</div>
			</div>

			<EditLandPlotForm :landPlot="landPlot" @reload="loadLandPlot" />
			<EditLandPlotDocumentsForm :landPlot="landPlot" @reload="loadLandPlot" />
		</section>
	</AppLayout>

	<ShareSettingsSlide v-model:open="modalIsOpen" :landId="props.id" />
</template>
