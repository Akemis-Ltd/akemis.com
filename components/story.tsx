import Image from 'next/image';
import { story } from '@/lib/story';
import type { Locale } from '@/lib/content';
export function StoryContent({lang}:{lang:Locale}){const c=story[lang];return <>
<section className="team-section"><div className="shell"><div className="section-heading"><h2>{c.teamTitle}</h2><p>{c.teamIntro}</p></div><div className="team-roles">{c.roles.map(([role,title,text],i)=><article key={role}><span className="role-symbol" aria-hidden="true">{['⌘','{ }','◎'][i]}</span><p className="role-label">{role}</p><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
<section className="story-narrative section shell"><figure><Image src="/images/OUR-FIRMS_CONSULTING2_1000x667.jpg" alt={c.photoAlt} width={1000} height={667} sizes="(max-width: 900px) 100vw, 50vw"/><figcaption>{c.photoCaption}</figcaption></figure><div><article><h2>{c.originTitle}</h2><p>{c.originText}</p></article><article><h3>{c.evolutionTitle}</h3><p>{c.evolutionText}</p></article></div></section>
<section className="experience-section"><div className="shell"><h2>{c.practiceTitle}</h2><div className="experience-grid">{c.practices.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
<section className="story-bridge section shell"><span aria-hidden="true">2003</span><div><h2>{c.bridge}</h2><p>{c.bridgeText}</p></div></section>
</>}
