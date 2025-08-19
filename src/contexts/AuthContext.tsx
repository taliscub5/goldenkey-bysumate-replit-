import React, { createContext, useContext, useEffect, useState } from 'react';
import { User as SupabaseUser } from '@supabase/supabase-js';
import { supabase } from '../../lib/supabase';
import { User } from '../types';

interface AuthContextType {
  user: SupabaseUser | null;
  userProfile: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ data: any; error: Error | null }>;
  signUp: (email: string, password: string, fullName: string, phone?: string, referredBy?: string | null) => Promise<{ data: any; error: Error | null }>;
  signOut: () => Promise<void>;
  signInWithGoogle: () => Promise<{ data: any; error: any }>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const initializeAuth = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('Error retrieving session:', error);
        } else if (session?.user && mounted) {
          console.log('Existing session found:', session.user.email);
          setUser(session.user);
          await fetchUserProfile(session.user.id);
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    initializeAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state change:', event, session?.user?.email);
        
        if (mounted) {
          setUser(session?.user ?? null);
          if (session?.user) {
            await fetchUserProfile(session.user.id);
          } else {
            setUserProfile(null);
          }
          setLoading(false);
        }
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const fetchUserProfile = async (userId: string) => {
    try {
      if (!userId) {
        throw new Error('User ID non valido');
      }

      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (error) {
        throw error;
      }

      if (!data) {
        await createUserProfile(userId);
        return;
      }

      setUserProfile(data);
    } catch (error) {
      console.error('Error in fetchUserProfile:', error);
    }
  };

  const createUserProfile = async (userId: string) => {
    try {
      if (!userId) {
        throw new Error('User ID non valido per la creazione del profilo');
      }

      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        throw new Error('Impossibile recuperare i dati utente');
      }
      
      const profileData = {
        id: userId,
        email: user.email?.toLowerCase() || '',
        full_name: user.user_metadata?.full_name?.trim() || 'Utente',
        user_type: 'private' as const,
        kyc_status: 'pending' as const,
        avatar_url: user.user_metadata?.avatar_url || null,
        created_at: new Date().toISOString()
      };

      const { data, error } = await supabase
        .from('users')
        .insert(profileData)
        .select()
        .single();

      if (error) {
        throw new Error(`Errore durante la creazione del profilo: ${error.message}`);
      }

      setUserProfile(data);
    } catch (error: any) {
      throw new Error(error.message || 'Errore durante la creazione del profilo utente');
    }
  };

  const refreshProfile = async () => {
    if (user) {
      await fetchUserProfile(user.id);
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      setLoading(true);
      
      if (!email || !password) {
        throw new Error('Email e password sono obbligatori');
      }

      // Check for demo credentials first - prioritize mock authentication  
      if (email.toLowerCase().includes('demo') || email.toLowerCase() === 'demo@goldenkey.com' || password === 'demo123') {
        console.log('🧪 Demo login detected - using mock authentication');
        
        // Simulate demo user data
        const mockUser = {
          id: '00000000-0000-0000-0000-000000000001',
          email: email.toLowerCase().includes('demo') ? email : 'demo@goldenkey.com',
          user_metadata: {
            full_name: 'Demo Utente VIP'
          }
        };
        
        // Set mock user and profile
        setUser(mockUser as any);
        setUserProfile({
          id: '00000000-0000-0000-0000-000000000001',
          email: email.toLowerCase().includes('demo') ? email : 'demo@goldenkey.com',
          full_name: 'Demo Utente VIP',
          user_type: 'vip',
          kyc_status: 'approved',
          vip_tier: 'platinum',
          phone: '+39 312 345 6789',
          created_at: new Date().toISOString()
        });
        
        return { data: { user: mockUser }, error: null };
      }

      // Check if Supabase is properly configured for non-demo logins
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
      
      if (!supabaseUrl || !supabaseAnonKey || 
          supabaseUrl === 'https://your-project.supabase.co' || 
          supabaseAnonKey === 'your-anon-key') {
        throw new Error('Supabase non è configurato. Clicca "Connect to Supabase" in alto a destra per configurare il database, oppure usa le credenziali demo (demo@goldenkey.com).');
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });
      
      if (error) {
        throw error;
      }
      
      return { data, error: null };
    } catch (error: any) {
      const errorMessage = error.message || 'Errore durante l\'accesso';
      return { 
        data: null, 
        error: new Error(errorMessage)
      };
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string, fullName: string, phone?: string, referredBy?: string | null) => {
    try {
      setLoading(true);

      if (!email || !password || !fullName) {
        throw new Error('Email, password e nome completo sono obbligatori');
      }

      if (password.length < 8) {
        throw new Error('La password deve essere di almeno 8 caratteri');
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error('Formato email non valido');
      }
      
      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            phone: phone?.trim(),
            referred_by: referredBy,
          },
        },
      });

      if (error) {
        throw error;
      }
      
      return { data, error: null };
    } catch (error: any) {
      const errorMessage = error.message || 'Errore durante la registrazione';
      return { 
        data: null, 
        error: new Error(errorMessage)
      };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (error: any) {
      console.error('Logout error:', error);
      throw error;
    }
  };

  const signInWithGoogle = async () => {
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/dashboard`
        }
      });
      
      return { data, error };
    } catch (error: any) {
      console.error('Google login error:', error);
      return { data: null, error };
    }
  };

  const value = {
    user,
    userProfile,
    loading,
    signIn,
    signUp,
    signOut,
    signInWithGoogle,
    refreshProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};