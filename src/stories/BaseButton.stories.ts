import type { Meta, StoryObj } from '@storybook/vue3-vite'
import BaseButton from '../components/common/BaseButton.vue'

const meta = {
	title: 'Components/BaseButton',
	component: BaseButton,
	tags: ['autodocs'],
	argTypes: {
		variant: {
			control: 'select',
			options: ['primary', 'secondary', 'accent'],
		},
		size: {
			control: 'select',
			options: ['sm', 'md', 'lg'],
		},
		disabled: {
			control: 'boolean',
		},
	},
} satisfies Meta<typeof BaseButton>

export default meta
type Story = StoryObj<typeof meta>

// Historia principal con texto por defecto
export const Primary: Story = {
	args: {
		variant: 'primary',
		size: 'md',
		disabled: false,
	},
	render: (args) => ({
		components: { BaseButton },
		setup() {
			return { args }
		},
		template: '<BaseButton v-bind="args" @click="args.click">Botón Primario</BaseButton>',
	}),
}

export const Secondary: Story = {
	args: {
		variant: 'secondary',
		size: 'md',
		disabled: false,
	},
	render: (args) => ({
		components: { BaseButton },
		setup() {
			return { args }
		},
		template: '<BaseButton v-bind="args" @click="args.click">Botón Secundario</BaseButton>',
	}),
}

export const Accent: Story = {
	args: {
		variant: 'accent',
		size: 'md',
		disabled: false,
	},
	render: (args) => ({
		components: { BaseButton },
		setup() {
			return { args }
		},
		template: '<BaseButton v-bind="args" @click="args.click">Botón Accent</BaseButton>',
	}),
}

// Diferentes tamaños
export const Small: Story = {
	args: {
		variant: 'primary',
		size: 'sm',
		disabled: false,
	},
	render: (args) => ({
		components: { BaseButton },
		setup() {
			return { args }
		},
		template: '<BaseButton v-bind="args" @click="args.click">Pequeño</BaseButton>',
	}),
}

export const Medium: Story = {
	args: {
		variant: 'primary',
		size: 'md',
		disabled: false,
	},
	render: (args) => ({
		components: { BaseButton },
		setup() {
			return { args }
		},
		template: '<BaseButton v-bind="args" @click="args.click">Mediano</BaseButton>',
	}),
}

export const Large: Story = {
	args: {
		variant: 'primary',
		size: 'lg',
		disabled: false,
	},
	render: (args) => ({
		components: { BaseButton },
		setup() {
			return { args }
		},
		template: '<BaseButton v-bind="args" @click="args.click">Grande</BaseButton>',
	}),
}

// Estado deshabilitado
export const Disabled: Story = {
	args: {
		variant: 'primary',
		size: 'md',
		disabled: true,
	},
	render: (args) => ({
		components: { BaseButton },
		setup() {
			return { args }
		},
		template: '<BaseButton v-bind="args" @click="args.click">Deshabilitado</BaseButton>',
	}),
}

// Ejemplo con diferentes variantes juntas
export const AllVariants: Story = {
	render: () => ({
		components: { BaseButton },
		template: `
      <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
        <BaseButton variant="primary">Primary</BaseButton>
        <BaseButton variant="secondary">Secondary</BaseButton>
        <BaseButton variant="accent">Accent</BaseButton>
      </div>
    `,
	}),
}

// Ejemplo con diferentes tamaños juntos
export const AllSizes: Story = {
	render: () => ({
		components: { BaseButton },
		template: `
      <div style="display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;">
        <BaseButton size="sm">Pequeño</BaseButton>
        <BaseButton size="md">Mediano</BaseButton>
        <BaseButton size="lg">Grande</BaseButton>
      </div>
    `,
	}),
}
