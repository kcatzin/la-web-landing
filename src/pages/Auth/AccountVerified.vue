<template>
    <AppLayout>
        <section class="mx-auto max-w-xl px-6 lg:px-8 py-24 text-landora-primary">
            <div class="card p-8 ">
                
                <!-- SUCCESS -->
                <div v-if="status === 'success'" class="text-center grid gap-4">
                    <FontAwesomeIcon :icon="faCheckCircle" size="6x" class="m-auto"/>

                    <BaseTitle size="2xl" variant="primary" level="h1" align="center" class="mb-6">
                        ¡Cuenta verificada!
                    </BaseTitle>
                    <BaseText variant="secondary" align="center" class="mb-6">
                        Gracias por verificar tu cuenta. Ahora puedes iniciar sesión y disfrutar de todas las funcionalidades de Landora.
                    </BaseText>
                    <BaseButton
                        @click="router.push({ name: 'login' })"
                        variant="primary"
                        size="sm"
                        class="w-fit max-w-xs mx-auto"
                    >
                        Iniciar sesión
                    </BaseButton>
                </div>

                <!-- INVALID -->
                <div v-else-if="status === 'invalid'" class="text-center grid gap-4">
                    <FontAwesomeIcon :icon="faXmarkCircle" size="6x" class="m-auto text-red-500"/>

                    <BaseTitle size="2xl" variant="error" level="h1" align="center" class="mb-6">
                        Enlace inválido
                    </BaseTitle>
                    <BaseText variant="muted" align="center" class="mb-6">
                        El enlace de verificación es inválido o ha expirado. Por favor, solicita un nuevo enlace de verificación.
                    </BaseText>
                    <div class="flex flex-col sm:flex-row gap-3 justify-center">
                        <BaseButton
                            @click="router.push({ name: 'login' })"
                            variant="outline"
                            size="sm"
                            class="w-fit"
                        >
                            Ir al login
                        </BaseButton>
                    </div>
                </div>

                <!-- ALREADY_VERIFIED -->
                <div v-else-if="status === 'already_verified'" class="text-center grid gap-4">
                    <FontAwesomeIcon :icon="faInfoCircle" size="6x" class="m-auto"/>

                    <BaseTitle size="2xl" variant="primary" level="h1" align="center" class="mb-6">
                        Cuenta ya verificada
                    </BaseTitle>
                    <BaseText variant="secondary" align="center" class="mb-6">
                        Tu cuenta ya se encuentra verificada. Puedes iniciar sesión normalmente.
                    </BaseText>
                    <BaseButton
                        @click="router.push({ name: 'login' })"
                        variant="primary"
                        size="sm"
                        class="w-fit max-w-xs mx-auto"
                    >
                        Iniciar sesión
                    </BaseButton>
                </div>

                <!-- DEFAULT/ERROR STATE -->
                <div v-else class="text-center grid gap-4">
                    <FontAwesomeIcon :icon="faQuestionCircle" size="6x" class="m-auto"/>
                    <BaseTitle size="2xl" variant="muted" level="h1" align="center" class="mb-6">
                        Estado desconocido
                    </BaseTitle>
                    <BaseText variant="muted" align="center" class="mb-6">
                        No pudimos determinar el estado de verificación. Por favor, intenta nuevamente.
                    </BaseText>
                    <BaseButton
                        @click="router.push({ name: 'home' })"
                        variant="outline"
                        size="sm"
                        class="w-fit max-w-xs mx-auto"
                    >
                        Ir al inicio
                    </BaseButton>
                </div>

            </div>
        </section>
    </AppLayout>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useMeta } from '@/composables/useMeta'
import BaseButton from '@/components/common/BaseButton.vue'
import AppLayout from '@/components/layout/AppLayout.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import BaseText from '@/components/common/BaseText.vue'
import { router } from '@/router'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCheckCircle, faInfoCircle, faQuestionCircle, faXmarkCircle } from '@fortawesome/free-solid-svg-icons'

const route = useRoute()

// Obtener el status de la query string
const status = computed(() => {
    const queryStatus = route.query.status as string
    return ['success', 'invalid', 'already_verified'].includes(queryStatus) 
        ? queryStatus 
        : null
})

// Meta tags dinámicos basados en el status
onMounted(() => {

    useMeta({
		title: 'Landora :: Verificación de cuenta',
		description: 'Tu espacio digital para gestionar tus terrenos. Carga tus fichas técnicas, consulta su valor estimado y organiza tu patrimonio territorial con inteligencia.',
		//keywords: 'landora, gestión, empresarial, plataforma, innovación',
		//ogImage: '/images/landora-og-home.jpg'
	})
})
</script>