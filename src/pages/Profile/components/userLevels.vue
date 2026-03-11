<script setup lang="ts">
import BaseButton from '@/components/common/BaseButton.vue'
import BaseText from '@/components/common/BaseText.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import exploradorHorizonteImage from '@/assets/images/levels/explorador-horizonte.png'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faRightFromBracket, faUserGear } from '@fortawesome/free-solid-svg-icons'
import { useAuthStore } from '@/stores/auth'
import BaseLink from '@/components/common/BaseLink.vue'

import step1 from '@/assets/images/levels/explorer/step1.svg'
import step2 from '@/assets/images/levels/explorer/step2.svg'
import step3 from '@/assets/images/levels/explorer/step3.svg'
import step4 from '@/assets/images/levels/explorer/step4.svg'
import step5 from '@/assets/images/levels/explorer/step5.svg'

import step1Completed from '@/assets/images/levels/explorer/step1_completed.svg'
import step2Completed from '@/assets/images/levels/explorer/step2_completed.svg'
import step3Completed from '@/assets/images/levels/explorer/step3_completed.svg'
import step4Completed from '@/assets/images/levels/explorer/step4_completed.svg'
import step5Completed from '@/assets/images/levels/explorer/step5_completed.svg'

const authStore = useAuthStore()

const steps = [
	{
		icon: step1,
		iconCompleted: step1Completed,
	},
	{
		icon: step2,
		iconCompleted: step2Completed,
	},
	{
		icon: step3,
		iconCompleted: step3Completed,
	},
	{
		icon: step4,
		iconCompleted: step4Completed,
	},
	{
		icon: step5,
		iconCompleted: step5Completed,
	},
]

const missions = authStore.user?.missions || []

const closeSession = () => {
	authStore.logout()
}
</script>
<template>
	<div class="grid gap-6 h-fit p-6 card-static">
		<img
			:src="exploradorHorizonteImage"
			alt="Explorador del Horizonte"
			class="w-1/2 h-auto m-auto"
		/>

		<div>
			<BaseText tag="p" size="lg" variant="black" weight="bold">Tu nivel actual</BaseText>
			<BaseTitle level="h2" size="2xl" variant="primary" weight="bold"
				>Explorador del Horizonte</BaseTitle
			>
		</div>

		<div>
			<BaseText tag="p" size="xs" variant="black" weight="bold">
				Siguiente nivel: Señor de la Topografía
			</BaseText>
			<BaseText tag="p" size="xs" variant="black" weight="normal">
				Registra otro terreno con ubicación, medidas y documentos para subir de nivel.
			</BaseText>
		</div>

		<div class="grid gap-5">
			<BaseText tag="p" size="sm" variant="black" weight="bold">Misiones</BaseText>
			<div
				class="grid grid-cols-[auto_1fr] gap-3 items-center"
				v-for="(mission, idx) in missions"
				:key="idx"
			>
				<img :src="mission.status === 'pending' ? steps[idx].icon : steps[idx].iconCompleted" alt="Icono de misión" class="w-12 h-12 rounded-full border border-gray-200" />
				<BaseText tag="p" size="xs" variant="black" weight="normal">
					{{ mission.mission.name }}
				</BaseText>
			</div>
		</div>

		<BaseText tag="p" size="xs" variant="muted" weight="normal">
			Completa misiones para subir de nivel. Cada nivel desbloquea nuevas características y
			beneficios.
		</BaseText>

		<div class="grid md:flex justify-between items-center gap-3">
			<BaseLink :to="{ name: 'edit-profile' }" variant="primary" size="sm" class="w-fit">
				Editar perfil
				<FontAwesomeIcon :icon="faUserGear" class="ml-2" />
			</BaseLink>
			<BaseButton @click="closeSession()" variant="ghost" size="sm" class="w-fit">
				<FontAwesomeIcon :icon="faRightFromBracket" class="mr-2" />
				Cerrar sesión
			</BaseButton>
		</div>
	</div>
</template>
