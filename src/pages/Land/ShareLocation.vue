<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useMeta } from '@/composables/useMeta'
import { useRouter } from 'vue-router'

interface Terreno {
    id: number
    name: string
    description: string
    location: string
    coordinates: string // lat,lng
    size: string
    value: string
    image?: string
}

const props = defineProps<{
    id: string | number
}>()

const router = useRouter()
const terreno = ref<Terreno | null>(null)
const isLoading = ref(true)

// Función para obtener datos del API
const fetchLandPlot = async (id: string | number) => {
    try {
        isLoading.value = true
        
        // Reemplaza con endpoint real
        // const response = await fetch(`/api/terrenos/${id}`)
        
        // if (!response.ok) {
        //     throw new Error('Terreno no encontrado')
        // }
        
        terreno.value = {
			id: 1,
			name: 'Terreno de Ejemplo',
			description: 'Descripción del terreno de ejemplo',
			location: 'Ubicación del terreno',
			coordinates: '19.432608,-99.133209',
			size: '1000 m2',
			value: '$100,000',
			image: '/images/landora-default-terreno.jpg'
		}

		await new Promise(resolve => setTimeout(resolve, 1000)) // Simular delay de API
        
        // Configurar meta tags con datos reales
        if (terreno.value) {
            useMeta({
                title: `${terreno.value.name} - Landora`,
                description: `${terreno.value.description} | ${terreno.value.location} | ${terreno.value.size}`,
                
                // Open Graph tags para Facebook
                ogTitle: `${terreno.value.name} - Landora`,
                ogDescription: `${terreno.value.description} | ${terreno.value.location} | ${terreno.value.size}`,
                ogImage: terreno.value.image || '/images/landora-default-terreno.jpg',
                ogUrl: `${window.location.origin}/share/terreno/${id}`,
                ogType: 'website',
                ogSiteName: 'Landora',
                
                // Twitter Cards
                twitterCard: 'summary_large_image',
                twitterTitle: `${terreno.value.name} - Landora`,
                twitterDescription: `${terreno.value.description} | ${terreno.value.location}`,
                twitterImage: terreno.value.image || '/images/landora-default-terreno.jpg',
            })
        }
        
    } catch (error) {
        terreno.value = null
    } finally {
        isLoading.value = false
    }
}

// Función para redirigir a Google Maps
const redirectToGoogleMaps = () => {
    if (!terreno.value?.coordinates) return
    
    const [lat, lng] = terreno.value.coordinates.split(',').map(coord => parseFloat(coord.trim()))
    
    // Crear URL de Google Maps con las coordenadas
    const googleMapsUrl = `https://maps.google.com/?q=${lat},${lng}&z=15&t=h`
    
    // O con el nombre del lugar
    // const googleMapsUrl = `https://maps.google.com/maps?q=${encodeURIComponent(terreno.value.name + ' ' + terreno.value.location)}`
    
    // Redirigir después de un pequeño delay para que los bots puedan leer los meta tags
    setTimeout(() => {
        window.location.href = googleMapsUrl
    }, 1000)
}

onMounted(async () => {
    await fetchLandPlot(props.id)

    if (terreno.value) {
        redirectToGoogleMaps()
    } else {
        // Si no existe el terreno, redirigir al home
        setTimeout(() => {
            router.push({ name: 'home' })
        }, 3000)
    }
})
</script>

<template>
    <!-- Página mínima para mostrar mientras rediriges -->
    <div class="min-h-screen flex items-center justify-center bg-gray-50">
        <div class="text-center space-y-4">
            <div v-if="isLoading" class="animate-pulse">
                <div class="w-16 h-16 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg class="w-8 h-8 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                </div>
                <h1 class="text-xl font-bold text-gray-700">Cargando terreno...</h1>
                <p class="text-gray-500">Obteniendo información</p>
            </div>
            
            <div v-else-if="terreno" class="space-y-4">
                <div class="w-16 h-16 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                </div>
                <h1 class="text-2xl font-bold text-gray-800">{{ terreno.name }}</h1>
                <p class="text-gray-600">{{ terreno.location }}</p>
                <p class="text-sm text-gray-500">Redirigiendo a Google Maps...</p>
            </div>
            
            <div v-else class="space-y-4">
                <div class="w-16 h-16 bg-red-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 15.5c-.77.833.192 2.5 1.732 2.5z"></path>
                    </svg>
                </div>
                <h1 class="text-xl font-bold text-gray-800">Terreno no encontrado</h1>
                <p class="text-gray-500">Redirigiendo al inicio...</p>
            </div>
        </div>
    </div>
</template>