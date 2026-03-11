import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { UserService } from '@/services'

const routes: RouteRecordRaw[] = [
	{
		path: '/',
		name: 'home',
		component: () => import('@/pages/Home/Index.vue'),
	},
	{
		path: '/terminos-y-condiciones',
		name: 'tyc',
		component: () => import('@/pages/Terms.vue'),
	},
	{
		path: '/contacto',
		name: 'contact',
		component: () => import('@/pages/Contact.vue'),
	},
	{
		path: '/iniciar-sesion',
		name: 'login',
		component: () => import('@/pages/Auth/Login.vue'),
		meta: { requiresGuest: true }
	},
	{
		path: '/registro',
		name: 'register',
		component: () => import('@/pages/Auth/Register.vue'),
		meta: { requiresGuest: true }
	},
	{
		path: '/cuenta-verificada',
		name: 'account-verified',
		component: () => import('@/pages/Auth/AccountVerified.vue'),
	},
	{
		path: '/olvide-contrasena',
		name: 'forgot-password',
		component: () => import('@/pages/Auth/ForgotPassword.vue'),
		meta: { requiresGuest: true }
	},
	{
		path: '/recuperar-contrasena',
		name: 'reset-password',
		component: () => import('@/pages/Auth/ResetPassword.vue'),
		meta: { requiresGuest: true, validateParams: ['token', 'email'] }
	},
	{
		path: '/perfil',
		name: 'profile',
		component: () => import('@/pages/Profile/Index.vue'),
		meta: { requiresAuth: true },
	},
	{
		path: '/perfil/editar',
		name: 'edit-profile',
		component: () => import('@/pages/Profile/Edit.vue'),
		meta: { requiresAuth: true },
	},
	// {
	// 	path: '/share/:id',
	// 	name: 'share-land-location',
	// 	component: () => import('@/pages/Land/ShareLocation.vue'),
	// 	props: true
	// },
	{
		path: '/share/terreno/:id',
		name: 'share-land',
		component: () => import('@/pages/Land/Share.vue'),
		props: true
	},
	{
		path: '/terreno/:id',
		name: 'land',
		component: () => import('@/pages/Land/Index.vue'),
		meta: { requiresAuth: true },
		props: true, // Para pasar el id como prop
	},
	{
		path: '/terreno/editar/:id',
		name: 'edit-land',
		component: () => import('@/pages/Land/Edit.vue'),
		meta: { requiresAuth: true },
		props: true, // Para pasar el id como prop
	},
	{
		path: '/terreno/crear',
		name: 'create-land',
		component: () => import('@/pages/Land/Create.vue'),
		meta: { requiresAuth: true },
	},
	{
		path: '/terreno/crear/:id',
		name: 'create-land-with-id',
		component: () => import('@/pages/Land/Create.vue'),
		meta: { requiresAuth: true },
		props: true,
	},
	{
		path: '/terreno/crear/:id/:step',
		name: 'create-land-step',
		component: () => import('@/pages/Land/Create.vue'),
		meta: { requiresAuth: true },
		props: true,
	},
	{
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: () => import('@/pages/Error/NotFound.vue'),
    },
]

export const router = createRouter({
	history: createWebHistory(),
	routes,
	scrollBehavior(to, _from, _savedPosition) {
		if (to.hash) {
			return {
				el: to.hash,
				behavior: 'smooth',
				top: 68, // Ajuste para el header fijo
			}
		}
		return { top: 0 }
	},
})

// Aquí va el guard
router.beforeEach(async (to, _from, next) => {
	const auth = useAuthStore()
    
    // 1. Verificar autenticación si es necesario
    if (!auth.user && auth.token) {
        try {
            const user = await UserService.getProfile()
            auth.updateUser(user) // Cargar usuario si hay token
        } catch (error) {
            auth.logout()
        }
    }
    
    // 2. Rutas que requieren estar autenticado
    if (to.meta.requiresAuth && !auth.isAuthenticated) {
        next({ name: 'login', query: { redirect: to.fullPath } })
        return
    }
    
    // 3. Rutas que requieren NO estar autenticado (guest only)
    if (to.meta.requiresGuest && auth.isAuthenticated) {
        next({ name: 'profile' })
        return
    }
    
    // 4. Validar parámetros requeridos
    if (to.meta.validateParams && Array.isArray(to.meta.validateParams)) {
        const missingParams = to.meta.validateParams.filter(param => !to.query[param])
        
        if (missingParams.length > 0) {
            console.warn(`Missing required params: ${missingParams.join(', ')}`)
            next({ name: 'home' })
            return
        }
        
        // Validaciones específicas para reset-password
        if (to.name === 'reset-password') {
            const { email } = to.query
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            
            if (!emailRegex.test(email as string)) {
                next({ name: 'home' })
                return
            }
        }
    }
    
    next()
})
