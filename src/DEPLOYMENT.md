# 🚀 Guía de Deployment - ModernStore

Esta guía te ayudará a desplegar ModernStore en diferentes plataformas y configurar las integraciones necesarias.

## 📋 Pre-requisitos

- Cuenta en [Vercel](https://vercel.com)
- Cuenta en [Stripe](https://stripe.com) (opcional)
- Cuenta en [Supabase](https://supabase.com) (opcional)
- Repositorio en GitHub

## 🔧 Configuración de Variables de Entorno

### Variables opcionales para funcionalidades completas:

```bash
# Stripe (para pagos reales)
VITE_STRIPE_PUBLIC_KEY=pk_test_tu_clave_publica_stripe

# Supabase (para autenticación y base de datos)
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu_clave_anonima_supabase
```

## 🌟 Deploy en Vercel (Recomendado)

### Método 1: Deploy directo desde GitHub

1. **Fork el repositorio**
   ```bash
   # Clona tu fork
   git clone https://github.com/tu-usuario/modernstore-ecommerce.git
   cd modernstore-ecommerce
   ```

2. **Conecta con Vercel**
   - Ve a [vercel.com](https://vercel.com)
   - Click en "New Project"
   - Conecta tu repositorio de GitHub
   - Vercel detectará automáticamente que es un proyecto Vite

3. **Configura las variables** (opcional)
   - En el dashboard de Vercel, ve a Settings > Environment Variables
   - Agrega las variables de entorno si las necesitas

4. **Deploy**
   - Click en "Deploy"
   - El proyecto estará disponible en una URL como `https://tu-proyecto.vercel.app`

### Método 2: Deploy desde CLI

```bash
# Instala Vercel CLI
npm i -g vercel

# Desde la carpeta del proyecto
vercel

# Sigue las instrucciones en pantalla
```

## 🏗️ Deploy en Netlify

1. **Build settings**
   - Build command: `npm run build`
   - Publish directory: `dist`

2. **Deploy**
   ```bash
   # Instala Netlify CLI
   npm install -g netlify-cli

   # Build del proyecto
   npm run build

   # Deploy
   netlify deploy --prod --dir=dist
   ```

## 🌐 Deploy en GitHub Pages

```bash
# Instala gh-pages
npm install --save-dev gh-pages

# Agrega scripts en package.json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}

# Deploy
npm run deploy
```

## 🔑 Configuración de Stripe

### 1. Crear cuenta en Stripe
- Ve a [stripe.com](https://stripe.com)
- Crea una cuenta y verifica tu email

### 2. Obtener claves API
- En tu dashboard de Stripe, ve a "Developers > API keys"
- Copia tu "Publishable key" (empieza con `pk_test_`)

### 3. Configurar webhook (para funcionalidad completa)
```bash
# URL del webhook en producción
https://tu-dominio.com/api/stripe/webhook

# Eventos a escuchar:
- checkout.session.completed
- payment_intent.succeeded
```

## 💾 Configuración de Supabase

### 1. Crear proyecto
- Ve a [supabase.com](https://supabase.com)
- Crea un nuevo proyecto

### 2. Configurar base de datos
```sql
-- Tabla de profiles (extiende auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (id)
);

-- Tabla de orders
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  items JSONB NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending',
  shipping_address JSONB,
  payment_intent_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS (Row Level Security)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Políticas
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view own orders" ON orders
  FOR SELECT USING (auth.uid() = user_id);
```

### 3. Obtener credenciales
- En Settings > API, copia:
  - Project URL
  - anon/public key

## 🔍 Testing del Deploy

### Checklist de funcionalidades:

- [ ] Página principal carga correctamente
- [ ] Navegación entre páginas funciona
- [ ] Filtros y búsqueda operativos
- [ ] Carrito de compras funciona
- [ ] Formulario de checkout valida
- [ ] Tema claro/oscuro cambia
- [ ] Responsive en móviles
- [ ] Imágenes cargan correctamente
- [ ] Performance > 90 en Lighthouse

### Herramientas de testing:

```bash
# Lighthouse CI
npm install -g @lhci/cli
lhci autorun --upload.target=temporary-public-storage

# Test de accesibilidad
npm install -g axe-cli
axe https://tu-dominio.com

# Performance
npm install -g web-vitals-cli
vitals https://tu-dominio.com
```

## 🐛 Troubleshooting

### Error: "Failed to load resource"
- Verifica que todas las imágenes de Unsplash sean accesibles
- Revisa la configuración de CORS si usas APIs externas

### Error: "Environment variable not found"
- Asegúrate de que las variables empiecen con `VITE_`
- Reinicia el servidor después de agregar variables

### Error de build en Vercel
```bash
# Limpia cache y reinstala
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Imágenes no cargan en producción
- Verifica que las URLs de Unsplash sean HTTPS
- Usa el componente ImageWithFallback para mejor manejo de errores

## 📊 Monitoreo y Analytics

### Vercel Analytics
```bash
# Agrega a tu proyecto
npm install @vercel/analytics

# En main.tsx
import { Analytics } from '@vercel/analytics/react'

// En el component App
<Analytics />
```

### Google Analytics 4
```html
<!-- En index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🚀 Optimizaciones Post-Deploy

### Performance
- [ ] Habilitar compresión Gzip/Brotli
- [ ] Configurar CDN para imágenes
- [ ] Implementar lazy loading
- [ ] Optimizar bundle size

### SEO
- [ ] Configurar sitemap.xml
- [ ] Agregar robots.txt
- [ ] Implementar structured data
- [ ] Optimizar meta tags por página

### Seguridad
- [ ] Configurar HTTPS
- [ ] Headers de seguridad
- [ ] CSP (Content Security Policy)
- [ ] Rate limiting en APIs

---

¿Necesitas ayuda con algún paso específico? ¡Contacta al equipo de desarrollo!