<script setup lang="ts">
import BaseText from '@/components/common/BaseText.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import { UserActivity } from '@/types/userActivity.types'
import { useTimeAgo } from '@/composables/useTimeAgo'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { computed } from 'vue'
import {
	faFileUpload,
	faListCheck,
	faPenToSquare,
	faUserLock,
	faUserPen,
} from '@fortawesome/free-solid-svg-icons'

const props = defineProps<{
	activity: UserActivity
}>()

const timeAgo = useTimeAgo(props.activity.updated_at)

const activityIcon = computed(() => {
	const iconMap = {
		upload_files: faFileUpload,
		update_land_plot: faPenToSquare,
		login: faUserLock,
		update_profile: faUserPen,
	} as const

	type ActivityType = keyof typeof iconMap

	// Use a type assertion with a fallback
	return props.activity.activity_type in iconMap
		? iconMap[props.activity.activity_type as ActivityType]
		: faListCheck
})
</script>
<template>
	<div
		class="w-full card-static rounded-lg bg-white p-4 shadow-md hover:shadow-lg transition-all duration-300 ease-in-out grid grid-cols-[auto_1fr] gap-4 items-center"
	>
		<div>
			<FontAwesomeIcon :icon="activityIcon" class="text-gray-500" size="1x" />
		</div>
		<div class="flex flex-col">
			<BaseTitle level="h3" variant="black" size="sm" weight="bold">
				{{ activity.description }}
			</BaseTitle>
			<BaseText tag="p" variant="black" size="xs" weight="normal">
				{{ timeAgo }}
			</BaseText>
		</div>
	</div>
</template>
