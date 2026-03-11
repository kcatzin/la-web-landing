import { router } from '@/router'
import { defineStore } from 'pinia'
import type { User } from '@/types/user.types'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: localStorage.getItem('authToken') || null,
        user: null as User | null,
    }),
    getters: {
        isAuthenticated: (state) => !!state.token,
    },
    actions: {
        login(token: string, user?: User) {
            this.token = token
            this.user = user || null
            localStorage.setItem('authToken', token)
            localStorage.setItem('loginDate', this.getCurrentDate())
            if (user) {
                localStorage.setItem('user', JSON.stringify(user))
            }
            router.push({ name: 'profile' })
        },
        logout() {
            this.token = null
            this.user = null
            localStorage.removeItem('authToken')
            localStorage.removeItem('user')
            localStorage.removeItem('loginDate')
            router.push({ name: 'login' })
        },
        // Obtener fecha actual en formato YYYY-MM-DD
        getCurrentDate(): string {
            return new Date().toISOString().split('T')[0]
        },
        // Verificar si la sesión ha expirado por cambio de día
        checkSessionExpiry(): boolean {
            const loginDate = localStorage.getItem('loginDate')
            const currentDate = this.getCurrentDate()
            
            if (!loginDate || loginDate !== currentDate) {
                return true // Sesión expirada
            }
            return false // Sesión válida
        },
        // Inicializar datos del localStorage al cargar la app
        initializeAuth() {
            const token = localStorage.getItem('authToken')
            const userData = localStorage.getItem('user')

            // Verificar si la sesión ha expirado por cambio de día
            if (token && this.checkSessionExpiry()) {
                this.logout()
                return
            }

            if (token) {
                this.token = token
            }
            if (userData) {
                try {
                    this.user = JSON.parse(userData)
                } catch (error) {
                    localStorage.removeItem('user')
                }
            }
        },
        // Actualizar información del usuario
        updateUser(user: User) {
            this.user = user
            localStorage.setItem('user', JSON.stringify(user))
        },
    },
})