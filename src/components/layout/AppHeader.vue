<template>
	<header
		:class="[
			'w-full px-6 lg:px-8 py-4 fixed top-0 z-50',
			props.theme === 'dark' ? 'bg-landora-primary' : 'bg-landora-white shadow-md',
		]"
	>
		<div
			class="mx-auto max-w-5xl grid grid-cols-[auto_1fr] md:grid-cols-[auto_1fr_auto] gap-4 md:gap-2 items-center justify-between"
		>
			<div class="flex items-center gap-4">
				<!-- Botón hamburguesa solo en mobile -->
				<button
					class="cursor-pointer flex md:hidden items-center relative w-8 h-8"
					@click="mobileMenuOpen = !mobileMenuOpen"
					aria-label="Abrir menú"
				>
					<span
						:class="[
							'block absolute h-0.5 w-6 bg-landora-primary transition-all duration-300',
							mobileMenuOpen ? 'rotate-45 top-3.5' : 'top-2',
						]"
					></span>
					<span
						:class="[
							'block absolute h-0.5 w-6 bg-landora-primary transition-all duration-300',
							mobileMenuOpen ? 'opacity-0 left-4' : 'top-4',
						]"
					></span>
					<span
						:class="[
							'block absolute h-0.5 w-6 bg-landora-primary transition-all duration-300',
							mobileMenuOpen ? '-rotate-45 top-3.5' : 'top-6',
						]"
					></span>
				</button>

				<Logo :theme="props.theme" />
			</div>

			<!-- Menú principal en desktop -->
			<div class="hidden md:flex items-center gap-4 justify-center">
				<BaseLink :to="{ name: 'home', hash: '#destacados' }" :external="false" :size="'sm'"
					>Explorar terrenos</BaseLink
				>
				<BaseLink
					:to="{ name: 'home', hash: '#dash-informativo' }"
					:external="false"
					:size="'sm'"
					>Dash informativo</BaseLink
				>
				<BaseLink :to="{ name: 'home', hash: '#noticias' }" :external="false" :size="'sm'"
					>Noticias</BaseLink
				>
				<BaseLink to="https://learning.landora.mx/login" :external="true" :size="'sm'"
					>Learning</BaseLink
				>
			</div>

			<div class="flex items-center justify-end gap-4">
				<BaseLink v-if="!auth.isAuthenticated" :to="{ name: 'login' }" :size="'sm'">
					<FontAwesomeIcon :icon="faCircleUser" />
					Iniciar sesión
				</BaseLink>
				<BaseLink v-else :to="{ name: 'profile' }" :size="'sm'">
					<FontAwesomeIcon :icon="faCircleUser" />
					Mi perfil
				</BaseLink>
			</div>
		</div>

		<!-- Menú mobile -->
		<div
			:class="[
				mobileMenuOpen ? 'left-0' : '-left-full',
				'md:hidden fixed top-[68px] h-[calc(100vh-68px)] w-full bg-white shadow-lg z-50 text-black transition-all duration-500',
			]"
		>
			<div class="flex flex-col gap-4 p-4">
				<BaseLink
					:to="{ name: 'home' }"
					:external="false"
					:size="'sm'"
					@click="mobileMenuOpen = false"
					>Explorar terrenos</BaseLink
				>
				<BaseLink
					:to="{ name: 'home' }"
					:external="false"
					:size="'sm'"
					@click="mobileMenuOpen = false"
					>Dash informativo</BaseLink
				>
				<BaseLink
					:to="{ name: 'home' }"
					:external="false"
					:size="'sm'"
					@click="mobileMenuOpen = false"
					>Noticias</BaseLink
				>
			</div>
		</div>
	</header>
</template>
<script setup lang="ts">
import Logo from '@/components/ui/Logo.vue'
import BaseLink from '@/components/common/BaseLink.vue'
import { ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCircleUser } from '@fortawesome/free-solid-svg-icons'
import { useAuthStore } from '@/stores/auth'

interface Props {
	theme?: 'light' | 'dark'
	// Props para simular el estado de sesión (en el futuro vendrá de Pinia)
	isLoggedIn?: boolean
}

const props = withDefaults(defineProps<Props>(), {
	theme: 'light',
	isLoggedIn: false,
})

const auth = useAuthStore()
const mobileMenuOpen = ref(false)
</script>
