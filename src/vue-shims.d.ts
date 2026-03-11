declare module '*.vue' {
	import type { DefineComponent } from 'vue'
	const component: DefineComponent<{}, {}, any>
	export default component
}

/// <reference types="vite/client" />

interface ImportMetaEnv {
	readonly VITE_CONSTRUCTION_API_URL: string
	// Add more environment variables as needed
}

interface ImportMeta {
	readonly env: ImportMetaEnv
}
