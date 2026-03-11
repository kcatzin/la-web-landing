<template>
	<AppLayout>
		<section class="mx-auto max-w-xl px-6 lg:px-8 py-24">
			<ForgotPasswordForm />
		</section>
	</AppLayout>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useMeta } from '@/composables/useMeta'
import ForgotPasswordForm from '@/components/forms/ForgotPasswordForm.vue'
import AppLayout from '@/components/layout/AppLayout.vue'

onMounted(() => {
	useMeta({
		title: 'Landora :: Olvidé mi contraseña',
		description:
			'Tu espacio digital para gestionar tus terrenos. Carga tus fichas técnicas, consulta su valor estimado y organiza tu patrimonio territorial con inteligencia.',
		//keywords: 'landora, gestión, empresarial, plataforma, innovación',
		//ogImage: '/images/landora-og-home.jpg'
	})
})
</script>
