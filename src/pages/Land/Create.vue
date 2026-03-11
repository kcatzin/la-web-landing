<script setup lang="ts">
import { ref, computed, watch, onMounted, provide } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppLayout from '@/components/layout/AppLayout.vue'

// Importa los componentes de cada paso
import Step1Name from './Create/Step1Name.vue'
import Step2Location from './Create/Step2Location.vue'
import Step3Documents from './Create/Step3Documents.vue'
import Step4Info from './Create/Step4Info.vue'
import Step5Photos from './Create/Step5Photos.vue'
import Step6Review from './Create/Step6Review.vue'

import { useMeta } from '@/composables/useMeta'

onMounted(() => {
	useMeta({
		title: 'Landora :: Registrar terreno',
		description:
			'Tu espacio digital para gestionar tus terrenos. Carga tus fichas técnicas, consulta su valor estimado y organiza tu patrimonio territorial con inteligencia.',
		//keywords: 'landora, gestión, empresarial, plataforma, innovación',
		//ogImage: '/images/landora-og-home.jpg'
	})
})

const maxAllowedStep = ref(1)


// Props de la ruta
const props = defineProps<{
	id?: string
	step?: string
}>()

const route = useRoute()
const router = useRouter()

// Estado para el paso actual
const currentStep = ref(1)
const landId = ref<string | null>(null)
const landData = ref<any>({})

// Inicializar desde la URL
onMounted(() => {
	// Recuperar progreso local si existe (opcional)
	const savedStep = localStorage.getItem('maxStep')
	if (savedStep) maxAllowedStep.value = parseInt(savedStep)

	// Asignar ID si viene en la URL
	if (props.id) {
		landId.value = props.id
	}

	// Determinar paso desde la URL
	const stepNumber = props.step ? parseInt(props.step) : 1

	// Evitar que el usuario entre a un paso superior al permitido
	if (stepNumber > maxAllowedStep.value) {
		currentStep.value = maxAllowedStep.value
		updateURL()
		return
	}

	currentStep.value = stepNumber

	// Si tenemos ID pero no paso → ir al 2
	if (props.id && !props.step) {
		currentStep.value = 2
		updateURL()
	}
})


// Función para actualizar la URL
function updateURL() {
	const routeName = landId.value ? 'create-land-step' : 'create-land'
	const params: any = {}

	if (landId.value) {
		params.id = landId.value.toString()
		params.step = currentStep.value.toString()
	}

	router.push({ name: routeName, params })
}

// Función para avanzar al siguiente paso
function nextStep(data?: any) {
	if (data) {
		Object.assign(landData.value, data)

		// Si es el paso 1 y obtenemos un landId, lo guardamos
		if (currentStep.value === 1 && data.landId) {
			landId.value = data.landId.toString()
		}
	}

	// Avanzar
	currentStep.value++

	// Actualizar máximo paso permitido
	if (currentStep.value > maxAllowedStep.value) {
		maxAllowedStep.value = currentStep.value
		// Opcional: persistir progreso
		localStorage.setItem('maxStep', maxAllowedStep.value.toString())
	}

	updateURL()
}


// Función para retroceder
function prevStep() {
	if (currentStep.value > 1) {
		currentStep.value--
		updateURL()
	}
}

// Watch para cambios en la ruta (botón atrás del navegador)
watch(
	() => route.params,
	(newParams) => {
		if (newParams.id && newParams.id !== landId.value) {
			landId.value = newParams.id as string
		}

		if (newParams.step) {
			const stepNumber = parseInt(newParams.step as string)

			// Bloquear si el paso es mayor al permitido
			if (stepNumber > maxAllowedStep.value) {
				router.replace({
					name: 'create-land-step', // ajusta al nombre real de tu ruta
					params: { id: landId.value, step: maxAllowedStep.value.toString() },
				})
				return
			}

			if (stepNumber >= 1 && stepNumber <= 6 && stepNumber !== currentStep.value) {
				currentStep.value = stepNumber
			}
		}
	}
)



// Validar que si tenemos un paso > 1, debemos tener un landId
watch([currentStep, landId], ([step, id]) => {
	if (step > 1 && !id) {
		// Si estamos en un paso > 1 pero no tenemos ID, volver al paso 1
		currentStep.value = 1
		router.push({ name: 'create-land' })
	}
})

const stepComponent = computed(() => {
	switch (currentStep.value) {
		case 1:
			return Step1Name
		case 2:
			return Step2Location
		case 3:
			return Step3Documents
		case 4:
			return Step4Info
		case 5:
			return Step5Photos
		case 6:
			return Step6Review
		default:
			return Step1Name
	}
})

// Key para forzar re-render
const componentKey = ref(0)

// Función para reiniciar la vista
const resetView = () => {
	componentKey.value++
	currentStep.value = 1
	landId.value = null
	landData.value = {}
	maxAllowedStep.value = 1
	localStorage.removeItem('maxStep')
	updateURL()
}


// Exponer la función globalmente o usar provide
provide('resetView', resetView)
</script>

<template>
	<AppLayout>
		<section class="max-w-5xl mx-auto py-20 px-4 md:px-0">
			<div
				class="px-4 md:px-8 py-12 bg-white border border-gray-100 rounded-lg shadow-lg inner-shadow"
			>
				<!-- Indicador de paso -->
				<div class="mb-8 flex justify-center">
					<div class="flex items-center space-x-2">
						<span class="text-sm text-gray-500">Paso {{ currentStep }} de 6</span>
					</div>
				</div>

				<component
					:is="stepComponent"
					:land-id="landId"
					:land-data="landData"
					@next="nextStep"
					@prev="prevStep"
				/>
			</div>
		</section>
	</AppLayout>
</template>
