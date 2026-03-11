<template>
	<footer
		:class="[
			'w-full px-6 lg:px-8 py-12',
			props.theme === 'dark' ? 'bg-landora-primary' : 'bg-landora-white',
		]"
	>
		<div
			class="mx-auto max-w-5xl grid md:grid-cols-3 gap-4 md:gap-2 items-center justify-center"
		>
			<Logo :theme="props.theme" class="mx-auto md:mx-0 !w-3/4 max-w-64" />

			<div class="grid text-center md:text-left">
				<BaseLink
					:to="{ name: 'home', hash: '#destacados' }"
					:external="false"
					:size="'sm'"
					:variant="'white'"
					class="w-fit"
				>
					Explorar terrenos
				</BaseLink>
				<BaseLink
					:to="{ name: 'home', hash: '#dash-informativo' }"
					:external="false"
					:size="'sm'"
					:variant="'white'"
					class="w-fit"
				>
					Dash informativo
				</BaseLink>
				<BaseLink
					:to="{ name: 'home', hash: '#noticias' }"
					:external="false"
					:size="'sm'"
					:variant="'white'"
					class="w-fit"
				>
					Noticias
				</BaseLink>
				<BaseLink
					to="https://learning.landora.mx/login"
					:external="true"
					size="sm"
					:variant="'white'"
					class="w-fit"
					>Learning</BaseLink
				>
				<BaseLink
					:to="{ name: 'contact' }"
					:external="false"
					:size="'sm'"
					:variant="'white'"
					class="w-fit"
				>
					Contacto
				</BaseLink>
			</div>

			<!-- Mailing -->
			<div>
				<p class="text-sm text-center text-white mb-4">¿Deseas recibir noticias?</p>
				<NewsletterForm action-text="Suscribirme" size="sm" />
			</div>
		</div>
	</footer>
</template>
<script setup lang="ts">
import Logo from '@/components/ui/Logo.vue'
import BaseLink from '@/components/common/BaseLink.vue'
import NewsletterForm from '@/components/forms/NewsletterForm.vue'

interface Props {
	theme?: 'light' | 'dark'
}

const props = withDefaults(defineProps<Props>(), {
	theme: 'dark',
})
</script>
