import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

export function ProductCard({ product, featured = false }: ProductCardProps) {
  const { dispatch } = useApp();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    dispatch({
      type: 'ADD_TO_CART',
      payload: {
        product,
        quantity: 1,
      },
    });
    
    toast.success(`${product.name} agregado al carrito`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toast.success(`${product.name} agregado a favoritos`);
  };

  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`group relative ${featured ? 'col-span-2 row-span-2' : ''}`}
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative overflow-hidden rounded-2xl bg-card border shadow-sm hover:shadow-lg transition-all duration-300">
          {/* Image */}
          <div className={`relative overflow-hidden ${featured ? 'h-80' : 'h-64'} bg-muted`}>
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            
            {/* Overlay with actions */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Button
                  size="sm"
                  onClick={handleAddToCart}
                  className="rounded-full"
                >
                  <ShoppingCart className="w-4 h-4 mr-1" />
                  Agregar
                </Button>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={handleWishlist}
                  className="rounded-full"
                >
                  <Heart className="w-4 h-4" />
                </Button>
              </motion.div>
            </div>

            {/* Badges */}
            <div className="absolute top-3 left-3 space-y-2">
              {product.featured && (
                <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                  Destacado
                </Badge>
              )}
              {discountPercentage > 0 && (
                <Badge variant="destructive">
                  -{discountPercentage}%
                </Badge>
              )}
              {!product.inStock && (
                <Badge variant="secondary">
                  Agotado
                </Badge>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <div className="space-y-2">
              {/* Category */}
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                {product.category}
              </p>

              {/* Title */}
              <h3 className={`font-medium line-clamp-2 ${featured ? 'text-lg' : 'text-base'}`}>
                {product.name}
              </h3>

              {/* Rating */}
              <div className="flex items-center space-x-1">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-muted-foreground'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">
                  {product.rating} ({product.reviews})
                </span>
              </div>

              {/* Description - only on featured cards */}
              {featured && (
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {product.description}
                </p>
              )}

              {/* Price */}
              <div className="flex items-center space-x-2">
                <span className={`font-semibold ${featured ? 'text-lg' : 'text-base'}`}>
                  ${product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    ${product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>

              {/* Colors preview */}
              {product.colors && product.colors.length > 0 && (
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-muted-foreground">Colores:</span>
                  <div className="flex space-x-1">
                    {product.colors.slice(0, 3).map((color, index) => (
                      <div
                        key={index}
                        className="w-3 h-3 rounded-full border border-border"
                        style={{
                          backgroundColor: color.toLowerCase().includes('negro') ? '#000' :
                                         color.toLowerCase().includes('blanco') ? '#fff' :
                                         color.toLowerCase().includes('azul') ? '#3b82f6' :
                                         color.toLowerCase().includes('rojo') ? '#ef4444' :
                                         color.toLowerCase().includes('verde') ? '#22c55e' :
                                         color.toLowerCase().includes('rosa') ? '#ec4899' :
                                         color.toLowerCase().includes('gris') ? '#6b7280' :
                                         '#8b5cf6'
                        }}
                      />
                    ))}
                    {product.colors.length > 3 && (
                      <span className="text-xs text-muted-foreground">
                        +{product.colors.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}