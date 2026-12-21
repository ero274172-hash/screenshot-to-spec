import { createFileRoute } from '@tanstack/react-router';
import { AuthPage } from '@/features/auth-pages';import { meta } from '@/lib/marketplace';
export const Route=createFileRoute('/reset-password')({head:()=>meta('Réinitialiser le mot de passe','Accédez à votre espace personnel sur Proche.'),component:()=> <AuthPage mode="reset"/>});
