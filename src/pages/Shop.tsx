import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Filter, Grid, List, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Slider } from '../components/ui/slider';
import { Checkbox } from '../components/ui/checkbox';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../components/ui/sheet';
import { Badge } from '../components/ui/badge';
import { categories } from '../data/mockData';

export function Shop() {
  const { state, dispatch } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  // Initialize filters from URL params
  useEffect(() => {
    const category = searchParams.get('category') || '';
    const search = searchParams.get('search') || '';
    
    dispatch({
      type: 'SET_FILTERS',
      payload: {
        category,
        searchQuery: search,
      },
    });
  }, [searchParams, dispatch]);

  const handleCategoryFilter = (category: string) => {
    dispatch({ type: 'SET_FILTERS', payload: { category } });
    
    const newParams = new URLSearchParams(searchParams);
    if (category) {
      newParams.set('category', category);
    } else {
      newParams.delete('category');
    }
    setSearchParams(newParams);
  };

  const handlePriceRangeChange = (range: number[]) => {
    dispatch({ type: 'SET_FILTERS', payload: { priceRange: range as [number, number] } });
  };

  const handleSortChange = (sortBy: string) => {
    dispatch({ type: 'SET_FILTERS', payload: { sortBy: sortBy as any } });
  };

  const clearFilters = () => {
    dispatch({
      type: 'SET_FILTERS',
      payload: {
        category: '',
        priceRange: [0, 3000],
        sortBy: 'name',
        searchQuery: '',
      },
    });
    setSearchParams({});
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Category Filter */}
      <div>
        <h3 className="font-semibold mb-4">Categorías</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="all-categories"
              checked={state.filters.category === ''}
              onCheckedChange={() => handleCategoryFilter('')}
            />
            <label htmlFor="all-categories" className="text-sm">
              Todas las categorías
            </label>
          </div>
          {categories.map((category) => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox
                id={category.slug}
                checked={state.filters.category === category.slug}
                onCheckedChange={() => handleCategoryFilter(category.slug)}
              />
              <label htmlFor={category.slug} className="text-sm capitalize">
                {category.name}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div>
        <h3 className="font-semibold mb-4">Rango de precio</h3>
        <div className="space-y-4">
          <Slider
            value={state.filters.priceRange}
            onValueChange={handlePriceRangeChange}
            max={3000}
            min={0}
            step={50}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>${state.filters.priceRange[0]}</span>
            <span>${state.filters.priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Clear Filters */}
      <Button variant="outline" onClick={clearFilters} className="w-full">
        Limpiar filtros
      </Button>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h1 className="text-3xl lg:text-4xl font-bold">Tienda</h1>
          {state.filters.searchQuery && (
            <p className="text-muted-foreground">
              Resultados para: <span className="font-semibold">"{state.filters.searchQuery}"</span>
            </p>
          )}
          {state.filters.category && (
            <div className="flex items-center space-x-2">
              <span className="text-muted-foreground">Categoría:</span>
              <Badge variant="secondary" className="capitalize">
                {categories.find(c => c.slug === state.filters.category)?.name || state.filters.category}
              </Badge>
            </div>
          )}
        </motion.div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Desktop Filters Sidebar */}
        <div className="hidden lg:block lg:w-64 shrink-0">
          <div className="sticky top-24 bg-card border rounded-lg p-6">
            <div className="flex items-center space-x-2 mb-6">
              <Filter className="w-4 h-4" />
              <h2 className="font-semibold">Filtros</h2>
            </div>
            <FilterContent />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
            <div className="flex items-center space-x-4">
              {/* Mobile Filter Button */}
              <Sheet open={showFilters} onOpenChange={setShowFilters}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="lg:hidden">
                    <SlidersHorizontal className="w-4 h-4 mr-2" />
                    Filtros
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80">
                  <SheetHeader>
                    <SheetTitle className="flex items-center space-x-2">
                      <Filter className="w-4 h-4" />
                      <span>Filtros</span>
                    </SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <FilterContent />
                  </div>
                </SheetContent>
              </Sheet>

              {/* Results Count */}
              <span className="text-sm text-muted-foreground">
                {state.filteredProducts.length} productos encontrados
              </span>
            </div>

            <div className="flex items-center space-x-4">
              {/* Sort */}
              <Select value={state.filters.sortBy} onValueChange={handleSortChange}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Ordenar por" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Nombre A-Z</SelectItem>
                  <SelectItem value="price-low">Precio: Menor a mayor</SelectItem>
                  <SelectItem value="price-high">Precio: Mayor a menor</SelectItem>
                  <SelectItem value="rating">Mejor valorados</SelectItem>
                </SelectContent>
              </Select>

              {/* View Mode */}
              <div className="hidden sm:flex items-center space-x-1 border rounded-md p-1">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="px-2"
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="px-2"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Products Grid/List */}
          {state.filteredProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="space-y-4">
                <div className="text-6xl">🔍</div>
                <h3 className="text-xl font-semibold">No se encontraron productos</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  No hay productos que coincidan con tus filtros. Intenta ajustar tus criterios de búsqueda.
                </p>
                <Button onClick={clearFilters}>
                  Limpiar filtros
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                  : 'space-y-6'
              }
            >
              {state.filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}