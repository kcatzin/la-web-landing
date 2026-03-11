<script setup lang="ts">
import BaseTitle from '@/components/common/BaseTitle.vue'
import UserActivityItem from './userActivityItem.vue'
import BaseText from '@/components/common/BaseText.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCalendar } from '@fortawesome/free-solid-svg-icons'
import { useUserActivity } from '@/composables/useUserActivity'
import { useAuthStore } from '@/stores/auth'

const user = useAuthStore().user
const {loading, userActivities} = useUserActivity()
</script>
<template>
	<div>
		<div class="flex items-baseline gap-2 justify-between">
			<BaseTitle level="h2" variant="black" size="xl" weight="bold" class="mt-6" align="left">
				Actividad reciente
			</BaseTitle>

			<div class="flex justify-end py-3">
				<div
					class="card-static grid grid-cols-[1fr_auto] gap-4 p-4 items-center border bg-white border-gray-200"
				>
					<div>
						<BaseText tag="p" variant="black" size="xl" weight="bold"> {{user?.login_count}} </BaseText>
						<BaseText tag="p" variant="black" size="xs" weight="medium">
							Días activos
						</BaseText>
					</div>
					<div class="w-12 h-12 bg-orange-400 rounded-full flex items-center justify-center">
						<FontAwesomeIcon :icon="faCalendar" class="w-6 h-6 text-white" />
					</div>
				</div>
			</div>

		</div>

		<div v-if="!loading" class="grid gap-5 max-h-[400px] py-4 overflow-y-auto">
			<UserActivityItem :activity="userActivity" v-for="userActivity in userActivities" :key="userActivity.id" />
		</div>
		<div v-else class="card-static px-6 py-12">
			<BaseText tag="p" variant="black" size="sm" weight="medium">
				Cargando actividades...
			</BaseText>
		</div>
	</div>
</template>
