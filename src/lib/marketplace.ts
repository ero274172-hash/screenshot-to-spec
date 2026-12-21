import { queryOptions } from '@tanstack/react-query';
import { getCatalog, getProvider, getPlans } from './marketplace.functions';
import type { Database } from '@/integrations/supabase/types';
export type Provider = Database['public']['Tables']['provider_profiles']['Row'];
export type Category = Database['public']['Tables']['categories']['Row'];
export type Filters = { q?: string | undefined; category?: string | undefined; city?: string | undefined; sort?: string | undefined; available?: boolean | undefined; min?: number | undefined; max?: number | undefined; travels?: boolean | undefined; receives?: boolean | undefined; country?: string | undefined; page?: number | undefined };
export const catalogOptions = (filters: Filters = {}) => queryOptions({queryKey:['catalog',filters], queryFn:()=>getCatalog({data:filters}), staleTime:30000});
export const providerOptions = (slug:string) => queryOptions({queryKey:['provider',slug],queryFn:()=>getProvider({data:slug}),staleTime:30000});
export const planOptions = queryOptions({queryKey:['plans'],queryFn:()=>getPlans(),staleTime:30000});
export function money(amount:number,currency:string){ return new Intl.NumberFormat('fr-FR',{style:'currency',currency,maximumFractionDigits:currency==='XOF'?0:2}).format(amount); }
export function slugify(s:string){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}
export function validPrice(value:string){const n=Number(value);return value.trim()!==''&&Number.isFinite(n)&&n>=0;}
export const meta = (title:string,description:string) => ({meta:[{title:`${title} · Proche`},{name:'description',content:description},{property:'og:title',content:`${title} · Proche`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]});
