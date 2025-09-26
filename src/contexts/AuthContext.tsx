import React, { createContext, useState, useEffect, ReactNode } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { Session, User } from '@supabase/supabase-js'

interface UserProfile {
  fullName: string;
  role: 'Citizen' | 'Authority' | 'NGO';
  avatarUrl?: string;
}

interface AuthContextType {
  session: Session | null;
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  signInWithPassword: typeof supabase.auth.signInWithPassword;
  signUpWithPassword: typeof supabase.auth.signUp;
  signOut: typeof supabase.auth.signOut;
  sendPasswordResetEmail: typeof supabase.auth.resetPasswordForEmail;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session)
      const currentUser = session?.user ?? null
      setUser(currentUser)
      if (currentUser) {
        setProfile({
          fullName: currentUser.user_metadata?.full_name || 'Anonymous',
          role: currentUser.user_metadata?.role || 'Citizen',
        })
      } else {
        setProfile(null)
      }
      setLoading(false)
    })

    // Initial check
    const getInitialSession = async () => {
      const { data } = await supabase.auth.getSession();
      setSession(data.session);
      const currentUser = data.session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        setProfile({
          fullName: currentUser.user_metadata?.full_name || 'Anonymous',
          role: currentUser.user_metadata?.role || 'Citizen',
        });
      } else {
        setProfile(null);
      }
      setLoading(false);
    };

    getInitialSession();

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  const value = {
    session,
    user,
    profile,
    loading,
    signInWithPassword: supabase.auth.signInWithPassword,
    signUpWithPassword: supabase.auth.signUp,
    signOut: () => supabase.auth.signOut(),
    sendPasswordResetEmail: supabase.auth.resetPasswordForEmail,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
