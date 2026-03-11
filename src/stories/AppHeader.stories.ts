import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AppHeader from '../components/layout/AppHeader.vue'

const meta = {
	title: 'Layout/AppHeader',
	component: AppHeader,
	tags: ['autodocs'],
	argTypes: {
		theme: {
			control: 'select',
			options: ['light', 'dark'],
		},
		isLoggedIn: {
			control: 'boolean',
		},
	},
} satisfies Meta<typeof AppHeader>

export default meta
type Story = StoryObj<typeof meta>

// Estado: Usuario NO logueado - Tema claro
export const NotLoggedInLight: Story = {
	args: {
		theme: 'light',
		isLoggedIn: false,
	},
	parameters: {
		docs: {
			description: {
				story: 'Header con tema claro cuando el usuario no ha iniciado sesión. Muestra botones de "Iniciar Sesión" y "Registrarse".',
			},
		},
	},
}

// Estado: Usuario logueado - Tema claro
export const LoggedInLight: Story = {
	args: {
		theme: 'light',
		isLoggedIn: true,
	},
	parameters: {
		docs: {
			description: {
				story: 'Header con tema claro cuando el usuario ha iniciado sesión. Muestra el nombre del usuario y botones de perfil y cerrar sesión.',
			},
		},
	},
}

// Comparación de estados - Tema claro
export const ComparisonLight: Story = {
	render: () => ({
		components: { AppHeader },
		template: `
      <div style="space-y: 2rem;">
        <div>
          <h3 style="margin-bottom: 1rem; color: #006847;">Sin sesión - Tema claro</h3>
          <AppHeader theme="light" :isLoggedIn="false" />
        </div>
        <div style="margin-top: 2rem;">
          <h3 style="margin-bottom: 1rem; color: #006847;">Con sesión - Tema claro</h3>
          <AppHeader theme="light" :isLoggedIn="true" userDisplayName="Ana López" />
        </div>
      </div>
    `,
	}),
	parameters: {
		docs: {
			description: {
				story: 'Comparación lado a lado de los diferentes estados de sesión con tema claro.',
			},
		},
	},
}
