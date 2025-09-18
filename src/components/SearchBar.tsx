import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Clock, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDebounce } from '../hooks/useDebounce';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SearchBarProps {
  className?: string;
  autoFocus?: boolean;
  onSearch?: (query: string) => void;
}

export function SearchBar({ className = '', autoFocus = false, onSearch }: SearchBarProps) {
  const { state, dispatch } = useApp();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'iPhone 15',
    'AirPods Pro',
    'MacBook',
  ]);
  
  const debouncedQuery = useDebounce(query, 300);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Filter products based on search query
  const searchResults = debouncedQuery
    ? state.products.filter(product =>
        product.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(debouncedQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const trendingSearches = [
    'iPhone 15 Pro',
    'AirPods Pro Max',
    'MacBook Pro M3',
    'Apple Watch',
  ];

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (searchTerm: string) => {
    if (!searchTerm.trim()) return;

    // Add to recent searches
    const updatedRecent = [searchTerm, ...recentSearches.filter(s => s !== searchTerm)].slice(0, 5);
    setRecentSearches(updatedRecent);

    // Update global search
    dispatch({ type: 'SET_FILTERS', payload: { searchQuery: searchTerm } });

    // Callback for parent component
    onSearch?.(searchTerm);

    // Navigate to shop if not already there
    if (window.location.pathname !== '/shop') {
      window.location.href = `/shop?search=${encodeURIComponent(searchTerm)}`;
    }

    setIsOpen(false);
    setQuery('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setIsOpen(value.length > 0 || isOpen);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch(query);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  const clearSearch = () => {
    setQuery('');
    setIsOpen(false);
    inputRef.current?.focus();
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          ref={inputRef}
          type="text"
          placeholder="Buscar productos..."
          value={query}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          className="pl-10 pr-10 bg-muted/50 border-0 focus:bg-background transition-colors"
        />
        {query && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={clearSearch}
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Search Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 z-50"
          >
            <Card className="border shadow-lg max-h-96 overflow-y-auto">
              <div className="p-4">
                {/* Search Results */}
                {debouncedQuery && searchResults.length > 0 && (
                  <div className="space-y-3 mb-6">
                    <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                      Resultados
                    </h3>
                    <div className="space-y-2">
                      {searchResults.map((product) => (
                        <motion.button
                          key={product.id}
                          whileHover={{ backgroundColor: 'var(--color-muted)' }}
                          onClick={() => window.location.href = `/product/${product.id}`}
                          className="w-full flex items-center space-x-3 p-2 rounded-lg text-left transition-colors"
                        >
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted shrink-0">
                            <ImageWithFallback
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium truncate">{product.name}</p>
                            <p className="text-sm text-muted-foreground capitalize">
                              {product.category}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">${product.price.toLocaleString()}</p>
                            {product.originalPrice && (
                              <p className="text-xs text-muted-foreground line-through">
                                ${product.originalPrice.toLocaleString()}
                              </p>
                            )}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                    {searchResults.length === 5 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSearch(debouncedQuery)}
                        className="w-full"
                      >
                        Ver todos los resultados para "{debouncedQuery}"
                      </Button>
                    )}
                  </div>
                )}

                {/* No Results */}
                {debouncedQuery && searchResults.length === 0 && (
                  <div className="text-center py-6">
                    <div className="text-4xl mb-2">🔍</div>
                    <p className="text-muted-foreground">
                      No se encontraron resultados para "{debouncedQuery}"
                    </p>
                  </div>
                )}

                {/* Recent Searches */}
                {!debouncedQuery && recentSearches.length > 0 && (
                  <div className="space-y-3 mb-6">
                    <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      Búsquedas recientes
                    </h3>
                    <div className="space-y-1">
                      {recentSearches.map((search, index) => (
                        <motion.button
                          key={index}
                          whileHover={{ backgroundColor: 'var(--color-muted)' }}
                          onClick={() => handleSearch(search)}
                          className="w-full flex items-center justify-between p-2 rounded-lg text-left transition-colors"
                        >
                          <span>{search}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              setRecentSearches(prev => prev.filter((_, i) => i !== index));
                            }}
                            className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Trending Searches */}
                {!debouncedQuery && (
                  <div className="space-y-3">
                    <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide flex items-center">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Tendencias
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {trendingSearches.map((trend, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                          onClick={() => handleSearch(trend)}
                        >
                          {trend}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}