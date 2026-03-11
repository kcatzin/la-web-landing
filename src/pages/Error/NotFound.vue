<template>
	<AppLayout>
		<section class="mx-auto max-w-xl px-6 lg:px-8 py-24 text-landora-primary">
			<div class="card p-8 grid gap-4">
				<BaseTitle size="2xl" variant="primary" level="h1" align="center" class="mb-6">
					Página no encontrada
				</BaseTitle>
				<BaseText
					variant="secondary"
					align="center"
					class="mb-4">
					Lo sentimos, la página que estás buscando no existe.
				</BaseText>
				<BaseButton
					@click="router.push({ name: 'home' })"
					size="sm"
					class="w-fit max-w-xs mx-auto"
				>
					Volver a inicio
				</BaseButton>
			</div>
		</section>
	</AppLayout>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useMeta } from '@/composables/useMeta'
import BaseButton from '@/components/common/BaseButton.vue'
import AppLayout from '@/components/layout/AppLayout.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import BaseText from '@/components/common/BaseText.vue'
import { router } from '@/router'

onMounted(() => {
	useMeta({
		title: 'Landora :: Inicia sesión',
		description:
			'Tu espacio digital para gestionar tus terrenos. Carga tus fichas técnicas, consulta su valor estimado y organiza tu patrimonio territorial con inteligencia.',
		//keywords: 'landora, gestión, empresarial, plataforma, innovación',
		//ogImage: '/images/landora-og-home.jpg'
	})
})
</script>