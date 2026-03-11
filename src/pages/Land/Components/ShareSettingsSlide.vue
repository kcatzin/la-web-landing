<script setup lang="ts">
import BaseText from '@/components/common/BaseText.vue'
import { faShieldAlt, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { Switch } from '@headlessui/vue'
import { computed, onMounted } from 'vue'
import { Dialog, DialogPanel, DialogTitle, TransitionChild, TransitionRoot } from '@headlessui/vue'
import { usePermissions } from '@/composables/usePermissions'
import { usePermissionsTranslation } from '@/composables/usePermissionsTranslation'

const props = defineProps<{
	open: boolean
	landId: string | number
}>()

// Define emits
const emit = defineEmits<{
	'update:open': [value: boolean]
}>()

// Use a simple computed to track the prop
const isOpen = computed(() => props.open)

// Close modal function
const closeModal = () => {
	emit('update:open', false)
}

const { getSectionLabel, getFieldLabel, getFieldDescription, isSensible, isRequired } =
	usePermissionsTranslation()

const {
	loading: permissionsLoading,
	permissions,
	checkPermissions,
	changePermission,
} = usePermissions(props.landId)

onMounted(() => {
	checkPermissions()
})

const permissionsBySection = computed(() => {
	const grouped: Record<string, any[]> = {}

	if (permissions.value) {
		permissions.value.forEach((permission) => {
			if (!grouped[permission.section]) {
				grouped[permission.section] = []
			}
			// Asegurarse de que public sea booleano
			const modifiedPermission = {
				...permission,
				public: Boolean(permission.public),
			}
			if (permission.field === 'coordinates' || permission.field === 'polygon') {
				return
			}
			grouped[permission.section].push(modifiedPermission)
		})
	}

	return grouped
})
</script>
<template>
	<TransitionRoot as="template" :show="isOpen">
		<Dialog as="div" class="relative z-50" @close="closeModal()">
			<div class="fixed inset-0 bg-gray-500 opacity-50" />
			<div class="fixed inset-0 overflow-hidden">
				<div class="absolute inset-0 overflow-hidden">
					<div class="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
						<TransitionChild
							as="template"
							enter="transform transition ease-in-out duration-500 sm:duration-700"
							enter-from="translate-x-full"
							enter-to="translate-x-0"
							leave="transform transition ease-in-out duration-500 sm:duration-700"
							leave-from="translate-x-0"
							leave-to="translate-x-full"
						>
							<DialogPanel class="pointer-events-auto w-screen max-w-md">
								<div
									class="flex h-full flex-col overflow-y-scroll bg-white shadow-xl"
								>
									<div class="bg-landora-primary px-4 py-6 sm:px-6">
										<div class="flex items-start justify-between">
											<div class="flex flex-1 items-center gap-3">
												<FontAwesomeIcon
													:icon="faShieldAlt"
													class="h-6 w-6 text-white"
												/>
												<DialogTitle
													class="text-base font-semibold leading-6 text-white"
													>Configuración de privacidad</DialogTitle
												>
											</div>

											<div class="ml-3 flex h-7 items-center">
												<button
													type="button"
													class="relative rounded-md bg-landora-primary text-white focus:outline-none focus:ring-2 focus:ring-landora-primary focus:ring-offset-2"
													@click="closeModal()"
												>
													<span class="absolute -inset-2.5" />
													<span class="sr-only">Close panel</span>
													<FontAwesomeIcon
														:icon="faXmark"
														class="h-6 w-6"
													/>
												</button>
											</div>
										</div>
									</div>
									<div v-if="permissionsLoading" class="p-4">
										<BaseText tag="p" variant="black" size="sm">
											Cargando configuración...
										</BaseText>
									</div>
									<div v-else class="grid gap-3 p-4">
										<BaseText tag="p" variant="black" size="sm">
											Selecciona que Información quieres compartir cuándo uses
											el botón "Compartir mi terreno". Solo se compartirá lo
											que marques aquí.
										</BaseText>

										<div
											v-for="(
												permissionsGroup, section
											) in permissionsBySection"
											:key="section"
											class="mb-4"
										>
											<BaseText
												tag="p"
												variant="primary"
												size="sm"
												weight="bold"
												class="mb-2"
											>
												{{ getSectionLabel(section) }}
											</BaseText>

											<div
												v-for="permission in permissionsGroup"
												:key="permission.field"
												class="flex gap-2 items-center mb-2"
											>
												<Switch
													:disabled="isRequired(permission.field)"
													:model-value="permission.public"
													@update:model-value="
														(value) =>
															changePermission(permission.id, value)
													"
													:class="
														permission.public
															? 'bg-landora-primary'
															: 'bg-gray-200'
													"
													class="relative inline-flex h-6 w-11 items-center rounded-full"
												>
													<span
														:class="
															permission.public
																? 'translate-x-6'
																: 'translate-x-1'
														"
														class="inline-block h-4 w-4 transform rounded-full bg-white transition"
													/>
												</Switch>
												<div class="grid">
													<div class="flex items-center gap-2">
														<BaseText
															tag="p"
															:variant="
																isSensible(permission.field)
																	? 'warning'
																	: 'black'
															"
															size="sm"
															weight="bold"
															>{{
																getFieldLabel(permission.field)
															}}</BaseText
														>
														<span
															v-if="isSensible(permission.field)"
															class="bg-yellow-400 text-yellow-700 text-xs px-2 py-0 rounded-full"
															>Sensible</span
														>

														<span
															v-if="isRequired(permission.field)"
															class="bg-gray-200 text-gray-700 text-xs px-2 py-0 rounded-full"
															>Requerido</span
														>
													</div>

													<BaseText tag="p" variant="muted" size="xs">
														{{ getFieldDescription(permission.field) }}
													</BaseText>
												</div>
											</div>
										</div>
									</div>
								</div>
							</DialogPanel>
						</TransitionChild>
					</div>
				</div>
			</div>
		</Dialog>
	</TransitionRoot>
</template>
