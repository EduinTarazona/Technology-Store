# 🛍️ ModernStore - E-commerce Moderno

Un e-commerce moderno y completamente funcional construido con las mejores tecnologías del ecosistema React. Diseñado con un enfoque minimalista tipo Apple/Shopify, completamente responsive y optimizado para portafolio.

![ModernStore Preview](https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2340&auto=format&fit=crop)

## ✨ Características principales

### 🎨 Diseño y UX
- **Diseño minimalista** inspirado en Apple y Shopify
- **Tema claro/oscuro** con transiciones suaves
- **Completamente responsive** (mobile-first)
- **Animaciones sutiles** con Motion (Framer Motion)
- **Tipografía moderna** y jerarquía visual clara
- **Gradientes suaves** y botones redondeados

### 🛒 Funcionalidades de e-commerce
- **Página principal** con hero, productos destacados y categorías
- **Catálogo de productos** con 28 productos en 5 categorías
- **Filtros avanzados** por categoría, precio, popularidad
- **Búsqueda en tiempo real** con autocompletado
- **Carrito de compras** con persistencia local
- **Checkout completo** con validación de formularios
- **Gestión de productos** con colores y tallas
- **Sistema de reviews** y calificaciones

### 🔧 Tecnología y arquitectura
- **React 18** con TypeScript para type safety
- **Vite** para desarrollo rápido y builds optimizados
- **TailwindCSS 4.0** para estilos utilitarios
- **Motion** para animaciones fluidas
- **React Router DOM** para navegación SPA
- **React Hook Form** para validación de formularios
- **Zustand** para estado global simplificado
- **Componentes shadcn/ui** para UI consistente

## 🚀 Inicio rápido

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Instalación

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/modernstore-ecommerce.git
   cd modernstore-ecommerce
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   # o
   yarn install
   ```

3. **Inicia el servidor de desarrollo**
   ```bash
   npm run dev
   # o
   yarn dev
   ```

4. **Abre en el navegador**
   ```
   http://localhost:3000
   ```

## 📦 Scripts disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Preview de la build de producción
- `npm run lint` - Ejecuta el linter
- `npm run type-check` - Verifica tipos de TypeScript

## 🏗️ Estructura del proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── ui/             # Componentes base (shadcn/ui)
│   ├── Navbar.tsx      # Navegación principal
│   ├── ProductCard.tsx # Tarjeta de producto
│   └── ...
├── pages/              # Páginas principales
│   ├── Home.tsx        # Página de inicio
│   ├── Shop.tsx        # Catálogo de productos
│   ├── ProductDetail.tsx # Detalle de producto
│   ├── Cart.tsx        # Carrito de compras
│   └── Checkout.tsx    # Proceso de compra
├── context/            # Estado global
│   └── AppContext.tsx  # Context principal
├── data/               # Datos mock
│   └── mockData.ts     # Productos y categorías
├── types/              # Definiciones TypeScript
│   └── index.ts        # Tipos principales
├── lib/                # Utilidades
│   ├── utils.ts        # Funciones auxiliares
│   ├── stripe.ts       # Configuración Stripe
│   └── supabase.ts     # Configuración Supabase
└── styles/
    └── globals.css     # Estilos globales y variables CSS
```

## 🎯 Funcionalidades destacadas

### 🏠 Página principal
- Hero section con producto destacado
- Sección de características del servicio
- Grid de categorías con efectos hover
- Carrusel de productos destacados
- Newsletter con validación

### 🛍️ Tienda
- Grid/lista responsive de productos
- Filtros por categoría, precio y rating
- Ordenamiento múltiple (precio, nombre, rating)
- Búsqueda instantánea
- Paginación automática
- Estados de carga y error

### 📱 Detalle de producto
- Galería de imágenes con zoom
- Selector de colores y tallas
- Reviews y calificaciones
- Productos relacionados
- Botón de agregar al carrito con animación

### 🛒 Carrito y checkout
- Carrito lateral deslizable
- Modificación de cantidades
- Cálculo automático de totales
- Checkout con validación completa
- Integración con Stripe (simulada)
- Confirmación de pedido

## 🌐 Deploy en Vercel

1. **Conecta tu repositorio**
   - Fork este repositorio
   - Conecta con Vercel desde tu dashboard

2. **Configuración automática**
   - Vercel detectará automáticamente que es un proyecto Vite
   - Las configuraciones están en `vercel.json`

3. **Variables de entorno** (opcional)
   ```bash
   VITE_STRIPE_PUBLIC_KEY=tu_stripe_public_key
   VITE_SUPABASE_URL=tu_supabase_url
   VITE_SUPABASE_ANON_KEY=tu_supabase_anon_key
   ```

4. **Deploy**
   - Push a main para deploy automático
   - O deploy manual desde Vercel dashboard

## 🔮 Funcionalidades futuras

- [ ] Autenticación con Supabase
- [ ] Base de datos real para productos
- [ ] Panel de administración
- [ ] Sistema de wishlists
- [ ] Recomendaciones personalizadas
- [ ] Multi-idioma (i18n)
- [ ] PWA con offline support
- [ ] Integración con Analytics

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para cambios importantes:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 🙏 Agradecimientos

- [React](https://reactjs.org/) por el framework
- [TailwindCSS](https://tailwindcss.com/) por los estilos
- [Motion](https://motion.dev/) por las animaciones
- [shadcn/ui](https://ui.shadcn.com/) por los componentes
- [Lucide](https://lucide.dev/) por los iconos
- [Unsplash](https://unsplash.com/) por las imágenes

## 📧 Contacto

**Tu Nombre** - [@tu_twitter](https://twitter.com/tu_twitter) - tu.email@example.com

**Link del proyecto:** [https://github.com/tu-usuario/modernstore-ecommerce](https://github.com/tu-usuario/modernstore-ecommerce)

**Demo en vivo:** [https://modernstore-ecommerce.vercel.app](https://modernstore-ecommerce.vercel.app)

---

⭐ **¡No olvides dar una estrella si te gustó el proyecto!** ⭐