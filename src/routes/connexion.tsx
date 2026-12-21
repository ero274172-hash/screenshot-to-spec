import { createFileRoute } from '@tanstack/react-router';
import { AuthPage } from '@/features/auth-pages';import { meta } from '@/lib/marketplace';
export const Route=createFileRoute('/connexion')({head:()=>meta('Se connecter','Accédez à votre espace personnel sur Proche.'),component:()=> <AuthPage mode="login"/>});
