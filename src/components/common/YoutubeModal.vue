co-landora-website/src/components/common/YouTubeModal.vue
<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'

const props = defineProps<{
    isOpen: boolean
    videoData?: {
        id: string
        link: string
        title: string
    }
}>()

const emit = defineEmits<{
    close: []
}>()

const modalRef = ref<HTMLElement>()
const videoIframe = ref<HTMLIFrameElement>()

const closeModal = () => {
    emit('close')
}

const handleKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
        closeModal()
    }
}

const handleBackdropClick = (e: Event) => {
    if (e.target === modalRef.value) {
        closeModal()
    }
}

// Limpiar iframe cuando se cierre el modal
watch(() => props.isOpen, (isOpen) => {
    if (!isOpen && videoIframe.value) {
        // Recargar el iframe para detener el video
        const src = videoIframe.value.src
        videoIframe.value.src = ''
        setTimeout(() => {
            if (videoIframe.value) {
                videoIframe.value.src = src
            }
        }, 50)
    }
})

onMounted(() => {
    document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
    document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
    <Teleport to="body">
        <Transition
            enter-active-class="transition-opacity duration-300 ease-out"
            enter-from-class="opacity-0"
            enter-to-class="opacity-100"
            leave-active-class="transition-opacity duration-200 ease-in"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
        >
            <div
                v-if="isOpen"
                ref="modalRef"
                class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                @click="handleBackdropClick"
                role="dialog"
                aria-modal="true"
                :aria-label="`Video: ${videoData?.title}`"
            >
                <div class="relative w-full max-w-4xl mx-auto">
                    <!-- Header del modal -->
                    <div class="flex items-center justify-between mb-4">
                        <h2 class="text-white text-xl font-semibold truncate pr-4">
                            {{ videoData?.title }}
                        </h2>
                        
                        <button
                            @click="closeModal"
                            class="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 text-white"
                            aria-label="Cerrar modal"
                        >
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                            </svg>
                        </button>
                    </div>

                    <!-- Contenedor del video -->
                    <div class="relative w-full pb-[56.25%] bg-gray-900 rounded-lg overflow-hidden shadow-2xl">
                        <iframe
                            v-if="videoData?.id"
                            ref="videoIframe"
                            :src="`https://www.youtube.com/embed/${videoData.id}?autoplay=1&rel=0&modestbranding=1`"
                            :title="videoData.title"
                            class="absolute inset-0 w-full h-full"
                            frameborder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowfullscreen
                        ></iframe>
                        
                        <!-- Loading state -->
                        <div 
                            v-else
                            class="absolute inset-0 flex items-center justify-center"
                        >
                            <div class="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    </div>

                    <!-- Información adicional -->
                    <div class="mt-4 flex items-center justify-between text-sm text-white/70">
                        <span>Presiona ESC para cerrar</span>
                        <a 
                            v-if="videoData?.link"
                            :href="videoData.link"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="flex items-center gap-1 hover:text-white transition-colors duration-200"
                        >
                            Ver en YouTube
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>