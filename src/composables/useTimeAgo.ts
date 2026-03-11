import { computed, ref, onMounted, onUnmounted } from 'vue'

export function useTimeAgo(dateString: string) {
    const now = ref(Date.now())
    let intervalId: NodeJS.Timeout | null = null

    const timeAgo = computed(() => {
        if (!dateString) return ''
        
        const date = new Date(dateString)
        const seconds = Math.floor((now.value - date.getTime()) / 1000)

        const intervals = [
            { label: 'año', seconds: 31536000, plural: 'años' },
            { label: 'mes', seconds: 2592000, plural: 'meses' },
            { label: 'semana', seconds: 604800, plural: 'semanas' },
            { label: 'día', seconds: 86400, plural: 'días' },
            { label: 'hora', seconds: 3600, plural: 'horas' },
            { label: 'min', seconds: 60, plural: 'mins' },
        ]

        for (const interval of intervals) {
            const count = Math.floor(seconds / interval.seconds)
            if (count >= 1) {
                const label = count === 1 ? interval.label : interval.plural
                return `hace ${count} ${label}`
            }
        }

        return 'hace unos segundos'
    })

    onMounted(() => {
        // Actualizar cada minuto
        intervalId = setInterval(() => {
            now.value = Date.now()
        }, 60000)
    })

    onUnmounted(() => {
        if (intervalId) {
            clearInterval(intervalId)
        }
    })

    return timeAgo
}