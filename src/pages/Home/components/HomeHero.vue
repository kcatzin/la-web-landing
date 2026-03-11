<script setup lang="ts">
import homeImage from '@/assets/images/home-header.png'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseText from '@/components/common/BaseText.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import { router } from '@/router'
import { useAuthStore } from '@/stores/auth'
import { faCircleArrowUp } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const user = useAuthStore().user
</script>
<template>
	<section
		class="relative max-w-5xl m-auto bg-cover lg:bg-contain py-12 md:py-20 bg-right bg-no-repeat items-center w-full overflow-hidden rounded-2xl mt-6 grid md:grid-cols-2 px-6 md:px-12"
		:style="{ backgroundImage: `url(${homeImage})` }"
	>
		<div class="absolute inset-0 bg-black/60 md:hidden pointer-events-none"></div>

		<div class="grid gap-4 w-full relative z-10">
			<BaseTitle
				level="h1"
				variant="white"
				size="3xl"
				weight="bold"
				class="uppercase w-full md:w-2/3"
			>
				La nueva forma de organizar tu patrimonio.
			</BaseTitle>
			<div class="flex flex-col gap-6">
				<BaseText tag="p" variant="white" weight="medium" size="lg">
					Gestiona terrenos, descubre su valor e invierte con visión.
				</BaseText>
				<BaseButton
					variant="primary"
					size="sm"
					class="w-fit mb-4"
					@click="
						user
							? router.push({ name: 'create-land' })
							: router.push({ name: 'register' })
					"
				>
					Carga tu primer terreno
					<FontAwesomeIcon :icon="faCircleArrowUp" class="ml-2" />
				</BaseButton>
			</div>
		</div>
	</section>
</template>
