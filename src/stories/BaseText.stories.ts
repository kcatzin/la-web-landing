import type { Meta, StoryObj } from '@storybook/vue3'
import BaseText from '../components/common/BaseText.vue'

const meta: Meta<typeof BaseText> = {
	title: 'Components/Common/BaseText',
	component: BaseText,
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component:
					'Componente base para texto y párrafos con múltiples opciones de estilo y formato.',
			},
		},
	},
	argTypes: {
		tag: {
			control: 'select',
			options: ['p', 'span', 'small', 'em', 'strong', 'div'],
			description: 'Elemento HTML a renderizar',
		},
		variant: {
			control: 'select',
			options: [
				'primary',
				'secondary',
				'muted',
				'accent',
				'white',
				'success',
				'warning',
				'error',
			],
			description: 'Variante de color/estilo',
		},
		size: {
			control: 'select',
			options: ['xs', 'sm', 'md', 'lg', 'xl'],
			description: 'Tamaño del texto',
		},
		weight: {
			control: 'select',
			options: ['light', 'normal', 'medium', 'semibold', 'bold'],
			description: 'Peso de la fuente',
		},
		align: {
			control: 'select',
			options: ['left', 'center', 'right', 'justify'],
			description: 'Alineación del texto',
		},
		leading: {
			control: 'select',
			options: ['tight', 'normal', 'relaxed', 'loose'],
			description: 'Altura de línea',
		},
	},
	args: {
		tag: 'p',
		variant: 'primary',
		size: 'md',
		weight: 'normal',
		align: 'left',
		leading: 'normal',
	},
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
	render: (args) => ({
		components: { BaseText },
		setup() {
			return { args }
		},
		template:
			'<BaseText v-bind="args">Este es un texto por defecto usando el componente BaseText.</BaseText>',
	}),
}

export const HtmlTags: Story = {
	render: () => ({
		components: { BaseText },
		template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <BaseText tag="p">Párrafo (p): Este es un párrafo normal.</BaseText>
        <BaseText tag="span">Span: Este es un texto en línea.</BaseText>
        <BaseText tag="small">Small: Este es texto pequeño.</BaseText>
        <BaseText tag="em">Em: Este es texto enfatizado.</BaseText>
        <BaseText tag="strong">Strong: Este es texto fuerte.</BaseText>
        <BaseText tag="div">Div: Este es un bloque de texto.</BaseText>
      </div>
    `,
	}),
}

export const ColorVariants: Story = {
	render: () => ({
		components: { BaseText },
		template: `
      <div style="display: flex; flex-direction: column; gap: 1rem; background: #006847; padding: 2rem;">
        <BaseText variant="primary">Texto Primary</BaseText>
        <BaseText variant="secondary">Texto Secondary</BaseText>
        <BaseText variant="muted">Texto Muted</BaseText>
        <BaseText variant="accent">Texto Accent</BaseText>
        <BaseText variant="white">Texto White</BaseText>
        <BaseText variant="success">Texto Success</BaseText>
        <BaseText variant="warning">Texto Warning</BaseText>
        <BaseText variant="error">Texto Error</BaseText>
      </div>
    `,
	}),
}

export const Sizes: Story = {
	render: () => ({
		components: { BaseText },
		template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <BaseText size="xs">Texto Extra Small - Lorem ipsum dolor sit amet.</BaseText>
        <BaseText size="sm">Texto Small - Lorem ipsum dolor sit amet consectetur.</BaseText>
        <BaseText size="md">Texto Medium - Lorem ipsum dolor sit amet consectetur adipiscing.</BaseText>
        <BaseText size="lg">Texto Large - Lorem ipsum dolor sit amet consectetur adipiscing elit.</BaseText>
        <BaseText size="xl">Texto Extra Large - Lorem ipsum dolor sit amet consectetur adipiscing elit sed.</BaseText>
      </div>
    `,
	}),
}

export const FontWeights: Story = {
	render: () => ({
		components: { BaseText },
		template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <BaseText weight="light">Texto Light - Lorem ipsum dolor sit amet consectetur.</BaseText>
        <BaseText weight="normal">Texto Normal - Lorem ipsum dolor sit amet consectetur.</BaseText>
        <BaseText weight="medium">Texto Medium - Lorem ipsum dolor sit amet consectetur.</BaseText>
        <BaseText weight="semibold">Texto Semibold - Lorem ipsum dolor sit amet consectetur.</BaseText>
        <BaseText weight="bold">Texto Bold - Lorem ipsum dolor sit amet consectetur.</BaseText>
      </div>
    `,
	}),
}

export const TextAlignment: Story = {
	render: () => ({
		components: { BaseText },
		template: `
      <div style="display: flex; flex-direction: column; gap: 1rem; width: 100%; max-width: 600px;">
        <BaseText align="left">Texto alineado a la izquierda. Lorem ipsum dolor sit amet consectetur adipiscing elit.</BaseText>
        <BaseText align="center">Texto centrado. Lorem ipsum dolor sit amet consectetur adipiscing elit.</BaseText>
        <BaseText align="right">Texto alineado a la derecha. Lorem ipsum dolor sit amet consectetur adipiscing elit.</BaseText>
        <BaseText align="justify">Texto justificado. Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</BaseText>
      </div>
    `,
	}),
}

export const LineHeight: Story = {
	render: () => ({
		components: { BaseText },
		template: `
      <div style="display: flex; flex-direction: column; gap: 2rem; max-width: 500px;">
        <div>
          <h4 style="margin-bottom: 0.5rem; color: #333;">Tight</h4>
          <BaseText leading="tight">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</BaseText>
        </div>
        <div>
          <h4 style="margin-bottom: 0.5rem; color: #333;">Normal</h4>
          <BaseText leading="normal">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</BaseText>
        </div>
        <div>
          <h4 style="margin-bottom: 0.5rem; color: #333;">Relaxed</h4>
          <BaseText leading="relaxed">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</BaseText>
        </div>
        <div>
          <h4 style="margin-bottom: 0.5rem; color: #333;">Loose</h4>
          <BaseText leading="loose">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</BaseText>
        </div>
      </div>
    `,
	}),
}

export const Paragraph: Story = {
	render: () => ({
		components: { BaseText },
		template: `
      <div style="max-width: 600px;">
        <BaseText>
          Este es el primer párrafo de ejemplo. Lorem ipsum dolor sit amet consectetur adipiscing elit, 
          sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, 
          quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </BaseText>
        <BaseText variant="muted" size="sm">
          Este es un segundo párrafo más pequeño y con color muted. Duis aute irure dolor in reprehenderit 
          in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat 
          non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </BaseText>
      </div>
    `,
	}),
}

export const StatusMessages: Story = {
	render: () => ({
		components: { BaseText },
		template: `
      <div style="display: flex; flex-direction: column; gap: 1rem; padding: 1rem; background: #f9f9f9;">
        <BaseText variant="success" weight="medium">✓ Operación completada exitosamente</BaseText>
        <BaseText variant="warning" weight="medium">⚠ Advertencia: Revisa estos datos</BaseText>
        <BaseText variant="error" weight="medium">✗ Error: No se pudo procesar la solicitud</BaseText>
      </div>
    `,
	}),
}
