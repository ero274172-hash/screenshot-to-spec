import { createFileRoute } from '@tanstack/react-router';import { LegalPage } from '@/features/legal';import { meta } from '@/lib/marketplace';
export const Route=createFileRoute('/conditions')({head:()=>meta('Conditions d’utilisation','Les engagements et règles de la communauté Proche.'),component:()=> <LegalPage type="conditions"/>});
