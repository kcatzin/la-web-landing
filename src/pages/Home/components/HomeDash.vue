<script setup lang="ts">
import BaseTitle from '@/components/common/BaseTitle.vue'
import BaseText from '@/components/common/BaseText.vue';
import Graph1 from '@/assets/images/graph1.png';
import Graph2 from '@/assets/images/graph2.png';
import Graph3 from '@/assets/images/graph3.png';
import Graph4 from '@/assets/images/graph4.png';

</script>
<template>
	<section id="dash-informativo" class="mx-auto max-w-5xl px-6 lg:px-8 py-12">
		<BaseTitle level="h2" variant="primary" size="2xl" weight="bold" align="center">
			Dash Informativo
		</BaseTitle>
		<BaseText tag="p" variant="primary" size="xs" align="center">
			Datos actualizados para identificar oportunidades antes que otros.
		</BaseText>
		<BaseText tag="p" variant="primary" size="xs" align="center">
			Descubre dónde hay tendencias de crecimiento y toma ventaja.
		</BaseText>
		<div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-center mt-8">

			<div class="card p-6">
				<BaseTitle level="h3" variant="primary" size="xl" weight="bold" align="left">
					Zonas con más terrenos registrados
				</BaseTitle>
				<img :src="Graph1" alt="Graph 1" class="w-auto m-auto h-50 mt-4" />
			</div>

			<div class="card p-6">
				<BaseTitle level="h3" variant="primary" size="xl" weight="bold" align="left">
					Panorama de precios <span class="text-xs">(MXN/m²)</span>
				</BaseTitle>
				<img :src="Graph2" alt="Graph 1" class="w-auto m-auto h-50 mt-4" />
			</div>

			<div class="card p-6">
				<BaseTitle level="h3" variant="primary" size="xl" weight="bold" align="left">
					Zonas con mayor promedio por m²
				</BaseTitle>
				<img :src="Graph3" alt="Graph 1" class="w-auto m-auto h-50 mt-4" />
			</div>

			<div class="card p-6">
				<BaseTitle level="h3" variant="primary" size="xl" weight="bold" align="left">
					Municipios emergentes
				</BaseTitle>
				<img :src="Graph4" alt="Graph 1" class="w-auto m-auto h-50 mt-4" />
			</div>
			
		</div>
		
	</section>
</template>
