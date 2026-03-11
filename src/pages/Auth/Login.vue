<template>
	<AppLayout>
		<section class="mx-auto max-w-xl px-6 lg:px-8 py-24">
			<LoginForm />
		</section>
	</AppLayout>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useMeta } from '@/composables/useMeta'
import LoginForm from '@/components/forms/LoginForm.vue'
import AppLayout from '@/components/layout/AppLayout.vue'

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
