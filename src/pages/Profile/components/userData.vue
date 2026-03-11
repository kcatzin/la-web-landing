<script setup lang="ts">
import profileBackground from '@/assets/images/profile-background.png'
import avatarPlaceholder from '@/assets/images/profile-placeholder.png'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseText from '@/components/common/BaseText.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import { useAuthStore } from '@/stores/auth'
import { faCircleCheck, faTriangleExclamation } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { computed } from 'vue'
import { useVerifyAccount } from '@/composables/useVerifyAccount'
const user = useAuthStore().user

const isEmailVerified = computed(() => {
    // Maneja tanto null como undefined
    return user?.email_verified_at != null && user?.email_verified_at !== ''
})

const { loading, sendNotification, isOnCooldown, formatTime } = useVerifyAccount()


</script>
<template>
	<div class="w-full grid gap-2">
		<div
			class="bg-cover bg-center h-[250px] w-full rounded-lg overflow-hidden relative"
			:style="{ backgroundImage: `url(${profileBackground})` }"
		>
			
			<div class="w-fit grid absolute top-1/2 left-0 right-0 m-auto -translate-y-1/2">
				<img
					:src="user?.avatar || avatarPlaceholder"
					alt="Profile Avatar"
					class="m-auto transform  w-[150px] h-[150px] rounded-full border-6 bg-green border-white shadow-lg hover:scale-105 hover:shadow-3xl transition-all duration-300 ease-in-out"
				/>
				<BaseTitle
					level="h2"
					variant="white"
					size="2xl"
					weight="bold"
					class="pt-2"
					align="center"
				>
					<FontAwesomeIcon v-if="isEmailVerified" :icon="faCircleCheck" size="xs"/>	{{ user?.name || 'Usuario' }}
				</BaseTitle>
				<BaseText tag="p" variant="white" size="sm" weight="normal" align="center">
					{{ user?.email || 'Email del Usuario' }}
				</BaseText>
			</div>
		</div>

		<div v-if="!isEmailVerified" class="bg-blue-200 rounded-lg px-4 py-2 flex justify-between items-center">
			<BaseText tag="p" variant="primary" size="sm" weight="normal" align="center">
				<FontAwesomeIcon :icon="faTriangleExclamation" size="1x"/> Email no verificado
			</BaseText>
			<BaseButton :disabled="loading" @click="sendNotification" size="sm" variant="ghost">
				{{ loading ? 'Enviando...' :  isOnCooldown ? `Reenviar en ${formatTime}` : 'Enviar correo de verificación' }}
			</BaseButton>
		</div>

		
	</div>
</template>
