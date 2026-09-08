import type { Metadata } from 'next';
import { positioning } from '@/lib/positioning';
import { story } from '@/lib/story';
import { notFound } from 'next/navigation';
import { isLocale, locales, routes, serviceRoutes, href, type Route } from '@/lib/content';
import { Header, Footer, Home, ServicePage, About, ContactPage, ContactBand } from '@/components/site';
type Props={params:Promise<{lang:string;slug?:string[]}>};
async function resolve(params:Props['params']) {const {lang,slug=[]}=await params;const route=slug.join('/');if(!isLocale(lang)||!routes.includes(route as Route))notFound();return {lang,route:route as Route};}
export function generateStaticParams(){return routes.map(route=>({slug:route?[route]:[]}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {lang,route}=await resolve(params); const c=positioning[lang];
 const title=`${route==='ai'||route==='consulting'?c.business:route==='freelancers'?c.freelance:route==='about'?c.about:route==='contact'?c.contact:c.footer} | Akemis`;
 const description=route==='ai'||route==='consulting'?c.aiIntro:route==='freelancers'?c.freeIntro:route==='about'?story[lang].intro:route==='contact'?c.contactIntro:c.intro;
 return {metadataBase:new URL('https://akemis.com'),title,description,robots:process.env.VERCEL_ENV==='preview'?{index:false,follow:false}:undefined,alternates:{canonical:href(lang,route),languages:{...Object.fromEntries(locales.map(l=>[l,href(l,route)])),'x-default':href('en',route)}},openGraph:{title,description,url:href(lang,route),type:'website',siteName:'Akemis',locale:{en:'en_GB',es:'es_ES',fr:'fr_FR','zh-Hant':'zh_HK'}[lang]},twitter:{card:'summary',title,description}};
}
export default async function Page({params}:Props){const {lang,route}=await resolve(params);const index=serviceRoutes.findIndex(r=>r===route);return <><Header lang={lang} route={route}/><main id="main">{route===''?<Home lang={lang}/>:index>=0?<ServicePage lang={lang} index={index}/>:route==='about'?<><About lang={lang} full/><ContactBand lang={lang}/></>:<ContactPage lang={lang}/>}</main><Footer lang={lang}/></>;}
