<template>
	<TransitionRoot appear :show="isOpen" as="template">
		<Dialog as="div" @close="handleCancel" class="relative z-50">
			<TransitionChild
				as="template"
				enter="duration-300 ease-out"
				enter-from="opacity-0"
				enter-to="opacity-100"
				leave="duration-200 ease-in"
				leave-from="opacity-100"
				leave-to="opacity-0"
			>
				<div class="fixed inset-0 bg-black bg-opacity-25" />
			</TransitionChild>

			<div class="fixed inset-0 overflow-y-auto">
				<div class="flex min-h-full items-center justify-center p-4 text-center">
					<TransitionChild
						as="template"
						enter="duration-300 ease-out"
						enter-from="opacity-0 scale-95"
						enter-to="opacity-100 scale-100"
						leave="duration-200 ease-in"
						leave-from="opacity-100 scale-100"
						leave-to="opacity-0 scale-95"
					>
						<DialogPanel
							class="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all"
						>
							<DialogTitle
								as="h3"
								class="text-lg font-medium leading-6 text-gray-900"
							>
								{{ options.title }}
							</DialogTitle>
							<div class="mt-2">
								<p class="text-sm text-gray-500">
									{{ options.message }}
								</p>
							</div>

							<div class="mt-4 flex gap-2 justify-end">
								<BaseButton variant="ghost" size="sm" @click="handleCancel">
									{{ options.cancelText }}
								</BaseButton>
								<BaseButton
									:variant="options.variant === 'danger' ? 'danger' : 'primary'"
									size="sm"
									@click="handleConfirm"
								>
									{{ options.confirmText }}
								</BaseButton>
							</div>
						</DialogPanel>
					</TransitionChild>
				</div>
			</div>
		</Dialog>
	</TransitionRoot>
</template>

<script setup lang="ts">
import { TransitionRoot, TransitionChild, Dialog, DialogPanel, DialogTitle } from '@headlessui/vue'
import { useModal } from '@/composables/useModal'
import BaseButton from '@/components/common/BaseButton.vue'

const { isOpen, options, handleConfirm, handleCancel } = useModal()
</script>
