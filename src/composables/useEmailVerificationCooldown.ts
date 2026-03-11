import { ref, computed, onMounted, onUnmounted } from 'vue'

const COOLDOWN_KEY = 'email_verification_cooldown'
const COOLDOWN_DURATION = 3 * 60 * 1000 // 3 minutos en milliseconds

export function useEmailVerificationCooldown() {
    const remainingTime = ref(0)
    const isOnCooldown = computed(() => remainingTime.value > 0)
    
    let intervalId: NodeJS.Timeout | null = null

    const startCooldown = () => {
        const endTime = Date.now() + COOLDOWN_DURATION
        localStorage.setItem(COOLDOWN_KEY, endTime.toString())
        updateRemainingTime()
        startTimer()
    }

    const updateRemainingTime = () => {
        const endTimeStr = localStorage.getItem(COOLDOWN_KEY)
        if (!endTimeStr) {
            remainingTime.value = 0
            return
        }

        const endTime = parseInt(endTimeStr)
        const now = Date.now()
        const remaining = Math.max(0, endTime - now)
        
        remainingTime.value = Math.ceil(remaining / 1000) // convertir a segundos
        
        if (remaining <= 0) {
            clearCooldown()
        }
    }

    const clearCooldown = () => {
        localStorage.removeItem(COOLDOWN_KEY)
        remainingTime.value = 0
        if (intervalId) {
            clearInterval(intervalId)
            intervalId = null
        }
    }

    const startTimer = () => {
        if (intervalId) clearInterval(intervalId)
        
        intervalId = setInterval(() => {
            updateRemainingTime()
        }, 1000)
    }

    const formatTime = computed(() => {
        const minutes = Math.floor(remainingTime.value / 60)
        const seconds = remainingTime.value % 60
        return `${minutes}:${seconds.toString().padStart(2, '0')}`
    })

    // Inicializar al montar
    onMounted(() => {
        updateRemainingTime()
        if (isOnCooldown.value) {
            startTimer()
        }
    })

    // Limpiar al desmontar
    onUnmounted(() => {
        if (intervalId) {
            clearInterval(intervalId)
        }
    })

    return {
        isOnCooldown,
        remainingTime,
        formatTime,
        startCooldown,
        clearCooldown
    }
}