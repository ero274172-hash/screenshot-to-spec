import { createFileRoute } from '@tanstack/react-router';import { LegalPage } from '@/features/legal';import { meta } from '@/lib/marketplace';
export const Route=createFileRoute('/securite')({head:()=>meta('Confiance et sécurité','Les engagements et règles de la communauté Proche.'),component:()=> <LegalPage type="securite"/>});
