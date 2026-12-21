import { createFileRoute } from '@tanstack/react-router';
import { AuthPage } from '@/features/auth-pages';import { meta } from '@/lib/marketplace';
export const Route=createFileRoute('/inscription')({head:()=>meta('Créer un compte','Accédez à votre espace personnel sur Proche.'),component:()=> <AuthPage mode="signup"/>});
