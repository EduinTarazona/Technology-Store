import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, Star, TrendingUp, Shield, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { categories } from '../data/mockData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Home() {
  const { state } = useApp();
  
  const featuredProducts = state.products.filter(product => product.featured);
  const heroProduct = featuredProducts[0];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="container mx-auto px-4 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                  Producto destacado
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Descubre la{' '}
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    nueva generación
                  </span>{' '}
                  de tecnología
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Encuentra los productos más innovadores con el mejor diseño y calidad premium. 
                  Envío gratis en pedidos superiores a $500.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/shop">
                  <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                    Explorar tienda
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                {heroProduct && (
                  <Link to={`/product/${heroProduct.id}`}>
                    <Button size="lg" variant="outline" className="w-full sm:w-auto">
                      Ver {heroProduct.name}
                    </Button>
                  </Link>
                )}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t">
                <div className="text-center">
                  <div className="text-2xl font-bold">50k+</div>
                  <div className="text-sm text-muted-foreground">Clientes felices</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">4.9</div>
                  <div className="text-sm text-muted-foreground">Rating promedio</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">24h</div>
                  <div className="text-sm text-muted-foreground">Envío express</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {heroProduct && (
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl transform rotate-3"></div>
                  <div className="relative bg-card rounded-3xl p-8 shadow-2xl">
                    <div className="aspect-square overflow-hidden rounded-2xl bg-muted">
                      <ImageWithFallback
                        src={heroProduct.image}
                        alt={heroProduct.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="mt-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-semibold">{heroProduct.name}</h3>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm">{heroProduct.rating}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold">${heroProduct.price.toLocaleString()}</span>
                        {heroProduct.originalPrice && (
                          <span className="text-lg text-muted-foreground line-through">
                            ${heroProduct.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            <motion.div variants={itemVariants} className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Envío gratis</h3>
              <p className="text-muted-foreground">
                Envío gratuito en pedidos superiores a $500. Entrega en 24-48 horas.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Compra segura</h3>
              <p className="text-muted-foreground">
                Protección total en tus compras con garantía de satisfacción.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Calidad premium</h3>
              <p className="text-muted-foreground">
                Solo vendemos productos de la más alta calidad y marcas reconocidas.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Explora nuestras categorías
            </h2>
            <p className="text-xl text-muted-foreground">
              Encuentra exactamente lo que buscas
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {categories.map((category, index) => (
              <motion.div key={category.id} variants={itemVariants}>
                <Link
                  to={`/shop?category=${category.slug}`}
                  className="group block"
                >
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-muted">
                    <ImageWithFallback
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors">
                      <div className="absolute bottom-6 left-6 text-white">
                        <h3 className="text-2xl font-bold">{category.name}</h3>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-12"
          >
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Productos destacados
              </h2>
              <p className="text-xl text-muted-foreground">
                Lo mejor de nuestra selección
              </p>
            </div>
            <Link to="/shop">
              <Button variant="outline" className="hidden sm:flex">
                Ver todos
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12 sm:hidden">
            <Link to="/shop">
              <Button>
                Ver todos los productos
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold">
                Mantente al día
              </h2>
              <p className="text-xl text-muted-foreground">
                Suscríbete y recibe las mejores ofertas y productos nuevos directamente en tu email
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Tu email"
                className="flex-1 px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                Suscribirse
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">
              No spam, solo las mejores ofertas y novedades
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}