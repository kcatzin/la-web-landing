import type { Meta, StoryObj } from '@storybook/vue3'
import BaseTitle from '../components/common/BaseTitle.vue'

const meta: Meta<typeof BaseTitle> = {
	title: 'Components/Common/BaseTitle',
	component: BaseTitle,
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component:
					'Componente base para títulos y headings con múltiples variantes de estilo.',
			},
		},
	},
	argTypes: {
		level: {
			control: 'select',
			options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'],
			description: 'Nivel semántico del título',
		},
		variant: {
			control: 'select',
			options: ['primary', 'secondary', 'muted', 'accent', 'white'],
			description: 'Variante de color/estilo',
		},
		size: {
			control: 'select',
			options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'],
			description: 'Tamaño visual del título',
		},
		weight: {
			control: 'select',
			options: ['light', 'normal', 'medium', 'semibold', 'bold'],
			description: 'Peso de la fuente',
		},
		align: {
			control: 'select',
			options: ['left', 'center', 'right'],
			description: 'Alineación del texto',
		},
	},
	args: {
		level: 'h1',
		variant: 'primary',
		size: 'lg',
		weight: 'semibold',
		align: 'left',
	},
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
	args: {
		level: 'h1',
	},
	render: (args) => ({
		components: { BaseTitle },
		setup() {
			return { args }
		},
		template: '<BaseTitle v-bind="args">Título por defecto</BaseTitle>',
	}),
}

export const AllHeadingLevels: Story = {
	render: () => ({
		components: { BaseTitle },
		template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <BaseTitle level="h1">Título H1</BaseTitle>
        <BaseTitle level="h2">Título H2</BaseTitle>
        <BaseTitle level="h3">Título H3</BaseTitle>
        <BaseTitle level="h4">Título H4</BaseTitle>
        <BaseTitle level="h5">Título H5</BaseTitle>
        <BaseTitle level="h6">Título H6</BaseTitle>
        <BaseTitle level="p">Párrafo como título</BaseTitle>
      </div>
    `,
	}),
}

export const ColorVariants: Story = {
	render: () => ({
		components: { BaseTitle },
		template: `
      <div style="display: flex; flex-direction: column; gap: 1rem; background: #006847; padding: 2rem;">
        <BaseTitle variant="primary">Título Primary</BaseTitle>
        <BaseTitle variant="secondary">Título Secondary</BaseTitle>
        <BaseTitle variant="muted">Título Muted</BaseTitle>
        <BaseTitle variant="accent">Título Accent</BaseTitle>
        <BaseTitle variant="white">Título White</BaseTitle>
      </div>
    `,
	}),
}

export const Sizes: Story = {
	render: () => ({
		components: { BaseTitle },
		template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <BaseTitle size="xs">Título Extra Small</BaseTitle>
        <BaseTitle size="sm">Título Small</BaseTitle>
        <BaseTitle size="md">Título Medium</BaseTitle>
        <BaseTitle size="lg">Título Large</BaseTitle>
        <BaseTitle size="xl">Título Extra Large</BaseTitle>
        <BaseTitle size="2xl">Título 2XL</BaseTitle>
        <BaseTitle size="3xl">Título 3XL</BaseTitle>
      </div>
    `,
	}),
}

export const FontWeights: Story = {
	render: () => ({
		components: { BaseTitle },
		template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <BaseTitle weight="light">Título Light</BaseTitle>
        <BaseTitle weight="normal">Título Normal</BaseTitle>
        <BaseTitle weight="medium">Título Medium</BaseTitle>
        <BaseTitle weight="semibold">Título Semibold</BaseTitle>
        <BaseTitle weight="bold">Título Bold</BaseTitle>
      </div>
    `,
	}),
}

export const TextAlignment: Story = {
	render: () => ({
		components: { BaseTitle },
		template: `
      <div style="display: flex; flex-direction: column; gap: 1rem; width: 100%;">
        <BaseTitle align="left">Título Alineado</BaseTitle>
        <BaseTitle align="center">Título Centrado</BaseTitle>
        <BaseTitle align="right">Título Alineado</BaseTitle>
      </div>
    `,
	}),
}

export const CustomCombination: Story = {
	render: () => ({
		components: { BaseTitle },
		template: `
      <div style="background: #006847; padding: 2rem;">
        <BaseTitle 
          level="h2" 
          variant="accent" 
          size="2xl" 
          weight="bold" 
          align="center"
        >
          Título Personalizado
        </BaseTitle>
      </div>
    `,
	}),
}
