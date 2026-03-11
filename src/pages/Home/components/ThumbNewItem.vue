<script setup lang="ts">
import BaseText from '@/components/common/BaseText.vue'
import placeHolderImage from '@/assets/images/highlight-dummy.png'

const props = defineProps<{
    article?: {
        id: number
        image?: string
        title: string
        description: string
        type?: string
    }
    isActive?: boolean
    isLoading?: boolean
}>()

const emit = defineEmits<{
    click: [articleId: number]
    hover: [articleId: number | null]
}>()

const handleClick = () => {
    if (props.article?.id && !props.isLoading) {
        emit('click', props.article.id)
    }
}

const handleMouseEnter = () => {
    if (props.article?.id) {
        emit('hover', props.article.id)
    }
}

const handleMouseLeave = () => {
    emit('hover', null)
}
</script>

<template>
    <div 
        class="w-full h-full items-center relative mx-auto grid grid-cols-2 overflow-hidden cursor-pointer group transition-all duration-300 ease-out transform hover:scale-[1.02] active:scale-[0.98]"
        :class="{
            'ring-2 ring-landora-primary ring-offset-2 bg-white shadow-lg': isActive,
            'hover:shadow-md hover:bg-gray-50': !isActive,
            'opacity-50 pointer-events-none': isLoading
        }"
        @click="handleClick"
        @mouseenter="handleMouseEnter"
        @mouseleave="handleMouseLeave"
        role="button"
        :tabindex="isLoading ? -1 : 0"
        :aria-pressed="isActive"
        :aria-label="`Seleccionar artículo: ${article?.title}`"
        @keydown.enter="handleClick"
        @keydown.space.prevent="handleClick"
    >
        <!-- Imagen con efectos mejorados -->
        <div class="h-full flex items-center justify-center bg-gray-100 aspect-video overflow-hidden rounded-md relative">
            <!-- Imagen principal -->
            <img
                :src="article?.image || placeHolderImage"
                :alt="article?.title || 'Imagen destacada'"
                class="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-110"
                :class="{
                    'scale-105': isActive
                }"
                loading="lazy"
            />
            
            <!-- Overlay sutil para mejor contraste -->
            <div 
                class="absolute inset-0 transition-opacity duration-300"
                :class="isActive ? 'bg-landora-primary/10' : 'bg-black/0 group-hover:bg-black/5'"
            ></div>
            
            <!-- Indicador de activo -->
            <div 
                v-if="isActive" 
                class="absolute top-2 right-2 w-3 h-3 bg-landora-primary rounded-full shadow-md animate-pulse"
            ></div>
            
            <!-- Loading spinner -->
            <div 
                v-if="isLoading"
                class="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm"
            >
                <div class="w-5 h-5 border-2 border-landora-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
        </div>

        <!-- Contenido del texto -->
        <div class="h-fit space-y-1 pr-2">
            <!-- Tipo de artículo -->
            <BaseText 
                tag="p" 
                variant="primary" 
                size="xs" 
                weight="bold" 
                align="left"
                class="transition-colors duration-200"
                :class="{
                    'text-landora-primary': isActive,
                    'group-hover:text-landora-primary/80': !isActive
                }"
            >
                {{ article?.type || 'Artículo' }}
            </BaseText>
            
            <!-- Título -->
            <BaseText 
                level="p" 
                variant="black" 
                size="sm" 
                weight="normal" 
                align="left"
                class="transition-colors duration-200 line-clamp-2"
                :class="{
                    'text-gray-900 font-medium': isActive,
                    'group-hover:text-gray-700': !isActive
                }"
            >
                {{ article?.title }}
            </BaseText>
            
            <!-- Indicador visual adicional -->
            <div 
                class="h-0.5 bg-gradient-to-r from-landora-primary to-transparent transition-all duration-300 origin-left"
                :class="isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-75'"
            ></div>
        </div>

        <!-- Efecto de ripple al hacer clic -->
        <div 
            class="absolute inset-0 bg-landora-primary/10 rounded-md opacity-0 scale-95 transition-all duration-150 pointer-events-none"
            :class="{ 'opacity-100 scale-100': isLoading }"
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

/* Mejorar el focus para accesibilidad */
[role="button"]:focus-visible {
    outline: 2px solid #006847;
    outline-offset: 2px;
}
</style>