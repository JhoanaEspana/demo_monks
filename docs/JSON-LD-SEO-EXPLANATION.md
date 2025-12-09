# Explicación: Schema JSON-LD para SEO de Productos

## ¿Qué es JSON-LD?

**JSON-LD** (JavaScript Object Notation for Linked Data) es un formato estándar para estructurar datos que los motores de búsqueda (Google, Bing, etc.) pueden entender fácilmente. Se inserta en el HTML de la página como un script con `type="application/ld+json"`.

## ¿Por qué es importante para SEO?

1. **Rich Snippets**: Permite que Google muestre información enriquecida en los resultados de búsqueda (precio, rating, disponibilidad, etc.)
2. **Mejor comprensión**: Los motores de búsqueda entienden mejor el contenido de tu página
3. **Mejor ranking**: Las páginas con datos estructurados suelen tener mejor posicionamiento
4. **Google Shopping**: Necesario para aparecer en Google Shopping

## Cómo funciona en nuestro proyecto

### 1. Estructura del Schema

El schema sigue el estándar **schema.org** que define tipos de datos estructurados. Para productos usamos el tipo `Product`:

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Premium Wireless Headphones",
  "image": ["url1", "url2", ...],
  "description": "Descripción del producto...",
  "sku": "1",
  "category": "Tech",
  "brand": {
    "@type": "Brand",
    "name": "StyleHub"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "USD",
    "price": "299",
    "availability": "https://schema.org/InStock"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": 5,
    "reviewCount": 234
  }
}
```

### 2. Implementación en Next.js

En nuestro proyecto, el schema se genera en `src/app/products/[id]/page.tsx`:

```tsx
// 1. Función que construye el schema
function buildProductJsonLd(product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    // ... más propiedades
  };
}

// 2. Se genera el schema en el servidor (SSR)
export default async function ProductPage({ params }) {
  const product = getProductDetailById(id);
  const jsonLd = buildProductJsonLd(product);

  // 3. Se inserta en el HTML
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetail product={product} />
    </>
  );
}
```

### 3. Propiedades del Schema

#### Propiedades básicas:
- **`@context`**: Define el vocabulario (siempre `https://schema.org`)
- **`@type`**: Tipo de entidad (`Product` para productos)
- **`name`**: Nombre del producto
- **`description`**: Descripción del producto
- **`image`**: Array de URLs de imágenes
- **`sku`**: Código único del producto (SKU)

#### Brand (Marca):
```json
"brand": {
  "@type": "Brand",
  "name": "StyleHub"
}
```

#### Offers (Ofertas):
```json
"offers": {
  "@type": "Offer",
  "priceCurrency": "USD",        // Moneda
  "price": "299",                // Precio (string)
  "availability": "https://schema.org/InStock",  // Disponibilidad
  "url": "https://stylehub.com/products/1",      // URL del producto
  "itemCondition": "https://schema.org/NewCondition"  // Condición
}
```

**Valores de disponibilidad:**
- `https://schema.org/InStock` - En stock
- `https://schema.org/OutOfStock` - Sin stock
- `https://schema.org/PreOrder` - Pre-orden
- `https://schema.org/BackOrder` - Pedido pendiente

#### AggregateRating (Calificaciones):
```json
"aggregateRating": {
  "@type": "AggregateRating",
  "ratingValue": 5,        // Rating promedio (1-5)
  "reviewCount": 234,      // Número de reseñas
  "bestRating": 5,         // Mejor rating posible
  "worstRating": 1         // Peor rating posible
}
```

## Cómo se usa

### 1. Generación automática

El schema se genera automáticamente cuando un usuario visita una página de producto:

```
Usuario visita: /products/1
  ↓
Next.js ejecuta: ProductPage()
  ↓
Obtiene producto: getProductDetailById('1')
  ↓
Genera schema: buildProductJsonLd(product)
  ↓
Inyecta en HTML: <script type="application/ld+json">...</script>
  ↓
Google lee el schema y muestra rich snippets
```

### 2. Dónde aparece en el HTML

El schema aparece en el `<head>` o `<body>` de la página:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Premium Wireless Headphones</title>
    <!-- Metadata normal -->
  </head>
  <body>
    <!-- El schema puede ir aquí -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Premium Wireless Headphones",
      ...
    }
    </script>
    
    <!-- Contenido de la página -->
    <div>...</div>
  </body>
</html>
```

### 3. Validación

Puedes validar tu schema en:
- **Google Rich Results Test**: https://search.google.com/test/rich-results
- **Schema.org Validator**: https://validator.schema.org/

## Beneficios visibles

### Antes (sin schema):
```
Google Search Results:
┌─────────────────────────────┐
│ Premium Wireless Headphones │
│ stylehub.com/products/1     │
│ Descripción del producto...  │
└─────────────────────────────┘
```

### Después (con schema):
```
Google Search Results:
┌─────────────────────────────────────┐
│ ⭐⭐⭐⭐⭐ 5.0 (234)                  │
│ Premium Wireless Headphones         │
│ stylehub.com/products/1             │
│ $299 · En stock                     │
│ Descripción del producto...         │
└─────────────────────────────────────┘
```

## Mejores prácticas

1. **Siempre incluye propiedades requeridas**:
   - `name`, `description`, `image`, `offers`

2. **Usa URLs absolutas**:
   - ✅ `https://stylehub.com/products/1`
   - ❌ `/products/1`

3. **Precio como string**:
   - ✅ `"price": "299"`
   - ❌ `"price": 299`

4. **Múltiples imágenes**:
   - Incluye todas las imágenes del producto en el array

5. **Actualiza disponibilidad**:
   - Cambia `availability` cuando el stock cambie

## Schema adicional: Breadcrumbs

También podemos agregar breadcrumbs para mejor navegación:

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://stylehub.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Products",
      "item": "https://stylehub.com/products"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Premium Wireless Headphones",
      "item": "https://stylehub.com/products/1"
    }
  ]
}
```

## Archivos relacionados

- **Generación del schema**: `src/lib/schemas/jsonld.schema.ts`
- **Uso en página**: `src/app/products/[id]/page.tsx`
- **Validación de datos**: `src/lib/schemas/product.schema.ts`
- **Datos del producto**: `src/data/products-detail.json`

## Recursos adicionales

- [Schema.org Product](https://schema.org/Product)
- [Google Rich Results](https://developers.google.com/search/docs/appearance/structured-data)
- [JSON-LD Playground](https://json-ld.org/playground/)

