import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';
import { notFound } from '@tanstack/react-router';
import type { Database } from '@/integrations/supabase/types';
function publicClient(){
 const key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
 return createClient<Database>(import.meta.env.VITE_SUPABASE_URL,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const headers=new Headers(init?.headers);if(headers.get('Authorization')===`Bearer ${key}`)headers.delete('Authorization');headers.set('apikey',key);return fetch(input,{...init,headers});}}});
}
export const getCatalog=createServerFn({method:'GET'}).inputValidator(z.object({q:z.string().optional(),category:z.string().optional(),city:z.string().optional(),country:z.string().optional(),sort:z.string().optional(),available:z.boolean().optional(),travels:z.boolean().optional(),receives:z.boolean().optional(),min:z.number().optional(),max:z.number().optional(),page:z.number().optional()})).handler(async({data})=>{
 const db=publicClient(); const cats=await db.from('categories').select('*').eq('active',true).order('name'); if(cats.error)throw new Error('Le catalogue est momentanément indisponible.');
 let query=db.from('provider_profiles').select('*',{count:'exact'}).eq('status','published');
 if(data.q){const clean=data.q.replace(/[%_,()]/g,' ').slice(0,100);query=query.or(`name.ilike.%${clean}%,description.ilike.%${clean}%`);}
 if(data.category){const cat=cats.data.find(c=>c.slug===data.category);query=query.eq('category_id',cat?.id??'00000000-0000-0000-0000-000000000000');}
 if(data.city)query=query.ilike('city',data.city);if(data.country)query=query.eq('country',data.country);
 if(data.available)query=query.eq('availability','available');if(data.travels)query=query.eq('travels',true);if(data.receives)query=query.eq('receives',true);
 if(data.min!==undefined)query=query.gte('from_price',Math.max(0,data.min));if(data.max!==undefined)query=query.lte('from_price',Math.max(0,data.max));
 query=data.sort==='price-asc'?query.order('from_price',{ascending:true}):data.sort==='price-desc'?query.order('from_price',{ascending:false}):query.order('created_at',{ascending:false});
 const page=Math.max(1,Math.floor(data.page??1));const result=await query.order('id').range((page-1)*12,page*12-1);if(result.error)throw new Error('Impossible de charger les prestataires.');
 return {providers:result.data,categories:cats.data,count:result.count??0};
});
export const getProvider=createServerFn({method:'GET'}).inputValidator(z.string()).handler(async({data})=>{
 const db=publicClient();const p=await db.from('provider_profiles').select('*').eq('slug',data).eq('status','published').maybeSingle();if(p.error)throw new Error('Profil indisponible.');if(!p.data)throw notFound();
 const id=p.data.id;
 const [services,contacts,reviews,availability,exceptions,metrics,category,similar]=await Promise.all([db.from('provider_services').select('*').eq('provider_id',id).order('price'),db.from('provider_contacts').select('kind,value').eq('provider_id',id).eq('is_public',true),db.from('reviews').select('id,author_name,rating,comment,created_at,review_responses(content)').eq('provider_id',id).eq('status','published').order('created_at',{ascending:false}).limit(30),db.from('provider_availability').select('*').eq('provider_id',id).order('weekday'),db.from('availability_exceptions').select('date,note').eq('provider_id',id).gte('date',new Date().toISOString().slice(0,10)).limit(30),db.rpc('provider_metrics',{pid:id}),db.from('categories').select('*').eq('id',p.data.category_id).single(),db.from('provider_profiles').select('*').eq('category_id',p.data.category_id).eq('status','published').neq('id',id).limit(3)]);
 if([services,contacts,reviews,availability,exceptions,metrics,category,similar].some(r=>r.error))throw new Error('Certaines informations du profil sont indisponibles.');
 return {provider:p.data,services:services.data??[],contacts:contacts.data??[],reviews:reviews.data??[],availability:availability.data??[],exceptions:exceptions.data??[],metrics:metrics.data,category:category.data,similar:similar.data??[]};
});
export const getPlans=createServerFn({method:'GET'}).handler(async()=>{const db=publicClient();const r=await db.from('subscription_plans').select('*').eq('active',true);if(r.error)throw new Error('Offres indisponibles.');return r.data;});
