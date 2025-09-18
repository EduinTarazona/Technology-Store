import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Product, CartItem, User, FilterState } from '../types';
import { mockProducts } from '../data/mockData';

interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  
  // Products
  products: Product[];
  filteredProducts: Product[];
  
  // Cart
  cartItems: CartItem[];
  cartTotal: number;
  cartCount: number;
  
  // UI
  isLoading: boolean;
  darkMode: boolean;
  
  // Filters
  filters: FilterState;
}

type AppAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_PRODUCTS'; payload: Product[] }
  | { type: 'ADD_TO_CART'; payload: { product: Product; quantity: number; selectedColor?: string; selectedSize?: string } }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_CART_ITEM'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'SET_FILTERS'; payload: Partial<FilterState> }
  | { type: 'FILTER_PRODUCTS' };

const initialState: AppState = {
  user: null,
  isAuthenticated: false,
  products: mockProducts,
  filteredProducts: mockProducts,
  cartItems: [],
  cartTotal: 0,
  cartCount: 0,
  isLoading: false,
  darkMode: false,
  filters: {
    category: '',
    priceRange: [0, 3000],
    sortBy: 'name',
    searchQuery: '',
  },
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload,
      };

    case 'SET_PRODUCTS':
      return {
        ...state,
        products: action.payload,
        filteredProducts: action.payload,
      };

    case 'ADD_TO_CART': {
      const existingItemIndex = state.cartItems.findIndex(
        item => 
          item.product.id === action.payload.product.id &&
          item.selectedColor === action.payload.selectedColor &&
          item.selectedSize === action.payload.selectedSize
      );

      let newCartItems;
      if (existingItemIndex >= 0) {
        newCartItems = state.cartItems.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        );
      } else {
        newCartItems = [
          ...state.cartItems,
          {
            product: action.payload.product,
            quantity: action.payload.quantity,
            selectedColor: action.payload.selectedColor,
            selectedSize: action.payload.selectedSize,
          },
        ];
      }

      const newTotal = newCartItems.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
      );
      const newCount = newCartItems.reduce((count, item) => count + item.quantity, 0);

      return {
        ...state,
        cartItems: newCartItems,
        cartTotal: newTotal,
        cartCount: newCount,
      };
    }

    case 'REMOVE_FROM_CART': {
      const newCartItems = state.cartItems.filter(item => item.product.id !== action.payload);
      const newTotal = newCartItems.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
      );
      const newCount = newCartItems.reduce((count, item) => count + item.quantity, 0);

      return {
        ...state,
        cartItems: newCartItems,
        cartTotal: newTotal,
        cartCount: newCount,
      };
    }

    case 'UPDATE_CART_ITEM': {
      const newCartItems = state.cartItems.map(item =>
        item.product.id === action.payload.productId
          ? { ...item, quantity: action.payload.quantity }
          : item
      ).filter(item => item.quantity > 0);

      const newTotal = newCartItems.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
      );
      const newCount = newCartItems.reduce((count, item) => count + item.quantity, 0);

      return {
        ...state,
        cartItems: newCartItems,
        cartTotal: newTotal,
        cartCount: newCount,
      };
    }

    case 'CLEAR_CART':
      return {
        ...state,
        cartItems: [],
        cartTotal: 0,
        cartCount: 0,
      };

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };

    case 'TOGGLE_DARK_MODE':
      return {
        ...state,
        darkMode: !state.darkMode,
      };

    case 'SET_FILTERS':
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };

    case 'FILTER_PRODUCTS': {
      let filtered = [...state.products];

      // Filter by category
      if (state.filters.category && state.filters.category !== '') {
        filtered = filtered.filter(product => product.category === state.filters.category);
      }

      // Filter by search query
      if (state.filters.searchQuery) {
        filtered = filtered.filter(product =>
          product.name.toLowerCase().includes(state.filters.searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(state.filters.searchQuery.toLowerCase())
        );
      }

      // Filter by price range
      filtered = filtered.filter(
        product =>
          product.price >= state.filters.priceRange[0] &&
          product.price <= state.filters.priceRange[1]
      );

      // Sort products
      switch (state.filters.sortBy) {
        case 'price-low':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          filtered.sort((a, b) => b.rating - a.rating);
          break;
        case 'name':
        default:
          filtered.sort((a, b) => a.name.localeCompare(b.name));
      }

      return {
        ...state,
        filteredProducts: filtered,
      };
    }

    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}>({
  state: initialState,
  dispatch: () => {},
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      const cartItems = JSON.parse(savedCart);
      cartItems.forEach((item: CartItem) => {
        dispatch({
          type: 'ADD_TO_CART',
          payload: {
            product: item.product,
            quantity: item.quantity,
            selectedColor: item.selectedColor,
            selectedSize: item.selectedSize,
          },
        });
      });
    }

    // Load dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode === 'true') {
      dispatch({ type: 'TOGGLE_DARK_MODE' });
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Save cart to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.cartItems));
  }, [state.cartItems]);

  // Update dark mode class when it changes
  useEffect(() => {
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [state.darkMode]);

  // Filter products when filters change
  useEffect(() => {
    dispatch({ type: 'FILTER_PRODUCTS' });
  }, [state.filters, state.products]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}