import { createFileRoute } from '@tanstack/react-router';import { LegalPage } from '@/features/legal';import { meta } from '@/lib/marketplace';
export const Route=createFileRoute('/confidentialite')({head:()=>meta('Confidentialité','Les engagements et règles de la communauté Proche.'),component:()=> <LegalPage type="confidentialite"/>});
