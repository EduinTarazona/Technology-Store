import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos para la base de datos
export interface Profile {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  items: any[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shipping_address: any;
  payment_intent_id?: string;
  created_at: string;
  updated_at: string;
}

// Funciones de autenticación
export const signUp = async (email: string, password: string, fullName: string) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      }
    }
  });
  
  if (error) throw error;
  return data;
};

export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  
  if (error) throw error;
  return data;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
};

// Funciones para órdenes
export const createOrder = async (orderData: Omit<Order, 'id' | 'created_at' | 'updated_at'>) => {
  const { data, error } = await supabase
    .from('orders')
    .insert([orderData])
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const getUserOrders = async (userId: string) => {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
};

// Mock functions para desarrollo sin Supabase configurado
export const mockAuth = {
  signUp: async (email: string, password: string, fullName: string) => {
    const mockUser = {
      id: `mock_user_${Date.now()}`,
      email,
      user_metadata: { full_name: fullName },
      created_at: new Date().toISOString(),
    };
    localStorage.setItem('mockUser', JSON.stringify(mockUser));
    return { user: mockUser };
  },
  
  signIn: async (email: string, password: string) => {
    const mockUser = {
      id: `mock_user_${Date.now()}`,
      email,
      user_metadata: { full_name: 'Usuario Demo' },
      created_at: new Date().toISOString(),
    };
    localStorage.setItem('mockUser', JSON.stringify(mockUser));
    return { user: mockUser };
  },
  
  signOut: async () => {
    localStorage.removeItem('mockUser');
  },
  
  getCurrentUser: async () => {
    const stored = localStorage.getItem('mockUser');
    return stored ? JSON.parse(stored) : null;
  }
};