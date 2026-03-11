<script setup lang="ts">
import { useFloating, autoUpdate, offset, flip, shift } from '@floating-ui/vue'
import { ref, computed } from 'vue'

interface Props {
    trigger?: 'click' | 'hover'
    delay?: number
}

const props = withDefaults(defineProps<Props>(), {
    trigger: 'hover',
    delay: 200
})

const reference = ref()
const floating = ref()
const isVisible = ref(false)

const { floatingStyles, isPositioned } = useFloating(reference, floating, {
    whileElementsMounted: autoUpdate,
    middleware: [offset(10), flip(), shift()],
})

// Mostrar el popover solo cuando isVisible Y isPositioned son true
const shouldShow = computed(() => isVisible.value && isPositioned.value)

let hoverTimeout: NodeJS.Timeout | null = null

const showPopover = () => {
    if (hoverTimeout) {
        clearTimeout(hoverTimeout)
    }
    isVisible.value = true
}

const hidePopover = () => {
    hoverTimeout = setTimeout(() => {
        isVisible.value = false
    }, props.delay)
}

const cancelHide = () => {
    if (hoverTimeout) {
        clearTimeout(hoverTimeout)
        hoverTimeout = null
    }
}

const togglePopover = () => {
    isVisible.value = !isVisible.value
}
</script>

<template>
    <!-- Reference element -->
    <div 
        ref="reference"
        @mouseenter="trigger === 'hover' ? showPopover() : undefined"
        @mouseleave="trigger === 'hover' ? hidePopover() : undefined"
        @click="trigger === 'click' ? togglePopover() : undefined"
    >
        <slot name="reference" />
    </div>
    
    <!-- Floating popover -->
    <div
        ref="floating"
        :style="floatingStyles"
        v-show="shouldShow"
        class="card-static px-4 py-2 z-20 max-w-60"
        @mouseenter="trigger === 'hover' ? cancelHide() : undefined"
        @mouseleave="trigger === 'hover' ? hidePopover() : undefined"
    >
        <slot name="content" />
    </div>
</template>