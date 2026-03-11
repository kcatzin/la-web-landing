<script setup lang="ts">
import { onMounted } from 'vue'
import { useMeta } from '@/composables/useMeta'
import EditProfileForm from '@/components/forms/EditProfileForm.vue'
import AppLayout from '@/components/layout/AppLayout.vue'
import BaseLink from '@/components/common/BaseLink.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'

onMounted(() => {
	useMeta({
		title: 'Landora :: Editar perfil',
		description:
			'Tu espacio digital para gestionar tus terrenos. Carga tus fichas técnicas, consulta su valor estimado y organiza tu patrimonio territorial con inteligencia.',
		//keywords: 'landora, gestión, empresarial, plataforma, innovación',
		//ogImage: '/images/landora-og-home.jpg'
	})
})
</script>
<template>
	<AppLayout>
		<section class="mx-auto max-w-xl px-6 lg:px-8 py-24">
			<BaseLink :to="{ name: 'profile' }" :size="'sm'" class="self-center">
				<FontAwesomeIcon :icon="faArrowLeft" class="text-landora-primary" size="xl" />
				Regresar
			</BaseLink>
			<EditProfileForm />
		</section>
	</AppLayout>
</template>
