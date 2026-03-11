<template>
	<AppLayout>
		<div class="mx-auto max-w-5xl px-6 lg:px-0 grid py-20 gap-6 grid-cols-1 md:grid-cols-2 items-center">
            <section class="h-fit grid gap-4">
                <BaseTitle level="h1" variant="primary" size="2xl" weight="bold" align="left">
                    Contáctanos
                </BaseTitle>
                <BaseText tag="p" variant="black" size="sm">
                    ¿Tienes dudas, comentarios o propuestas? Escríbenos y uno de nuestros especialistas se pondrá en contacto contigo lo antes posible.
                </BaseText>

                <BaseTitle level="h2" variant="primary" size="lg" weight="bold" align="left" class="pt-8 md:pt-12">
                    Síguenos
                </BaseTitle>
                <div class="flex gap-3">
                    <BaseLink class="!p-0" to="https://www.facebook.com/" external>
                        <FontAwesomeIcon size="1x" :icon="faFacebook" />
                    </BaseLink>
                    <BaseLink class="!p-0" to="https://www.x.com/" external>
                        <FontAwesomeIcon size="1x" :icon="faXTwitter" />
                    </BaseLink>
                    <BaseLink class="!p-0" to="https://www.instagram.com/" external>
                        <FontAwesomeIcon size="1x" :icon="faInstagram" />
                    </BaseLink>
                </div>
            </section>
            <section class="h-fit">
                <ContactForm />
            </section>
		</div>
	</AppLayout>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useMeta } from '@/composables/useMeta'
import AppLayout from '@/components/layout/AppLayout.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import BaseText from '@/components/common/BaseText.vue'
import BaseLink from '@/components/common/BaseLink.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faFacebook, faInstagram, faXTwitter } from '@fortawesome/free-brands-svg-icons'
import ContactForm from '@/components/forms/ContactForm.vue'

onMounted(() => {
	useMeta({
		title: 'Landora :: Contacto',
		//keywords: 'landora, gestión, empresarial, plataforma, innovación',
		//ogImage: '/images/landora-og-home.jpg'
	})
})
</script>
