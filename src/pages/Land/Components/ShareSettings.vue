<script setup>
import BaseButton from '@/components/common/BaseButton.vue'
import BaseText from '@/components/common/BaseText.vue'
import { faChevronDown, faGear } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/vue'
import { Switch } from '@headlessui/vue'
import { ref } from 'vue'
const enabled = ref(false)
</script>
<template>
	<Popover class="relative" v-slot="{ open }">
		<PopoverButton class="ring-none focus:outline-none"
			><BaseButton variant="outline" size="sm" @click="" class="self-center">
				<FontAwesomeIcon :icon="faGear" class="mr-2" />
				Configuración
				<FontAwesomeIcon :icon="faChevronDown" :class="{ 'rotate-180 transform': open }" />
			</BaseButton>
		</PopoverButton>

		<PopoverPanel class="absolute z-10 right-0 mt-2 w-80">
			<div class="card-static grid gap-3 p-4">
				<BaseText tag="p" variant="primary" size="sm" class="font-medium">
					Información básica
				</BaseText>
				<div class="flex gap-2 items-center">
					<Switch
						v-model="enabled"
						:class="enabled ? 'bg-blue-600' : 'bg-gray-200'"
						class="relative inline-flex h-6 w-11 items-center rounded-full"
					>
						<span
							:class="enabled ? 'translate-x-6' : 'translate-x-1'"
							class="inline-block h-4 w-4 transform rounded-full bg-white transition"
						/>
					</Switch>
					<label class="text-xs font-medium text-gray-700">Nombre</label>
				</div>
				<div class="flex gap-2 items-center">
					<Switch
						v-model="enabled"
						:class="enabled ? 'bg-blue-600' : 'bg-gray-200'"
						class="relative inline-flex h-6 w-11 items-center rounded-full"
					>
						<span
							:class="enabled ? 'translate-x-6' : 'translate-x-1'"
							class="inline-block h-4 w-4 transform rounded-full bg-white transition"
						/>
					</Switch>
					<label class="text-xs font-medium text-gray-700">Descripción</label>
				</div>
				<div class="bg-gray-400 w-full h-[1px] m-0 p-0"></div>
				<BaseText tag="p" variant="primary" size="sm" class="font-medium">
					Ubicación
				</BaseText>
				<div class="flex gap-2 items-center">
					<Switch
						v-model="enabled"
						:class="enabled ? 'bg-blue-600' : 'bg-gray-200'"
						class="relative inline-flex h-6 w-11 items-center rounded-full"
					>
						<span
							:class="enabled ? 'translate-x-6' : 'translate-x-1'"
							class="inline-block h-4 w-4 transform rounded-full bg-white transition"
						/>
					</Switch>
					<label class="text-xs font-medium text-gray-700">Ubicación</label>
				</div>
				<div class="flex gap-2 items-center">
					<Switch
						v-model="enabled"
						:class="enabled ? 'bg-blue-600' : 'bg-gray-200'"
						class="relative inline-flex h-6 w-11 items-center rounded-full"
					>
						<span
							:class="enabled ? 'translate-x-6' : 'translate-x-1'"
							class="inline-block h-4 w-4 transform rounded-full bg-white transition"
						/>
					</Switch>
					<label class="text-xs font-medium text-gray-700">Polígono</label>
				</div>
				<div class="bg-gray-400 w-full h-[1px] m-0 p-0"></div>
				<BaseText tag="p" variant="primary" size="sm" class="font-medium">
					Características del terreno
				</BaseText>
				<div class="flex gap-2 items-center">
					<Switch
						v-model="enabled"
						:class="enabled ? 'bg-blue-600' : 'bg-gray-200'"
						class="relative inline-flex h-6 w-11 items-center rounded-full"
					>
						<span
							:class="enabled ? 'translate-x-6' : 'translate-x-1'"
							class="inline-block h-4 w-4 transform rounded-full bg-white transition"
						/>
					</Switch>
					<label class="text-xs font-medium text-gray-700">Superficie total</label>
				</div>
				<div class="flex gap-2 items-center">
					<Switch
						v-model="enabled"
						:class="enabled ? 'bg-blue-600' : 'bg-gray-200'"
						class="relative inline-flex h-6 w-11 items-center rounded-full"
					>
						<span
							:class="enabled ? 'translate-x-6' : 'translate-x-1'"
							class="inline-block h-4 w-4 transform rounded-full bg-white transition"
						/>
					</Switch>
					<label class="text-xs font-medium text-gray-700">Uso de suelo</label>
				</div>
				<div class="flex gap-2 items-center">
					<Switch
						v-model="enabled"
						:class="enabled ? 'bg-blue-600' : 'bg-gray-200'"
						class="relative inline-flex h-6 w-11 items-center rounded-full"
					>
						<span
							:class="enabled ? 'translate-x-6' : 'translate-x-1'"
							class="inline-block h-4 w-4 transform rounded-full bg-white transition"
						/>
					</Switch>
					<label class="text-xs font-medium text-gray-700">Topografía</label>
				</div>
				<div class="bg-gray-400 w-full h-[1px] m-0 p-0"></div>
				<BaseText tag="p" variant="primary" size="sm" class="font-medium"> Fotos </BaseText>
				<div class="flex gap-2 items-center">
					<Switch
						v-model="enabled"
						:class="enabled ? 'bg-blue-600' : 'bg-gray-200'"
						class="relative inline-flex h-6 w-11 items-center rounded-full"
					>
						<span
							:class="enabled ? 'translate-x-6' : 'translate-x-1'"
							class="inline-block h-4 w-4 transform rounded-full bg-white transition"
						/>
					</Switch>
					<label class="text-xs font-medium text-gray-700">Compartir públicamente</label>
				</div>
				<div class="bg-gray-400 w-full h-[1px] m-0 p-0"></div>
				<BaseText tag="p" variant="primary" size="sm" class="font-medium">
					Documentos
				</BaseText>
				<div class="flex gap-2 items-center">
					<Switch
						v-model="enabled"
						:class="enabled ? 'bg-blue-600' : 'bg-gray-200'"
						class="relative inline-flex h-6 w-11 items-center rounded-full"
					>
						<span
							:class="enabled ? 'translate-x-6' : 'translate-x-1'"
							class="inline-block h-4 w-4 transform rounded-full bg-white transition"
						/>
					</Switch>
					<label class="text-xs font-medium text-gray-700">Compartir públicamente</label>
				</div>
			</div>
		</PopoverPanel>
	</Popover>
</template>
