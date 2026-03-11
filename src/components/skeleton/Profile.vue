<script setup lang="ts">

</script>
<template>
	<div class="mx-auto max-w-5xl px-6 lg:px-0 grid md:grid-cols-[3fr_2fr] py-12 gap-6">
		<!-- Left Column Skeleton -->
		<section class="grid gap-6">
			<!-- UserData Skeleton -->
			<div class="bg-white rounded-lg border p-6 animate-pulse">
				<div class="flex items-center space-x-4 mb-6">
					<!-- Avatar skeleton -->
					<div class="w-20 h-20 bg-gray-200 rounded-full"></div>
					<div class="flex-1">
						<!-- Name skeleton -->
						<div class="h-6 bg-gray-200 rounded mb-2 w-48"></div>
						<!-- Email skeleton -->
						<div class="h-4 bg-gray-200 rounded w-64"></div>
					</div>
				</div>
				<!-- Additional info skeleton -->
				<div class="space-y-3">
					<div class="h-4 bg-gray-200 rounded w-32"></div>
					<div class="h-4 bg-gray-200 rounded w-40"></div>
				</div>
			</div>

			<hr class="border-gray-300" />

			<!-- UserActivity Skeleton -->
			<div class="bg-white rounded-lg border p-6 animate-pulse">
				<!-- Title skeleton -->
				<div class="h-6 bg-gray-200 rounded mb-4 w-40"></div>
				
				<!-- Activity items skeleton -->
				<div class="space-y-4">
					<div v-for="n in 3" :key="n" class="flex items-center space-x-3">
						<div class="w-8 h-8 bg-gray-200 rounded-full"></div>
						<div class="flex-1 space-y-2">
							<div class="h-4 bg-gray-200 rounded w-3/4"></div>
							<div class="h-3 bg-gray-200 rounded w-1/2"></div>
						</div>
					</div>
				</div>
			</div>

			<hr class="border-gray-300" />

			<!-- UserLands Skeleton -->
			<div class="bg-white rounded-lg border p-6 animate-pulse">
				<!-- Title skeleton -->
				<div class="h-6 bg-gray-200 rounded mb-4 w-36"></div>
				
				<!-- Lands grid skeleton -->
				<div class="grid md:grid-cols-2 gap-4">
					<div v-for="n in 4" :key="n" class="border rounded-lg p-4">
						<!-- Land image skeleton -->
						<div class="w-full h-32 bg-gray-200 rounded mb-3"></div>
						<!-- Land title skeleton -->
						<div class="h-5 bg-gray-200 rounded mb-2 w-3/4"></div>
						<!-- Land details skeleton -->
						<div class="space-y-2">
							<div class="h-3 bg-gray-200 rounded w-full"></div>
							<div class="h-3 bg-gray-200 rounded w-2/3"></div>
						</div>
						<!-- Action buttons skeleton -->
						<div class="flex gap-2 mt-4">
							<div class="h-8 bg-gray-200 rounded w-20"></div>
							<div class="h-8 bg-gray-200 rounded w-16"></div>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- Right Column Skeleton -->
		<section class="h-fit">
			<!-- UserLevels Skeleton -->
			<div class="bg-white rounded-lg border p-6 animate-pulse">
				<!-- Title skeleton -->
				<div class="h-6 bg-gray-200 rounded mb-6 w-32"></div>
				
				<!-- Level progress skeleton -->
				<div class="text-center mb-6">
					<div class="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
					<div class="h-5 bg-gray-200 rounded mb-2 w-20 mx-auto"></div>
					<div class="h-4 bg-gray-200 rounded w-16 mx-auto"></div>
				</div>

				<!-- Progress bar skeleton -->
				<div class="mb-6">
					<div class="flex justify-between mb-2">
						<div class="h-3 bg-gray-200 rounded w-16"></div>
						<div class="h-3 bg-gray-200 rounded w-12"></div>
					</div>
					<div class="w-full bg-gray-200 rounded-full h-2"></div>
				</div>

				<!-- Achievements skeleton -->
				<div class="space-y-3">
					<div class="h-5 bg-gray-200 rounded w-28 mb-4"></div>
					<div v-for="n in 3" :key="n" class="flex items-center space-x-3">
						<div class="w-10 h-10 bg-gray-200 rounded-full"></div>
						<div class="flex-1">
							<div class="h-4 bg-gray-200 rounded mb-1 w-3/4"></div>
							<div class="h-3 bg-gray-200 rounded w-1/2"></div>
						</div>
					</div>
				</div>
			</div>
		</section>
	</div>
</template>
<style scoped>
/* Animación del skeleton loader */
@keyframes pulse {
    0%, 100% {
        opacity: 1;
    }
    50% {
        opacity: 0.5;
    }
}

.animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>