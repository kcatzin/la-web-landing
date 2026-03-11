<script setup lang="ts">
import BaseText from '@/components/common/BaseText.vue'
import BaseTitle from '@/components/common/BaseTitle.vue'
import placeHolderImage from '@/assets/images/land-placeholder.png'
import BaseLink from '@/components/common/BaseLink.vue'
import { LandPlot } from '@/types/landPlot.types'
import BaseButton from '@/components/common/BaseButton.vue'
import { useDeleteLandPlot } from '@/composables/useDeleteLandPlot'
import { useModal } from '@/composables/useModal'

interface Props {
	landPlot: LandPlot
}

defineProps<Props>()

// Definir el emit
const emit = defineEmits<{
	refreshLandPlots: []
}>()

const { deleteLandPlot } = useDeleteLandPlot()
const { confirm } = useModal()

const handleDelete = async (id: number) => {
	const confirmed = await confirm({
		title: '¿Eliminar terreno?',
		message: 'Esta acción no se puede deshacer. Se eliminarán todos tus datos permanentemente.',
		confirmText: 'Eliminar terreno',
		cancelText: 'Cancelar',
		variant: 'danger',
	})

	if (confirmed) {
		const success = await deleteLandPlot(id)
		// Si la eliminación fue exitosa, emitir evento para actualizar lista
		if (success) {
			emit('refreshLandPlots')
		}
	}
}
</script>

<template>
	<div class="w-full bg-white overflow-hidden grid card">
		<div class="flex items-center justify-center bg-white h-40">
			<img
				:src="landPlot.photos.length > 0 ? landPlot.photos[0] : placeHolderImage"
				alt="Imagen destacada"
				class="w-full h-full object-cover"
			/>
		</div>
		<div class="p-4 grid gap-2 h-fit">
			<BaseTitle level="h3" variant="black" size="lg" weight="bold">
				{{ landPlot.name }}
			</BaseTitle>
			<BaseText tag="p" variant="black" size="xs">
				{{ landPlot.address || 'Sin dirección' }}
			</BaseText>
			<BaseText tag="p" variant="black" size="xs" class="text-green-600">
				{{ landPlot.total_area ? `${landPlot.total_area} m2` : 'Sin superficie' }}
			</BaseText>
			<BaseText tag="p" variant="muted" size="xs" class="text-green-600">
				{{ landPlot.missing_fields }}
			</BaseText>
			<div class="flex gap-2 items-center">
				<BaseLink :to="{ name: 'land', params: { id: landPlot.id } }" size="sm">
					Ver
				</BaseLink>
				<BaseLink :to="{ name: 'edit-land', params: { id: landPlot.id } }" size="sm">
					Editar
				</BaseLink>
				<BaseButton variant="ghostAlert" size="sm" @click="handleDelete(landPlot.id)">
					Eliminar
				</BaseButton>
			</div>
		</div>
	</div>
</template>
