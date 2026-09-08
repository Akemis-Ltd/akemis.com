import { notFound } from 'next/navigation';
import { DM_Sans, Manrope } from 'next/font/google';
import { isLocale, locales } from '@/lib/content';
import '../../globals.css';
const body = DM_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-body' });
const display = Manrope({ subsets: ['latin'], display: 'swap', variable: '--font-display' });
export const dynamicParams = false;
export function generateStaticParams() { return locales.map(lang=>({lang})); }
export default async function Layout({children,params}: {children:React.ReactNode;params:Promise<{lang:string}>}) {
 const {lang}=await params;if(!isLocale(lang))notFound();
 return <html lang={lang}><body className={`${body.variable} ${display.variable}`}>{children}</body></html>;
}
