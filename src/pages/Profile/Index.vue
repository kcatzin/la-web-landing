<script setup lang="ts">
import { onMounted } from 'vue'
import { useMeta } from '@/composables/useMeta'
import AppLayout from '@/components/layout/AppLayout.vue'
import UserData from './components/userData.vue'
import UserActivity from './components/userActivity.vue'
import UserLands from './components/userLands.vue'
import UserLevels from './components/userLevels.vue'
import { useProfile } from '@/composables/useProfile'
import Profile from '@/components/skeleton/Profile.vue'

const { loading, loadProfile } = useProfile(false)

onMounted(() => {
	loadProfile()
	useMeta({
		title: 'Landora :: Mi perfil',
		description:
			'Tu espacio digital para gestionar tus terrenos. Carga tus fichas técnicas, consulta su valor estimado y organiza tu patrimonio territorial con inteligencia.',
	})
})
</script>

<template>
	<AppLayout>
		<!-- Skeleton Loader -->
		<Profile v-if="loading" />

		<!-- Actual Content -->
		<div v-else class="mx-auto max-w-5xl px-6 lg:px-0 grid md:grid-cols-[3fr_2fr] py-12 gap-6">
			<section class="grid gap-6">
				<UserData />
				<hr class="border-gray-300" />
				<UserActivity />
				<hr class="border-gray-300" />
				<UserLands />
			</section>
			<section class="h-fit">
				<UserLevels />
			</section>
		</div>
	</AppLayout>
</template>
