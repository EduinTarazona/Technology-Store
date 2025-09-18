import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Plus, Minus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Separator } from '../components/ui/separator';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

export function Cart() {
  const { state, dispatch } = useApp();

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(productId);
      return;
    }

    dispatch({
      type: 'UPDATE_CART_ITEM',
      payload: { productId, quantity: newQuantity },
    });
  };

  const removeItem = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
    toast.success('Producto eliminado del carrito');
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
    toast.success('Carrito vaciado');
  };

  const shipping = state.cartTotal >= 500 ? 0 : 50;
  const total = state.cartTotal + shipping;

  if (state.cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6 max-w-md mx-auto"
        >
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto">
            <ShoppingBag className="w-12 h-12 text-muted-foreground" />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-2xl font-bold">Tu carrito está vacío</h1>
            <p className="text-muted-foreground">
              Parece que aún no has agregado ningún producto a tu carrito.
            </p>
          </div>

          <div className="space-y-4">
            <Link to="/shop">
              <Button size="lg" className="w-full">
                Explorar productos
              </Button>
            </Link>
            <Link to="/">
              <Button variant="outline" size="lg" className="w-full">
                Volver al inicio
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div className="flex items-center space-x-4">
          <Link to="/shop">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Seguir comprando
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Carrito de compras</h1>
            <p className="text-muted-foreground">
              {state.cartCount} {state.cartCount === 1 ? 'producto' : 'productos'} en tu carrito
            </p>
          </div>
        </div>

        {state.cartItems.length > 0 && (
          <Button variant="outline" onClick={clearCart}>
            <Trash2 className="w-4 h-4 mr-2" />
            Vaciar carrito
          </Button>
        )}
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {state.cartItems.map((item, index) => (
            <motion.div
              key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border rounded-lg p-6"
            >
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Product Image */}
                <div className="w-full sm:w-24 h-32 sm:h-24 rounded-lg overflow-hidden bg-muted shrink-0">
                  <ImageWithFallback
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <h3 className="font-semibold">{item.product.name}</h3>
                      <p className="text-sm text-muted-foreground capitalize">
                        {item.product.category}
                      </p>
                      {(item.selectedColor || item.selectedSize) && (
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                          {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                          {item.selectedSize && <span>Talla: {item.selectedSize}</span>}
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">${item.product.price.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">
                        ${(item.product.price * item.quantity).toLocaleString()} total
                      </div>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-12 text-center font-semibold">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeItem(item.product.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Eliminar
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1"
        >
          <div className="bg-card border rounded-lg p-6 sticky top-24">
            <h2 className="text-xl font-semibold mb-6">Resumen del pedido</h2>

            <div className="space-y-4">
              {/* Items Summary */}
              <div className="space-y-2">
                {state.cartItems.map((item) => (
                  <div 
                    key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                    className="flex justify-between text-sm"
                  >
                    <span className="text-muted-foreground">
                      {item.product.name} × {item.quantity}
                    </span>
                    <span>${(item.product.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <Separator />

              {/* Pricing */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${state.cartTotal.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Envío</span>
                  <span>
                    {shipping === 0 ? (
                      <span className="text-green-600 font-semibold">Gratis</span>
                    ) : (
                      `$${shipping}`
                    )}
                  </span>
                </div>

                {shipping > 0 && (
                  <p className="text-xs text-muted-foreground">
                    Envío gratis en pedidos superiores a $500
                  </p>
                )}
              </div>

              <Separator />

              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>${total.toLocaleString()}</span>
              </div>

              {/* Checkout Button */}
              <Link to="/checkout" className="block w-full">
                <Button size="lg" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                  Proceder al pago
                </Button>
              </Link>

              {/* Security Features */}
              <div className="space-y-3 pt-4 border-t">
                <div className="text-center text-sm text-muted-foreground">
                  <p>🔒 Pago 100% seguro</p>
                  <p>📦 Envío gratis desde $500</p>
                  <p>↩️ 30 días para devoluciones</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Continue Shopping Suggestion */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-12 text-center"
      >
        <div className="max-w-md mx-auto space-y-4">
          <h3 className="text-lg font-semibold">¿Necesitas algo más?</h3>
          <p className="text-muted-foreground text-sm">
            Explora nuestra tienda y descubre productos que podrían interesarte
          </p>
          <Link to="/shop">
            <Button variant="outline">
              Seguir comprando
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}