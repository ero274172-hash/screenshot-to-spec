import { createFileRoute } from '@tanstack/react-router';
import { AuthPage } from '@/features/auth-pages';import { meta } from '@/lib/marketplace';
export const Route=createFileRoute('/mot-de-passe-oublie')({head:()=>meta('Récupérer votre compte','Accédez à votre espace personnel sur Proche.'),component:()=> <AuthPage mode="forgot"/>});
