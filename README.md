## Tecnologías usadas

- [Vue 3](https://vuejs.org/) — Framework principal
- [Vite](https://vitejs.dev/) — Bundler y servidor de desarrollo
- [TypeScript](https://www.typescriptlang.org/) — Tipado estático
- [Pinia](https://pinia.vuejs.org/) — Store de estado global
- [Vue Router](https://router.vuejs.org/) — Ruteo SPA
- [Tailwind CSS](https://tailwindcss.com/) — Utilidades de estilos CSS
- [Font Awesome](https://fontawesome.com/) — Íconos
- [Axios](https://axios-http.com/) — Llamadas HTTP
- [Prettier](https://prettier.io/) — Formateo de código
- [ESLint](https://eslint.org/) — Linter para JS/TS/Vue

---

## Instalación y comandos básicos

1. **Clona el repositorio:**

    ```bash
    git clone https://github.com/tu-usuario/tu-repo.git
    cd tu-repo
    ```

2. **Instala las dependencias:**

    ```bash
    npm install
    ```

3. **Servidor de desarrollo:**

    ```bash
    npm run dev
    ```

4. **Compilar para producción:**

    ```bash
    npm run build
    ```

5. **Preview de build de producción:**

    ```bash
    npm run preview
    ```

6. **Linting y formateo:**
    ```bash
    npm run lint      # Revisa errores de estilo y sintaxis
    npm run format    # Formatea el código con Prettier (si tienes este script)
    ```

# Estructura de Componentes - Landora Website

## Organización General

```
src/
├── components/
│   ├── common/           # Componentes reutilizables básicos
│   ├── layout/           # Componentes de estructura y diseño
│   ├── ui/               # Componentes de interfaz específicos
│   └── forms/            # Componentes de formularios
├── pages/                # Páginas/vistas principales
│   ├── Home.vue         # Página Home principal
│   └── Home/
│       └── components/   # Componentes específicos de la página Home
│           └── HomeHero.vue
├── composables/          # Hooks de Vue 3 (funciones reactivas)
├── utils/                # Utilidades y helpers
├── types/                # Tipos TypeScript
└── assets/               # Assets estáticos organizados
```

### Organización recomendada para componentes específicos de página

Para componentes que solo se usan en una página, crea una carpeta dentro de `pages/NombrePagina/components/` y colócalos ahí. Ejemplo:

```
src/pages/Home/components/HomeHero.vue
src/pages/Home/components/HomeNews.vue
```

Esto mantiene los componentes globales y los específicos bien separados y facilita el mantenimiento.

## Beneficios de usar Composables

### 1. Reutilización de Lógica

```javascript
// El mismo composable puede usarse en múltiples componentes
const { email, isSubmitting, handleSubmit } = useNewsletterForm()
```

### 2. Testabilidad

```javascript
// Los composables se pueden testear independientemente
import { useNewsletterForm } from '@/composables/useNewsletterForm'

test('should validate email correctly', () => {
	const { validateEmail } = useNewsletterForm()
	expect(validateEmail('test@example.com')).toBe(true)
})
```

### 3. Separación de Responsabilidades

- **Componente**: Solo se encarga de la presentación
- **Composable**: Maneja la lógica de negocio
- **Mejor mantenibilidad**: Cada parte tiene una responsabilidad clara

### 4. Composición Flexible

```javascript
// Combinar múltiples composables en un componente
const { email, handleSubmit } = useNewsletterForm()
const { post } = useApi()
```

## Próximos Pasos

### 1. Componentes Atómicos

- Cada componente tiene una responsabilidad única
- Los componentes son reutilizables y configurables
- Props bien definidas con tipos TypeScript

### 2. Separación de Responsabilidades con Composables

- La lógica de negocio se extrae a composables
- Los componentes se enfocan en la presentación
- Los composables son reutilizables y testeable

### 3. Composición sobre Herencia

- Usar slots para flexibilidad
- Composables para lógica reutilizable
- Evitar componentes demasiado grandes

### 3. Consistencia en Nombres

- **Base**: Componentes básicos y reutilizables (BaseButton, BaseInput)
- **App**: Componentes específicos de la aplicación (AppHeader, AppLayout)
- **Sin prefijo**: Componentes específicos de dominio (Logo, HeroSection)

### 4. Organización por Función

- `common/`: Componentes que se usan en múltiples páginas
- `layout/`: Componentes de estructura y navegación
- `ui/`: Componentes específicos de interfaz
- `forms/`: Componentes de formularios

## Extensibilidad

### Agregar Nuevos Componentes

1. Determinar la categoría apropiada
2. Crear el componente con tipos TypeScript
3. Implementar props y eventos necesarios
4. Agregar documentación en este archivo

### Agregar Nuevas Páginas

1. Crear archivo en `src/pages/`
2. Usar componentes existentes cuando sea posible
3. Agregar ruta en `src/router/index.ts`

### Agregar Nuevos Composables

1. Crear archivo en `src/composables/`
2. Seguir patrón `use*` para nombres
3. Retornar objetos reactivos con funciones
