import { createContext,useContext,useEffect,useState,type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
const AuthContext=createContext<{user:User|null;loading:boolean}>({user:null,loading:true});
export function AuthProvider({children}:{children:ReactNode}){const [user,setUser]=useState<User|null>(null);const [loading,setLoading]=useState(true);useEffect(()=>{let alive=true;const {data}=supabase.auth.onAuthStateChange((_event,session)=>{if(alive){setUser(session?.user??null);setLoading(false);}});supabase.auth.getUser().then(({data})=>{if(alive){setUser(data.user);setLoading(false);}});return()=>{alive=false;data.subscription.unsubscribe();};},[]);return <AuthContext.Provider value={{user,loading}}>{children}</AuthContext.Provider>;}
export const useAuth=()=>useContext(AuthContext);
export function AuthGate({children}:{children:ReactNode}){const {user,loading}=useAuth();if(loading)return <div className="page-wrap py-20 text-center">Vérification de votre session…</div>;if(!user)return <div className="page-wrap py-24 text-center"><span className="eyebrow">VOTRE ESPACE PERSONNEL</span><h1 className="section-title my-5">Retrouvons-nous ici.</h1><p className="mb-7 text-muted-foreground">Connectez-vous pour accéder à votre espace.</p><Button asChild><Link to="/connexion">Me connecter</Link></Button></div>;return children;}
