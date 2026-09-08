'use client';
import { useState } from 'react';
import { positioning } from '@/lib/positioning';
import type { Locale } from '@/lib/content';
export function WorkflowDemo({lang}:{lang:Locale}) {
 const c=positioning[lang]; const [mode,setMode]=useState(1);
 return <div className="workflow-demo"><div className="demo-tabs" role="group" aria-label={c.demoLabel}>{c.tabs.map((t,i)=><button key={t} onClick={()=>setMode(i)} aria-pressed={mode===i}>{t}</button>)}</div><div className="demo-surface" aria-live="polite"><div className="window-top"><span className="window-dots" aria-hidden="true">● ● ●</span><span>{c.demoLabel}</span><span aria-hidden="true">✳</span></div>{mode===0?<div className="source-stack"><h3>{c.inputTitle}</h3>{[c.file,c.supplier,c.expertise].map((t,i)=><div className="source-row" key={t}><span aria-hidden="true">{['▦','▤','◎'][i]}</span>{t}</div>)}</div>:<div className="quote-preview"><div className="quote-heading"><span className="check-icon" aria-hidden="true">✓</span><div><h3>{c.prepared}</h3><p>{c.reviewed}</p></div></div><div className="quote-values"><div><span>{c.cost}</span><strong>{c.amount}</strong></div><div><span>{c.time}</span><strong>{c.duration}</strong></div></div><div className="timeline" aria-hidden="true"><i/><i/><i/></div><p className="source-note">✓ {c.source}</p></div>}</div><p className="demo-caption">{c.demo}</p></div>
}
