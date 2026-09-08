import Link from 'next/link';
import { serviceDetail } from '@/lib/service-detail';
import { href, type Locale } from '@/lib/content';
export function ServiceDetail({lang,freelance}:{lang:Locale;freelance:boolean}){
 const d=serviceDetail[lang][freelance?'freelancers':'ai'];
 return <>
 <section className="catalogue-band"><div className="catalogue-section section shell"><div className="section-heading"><h2>{d.title}</h2><p>{d.intro}</p></div><div className="service-accordion">{d.catalogue.map(([need,work,result])=><details key={need}><summary><h3>{need}</h3><span className="service-outcome">{result}</span><span className="expand-icon" aria-hidden="true">+</span></summary><div className="service-expanded"><p className="section-kicker">{d.columns[1]}</p><p>{work}</p></div></details>)}</div></div></section>
 <section className="case-section"><div className="shell"><div className="section-heading"><h2>{d.caseTitle}</h2><p>{d.caseIntro}</p></div><ol className="case-steps">{d.caseSteps.map(([t,p],i)=><li key={t}><span className="step-number" aria-hidden="true">{i+1}</span><div><h3>{t}</h3><p>{p}</p></div></li>)}</ol></div></section>
 <section className="delivery-section section shell"><h2>{d.deliveryTitle}</h2><div className="delivery-grid">{d.delivery.map(([t,p])=><article key={t}><h3>{t}</h3><p>{p}</p></article>)}</div></section>
 <section className="engagement-section shell"><h2>{d.engagementTitle}</h2><p>{d.engagementText}</p><Link className="button" href={`${href(lang,'contact')}?topic=${freelance?'freelancers':'ai'}`}>{d.engagementCta}</Link></section>
 </>
}
export function HomeDetail({lang}:{lang:Locale}){const d=serviceDetail[lang];return <section className="section home-detail shell"><div className="section-heading"><h2>{d.homeTitle}</h2><p>{d.homeText}</p></div><div className="home-detail-grid">{d.homeItems.map(([t,p],i)=><article key={t}><h3>{t}</h3><p>{p}</p><Link className="text-link" href={href(lang,i===0?'ai':'freelancers')}>{d[i===0?'ai':'freelancers'].title}</Link></article>)}</div></section>}
