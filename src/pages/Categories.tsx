import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Package, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { categories } from '../data/mockData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Categories() {
  const { state } = useApp();

  const getCategoryProductCount = (categorySlug: string) => {
    return state.products.filter(product => product.category === categorySlug).length;
  };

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
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="space-y-4">
          <h1 className="text-4xl lg:text-5xl font-bold">
            Explora nuestras{' '}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              categorías
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Encuentra exactamente lo que buscas navegando por nuestras categorías cuidadosamente seleccionadas
          </p>
          <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Package className="w-4 h-4" />
              <span>{state.products.length} productos totales</span>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>{categories.length} categorías</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Categories Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
      >
        {categories.map((category, index) => {
          const productCount = getCategoryProductCount(category.slug);
          const categoryProducts = state.products.filter(p => p.category === category.slug);
          const avgPrice = categoryProducts.length > 0 
            ? Math.round(categoryProducts.reduce((sum, p) => sum + p.price, 0) / categoryProducts.length)
            : 0;

          return (
            <motion.div key={category.id} variants={itemVariants}>
              <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-card to-muted/20">
                <div className="relative">
                  {/* Category Image */}
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-white/90 text-black backdrop-blur-sm">
                        {productCount} productos
                      </Badge>
                    </div>

                    {/* Category Info Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                      <p className="text-sm opacity-90">
                        Desde ${avgPrice > 0 ? avgPrice.toLocaleString() : 'N/A'}
                      </p>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {/* Featured Products Preview */}
                      <div>
                        <h4 className="font-semibold mb-3">Productos destacados</h4>
                        <div className="space-y-2">
                          {categoryProducts.slice(0, 3).map((product) => (
                            <div key={product.id} className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground truncate flex-1">
                                {product.name}
                              </span>
                              <span className="font-medium ml-2">
                                ${product.price.toLocaleString()}
                              </span>
                            </div>
                          ))}
                          {categoryProducts.length > 3 && (
                            <p className="text-xs text-muted-foreground">
                              +{categoryProducts.length - 3} productos más
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Action Button */}
                      <Link to={`/shop?category=${category.slug}`} className="block">
                        <Button className="w-full group/btn">
                          Explorar {category.name}
                          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-8 mb-16"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">¿Por qué elegir ModernStore?</h2>
          <p className="text-muted-foreground">
            Ofrecemos la mejor selección de productos en cada categoría
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-purple-600">500+</div>
            <div className="text-sm text-muted-foreground">Productos únicos</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-pink-600">4.9</div>
            <div className="text-sm text-muted-foreground">Rating promedio</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-blue-600">24h</div>
            <div className="text-sm text-muted-foreground">Envío express</div>
          </div>
        </div>
      </motion.div>

      {/* All Products CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <div className="space-y-4">
          <h3 className="text-2xl font-bold">¿No encuentras lo que buscas?</h3>
          <p className="text-muted-foreground">
            Explora todos nuestros productos o usa nuestro buscador avanzado
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-4">
            <Link to="/shop">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                Ver todos los productos
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/shop">
              <Button variant="outline" size="lg">
                Búsqueda avanzada
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}