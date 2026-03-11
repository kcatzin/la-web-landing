<script setup lang="ts">
import { ref } from 'vue'
import BaseText from '@/components/common/BaseText.vue'
import placeHolderImage from '@/assets/images/highlight-dummy.png'
import BaseTitle from '@/components/common/BaseTitle.vue';

const props = defineProps<{
    isActive?: boolean
    article?: {
        id: number
        image?: string
        title: string
        description: string
        type?: string
        link: string
    }
}>()

interface VideoData {
  id: string;
  link: string;
  title: string;
}

const emit = defineEmits<{
    openVideoModal: [videoData: VideoData]
}>()

const isHovering = ref(false)

// Función para extraer el ID de YouTube de una URL
const extractYouTubeId = (url: string): string => {
    const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/
    const match = url.match(regExp)
    return match && match[7].length === 11 ? match[7] : url
}

// Función para detectar si es un video de YouTube
const isYouTubeVideo = (url: string): boolean => {
    return url.includes('youtube.com') || url.includes('youtu.be')
}

// Función para determinar si el contenido actual es un video
const isVideo = () => {
    if (!props.article?.link) return false
    return props.article.type?.toLowerCase() === 'video' || isYouTubeVideo(props.article.link)
}

const handleClick = () => {
    if (!props.article?.link) return

    const { link, title } = props.article

    if (isVideo()) {
        // Es un video - abrir modal
        const videoId = extractYouTubeId(link)
        
        if (videoId) {
            emit('openVideoModal', {
                id: videoId,
                link: link,
                title: title || 'Video'
            })
        } else {
            console.warn('No se pudo obtener el ID del video de YouTube')
        }
    } else {
        // Es un artículo - abrir en nueva pestaña
        window.open(link, '_blank', 'noopener,noreferrer')
    }
}

const handleMouseEnter = () => {
    isHovering.value = true
}

const handleMouseLeave = () => {
    isHovering.value = false
}
</script>

<template>
    <div 
        class="w-full card overflow-hidden relative mx-auto group cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
        @click="handleClick"
        @mouseenter="handleMouseEnter"
        @mouseleave="handleMouseLeave"
        role="button"
        :tabindex="0"
        :aria-label="`${isVideo() ? 'Ver video' : 'Leer artículo'}: ${article?.title}`"
        @keydown.enter="handleClick"
        @keydown.space.prevent="handleClick"
    >
        <div class="flex items-center justify-center bg-gray-100 h-64 md:h-80 relative">
            <img
                :src="article?.image || placeHolderImage"
                :alt="article?.title || 'Imagen destacada'"
                class="w-full h-full object-cover object-center transition-all duration-500 group-hover:scale-105"
            />
            
            <!-- Gradiente base mejorado -->
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
            
            <!-- Gradiente adicional para items activos -->
            <div 
                class="absolute inset-0 bg-gradient-to-t from-landora-primary/60 via-landora-primary/30 to-transparent transition-opacity duration-300"
                :class="isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-70'"
            ></div>
            
            <!-- Gradiente extra para más profundidad en hover -->
            <div class="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            <!-- Indicador de tipo de contenido -->
            <div class="absolute top-4 left-4 flex items-center gap-2">
                <!-- Badge del tipo -->
                <div 
                    class="px-3 py-0 rounded-full backdrop-blur-sm border transition-all duration-300"
                    :class="isVideo() 
                        ? 'bg-red-500/80 border-red-400 text-white' 
                        : 'bg-blue-500/80 border-blue-400 text-white'"
                >
					<BaseText tag="span" variant="white" size="xs" class="font-medium">
						{{ isVideo() ? 'Video' : (article?.type || 'Artículo') }}
					</BaseText>
                </div>
            </div>
        </div>
        
        <div class="p-4 grid gap-2 absolute bottom-0 left-0 right-0 z-10 transform transition-transform duration-300 group-hover:-translate-y-1">
            <!-- Título -->
            <BaseTitle 
                tag="h3" 
                variant="white" 
                size="lg" 
                weight="bold"
                align="left"
                class="drop-shadow-lg group-hover:drop-shadow-xl transition-all duration-300 line-clamp-2"
            >
                {{ article?.title || 'Título del contenido' }}
            </BaseTitle>

            <!-- Descripción -->
            <BaseText 
                tag="p" 
                variant="white" 
                size="sm" 
                align="left"
                class="drop-shadow-lg group-hover:drop-shadow-xl transition-all duration-300 opacity-90 line-clamp-3"
                :class="isActive ? 'text-landora-accent' : ''"
            >
                {{ article?.description }}
            </BaseText>

            <!-- Call to action -->
            <div class="flex items-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                <span class="text-white text-sm font-medium">
                    {{ isVideo() ? 'Ver video' : 'Leer más' }}
                </span>
                <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
            </div>
        </div>

        <!-- Overlay de hover para mejor feedback -->
        <div 
            class="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        ></div>
    </div>
</template>

<style scoped>
.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.line-clamp-3 {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

/* Mejorar el focus para accesibilidad */
[role="button"]:focus-visible {
    outline: 2px solid #006847;
    outline-offset: 2px;
    border-radius: 8px;
}
</style>