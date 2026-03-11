import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { router } from './router'
import Vue3Lottie from 'vue3-lottie'
import { createPinia } from 'pinia'
import { useAuthStore } from './stores/auth'
import * as Sentry from '@sentry/vue'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(Vue3Lottie)

// Inicializar Sentry (sin tokens, solo DSN)
if (import.meta.env.VITE_SENTRY_DSN && import.meta.env.MODE !== 'development') {
  Sentry.init({
    app,
    dsn: import.meta.env.VITE_SENTRY_DSN,
    // Opcional: trazas de navegación (puedes quitar esta integración si no quieres performance)
    integrations: [Sentry.browserTracingIntegration({ router })],
    tracesSampleRate: 0.1, // 0 para desactivar performance
    environment: import.meta.env.MODE,
  })
}

// Inicializar el store de autenticación después de montar la aplicación
app.mount('#app')

// Inicializar autenticación desde localStorage
const authStore = useAuthStore()
authStore.initializeAuth()
