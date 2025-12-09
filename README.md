# StyleHub - Next.js E-commerce

Una aplicación de e-commerce moderna diseñada en figma y construida con Next.js 15, TypeScript, Tailwind CSS, Zustand, y las mejores prácticas de desarrollo.

## 🚀 Características

-   ✅ **Next.js 15** con App Router y Server-Side Rendering
-   ✅ **TypeScript** para type safety
-   ✅ **Tailwind CSS** para estilos modernos
-   ✅ **Zustand** para gestión de estado
-   ✅ **Framer Motion** para animaciones fluidas
-   ✅ **Validación de datos** con Zod schemas
-   ✅ **Accesibilidad WCAG 2.1 AA** completa
-   ✅ **SEO optimizado** con metadata dinámica
-   ✅ **Storybook** para documentación de componentes
-   ✅ **Jest & React Testing Library** para tests unitarios
-   ✅ **Responsive design** para todos los dispositivos

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar servidor de producción
npm start
```

## 🧪 Testing

```bash
# Ejecutar tests
npm test

# Tests en modo watch
npm run test:watch

# Coverage
npm run test:coverage
```

## 📚 Storybook

```bash
# Iniciar Storybook
npm run storybook

# Construir Storybook
npm run build-storybook
```

## 🏗️ Estructura del Proyecto

```
src/
├── app/                 # Next.js App Router
│   ├── layout.tsx      # Layout principal
│   ├── page.tsx        # Página de inicio
│   ├── products/       # Páginas de productos
│   └── globals.css     # Estilos globales
├── components/         # Componentes React
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── ProductCard.tsx
│   └── __tests__/     # Tests de componentes
├── data/              # Datos JSON estructurados
│   ├── products.json
│   └── products-detail.json
├── lib/               # Utilidades y helpers
│   ├── data/          # Funciones de datos
│   └── schemas/       # Zod schemas
└── store/             # Zustand stores
    ├── useCartStore.ts
    └── useFavoritesStore.ts
```

## 📊 Datos de Productos

Los productos están almacenados en archivos JSON estructurados:

-   `src/data/products.json` - Lista de productos
-   `src/data/products-detail.json` - Detalles completos de productos

Todos los datos son validados usando Zod schemas en `src/lib/schemas/product.schema.ts`.

## ♿ Accesibilidad

El proyecto cumple con los estándares WCAG 2.1 AA:

-   Navegación por teclado completa
-   Etiquetas ARIA apropiadas
-   Contraste de colores adecuado
-   Focus visible en todos los elementos interactivos
-   Estructura semántica HTML5

## 🔍 SEO

-   Metadata dinámica por página
-   Open Graph tags
-   Twitter Card tags
-   Sitemap y robots.txt (configurables)
-   URLs semánticas

## 🎨 Animaciones

Las animaciones están implementadas con Framer Motion:

-   Transiciones suaves en componentes
-   Animaciones de entrada/salida
-   Hover effects mejorados
-   Loading states animados

## 📝 Licencia

MIT
