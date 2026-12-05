import type {ReactNode} from 'react';
import {Link} from 'react-router-dom';
import {categories,money,type Category} from './catalog';
import {experienceCopy} from './experienceCopy';
import './experience.css';

type Detail={title:string;category:Category;area:string;date:string;time:string;price:number;seats:number;description?:string;inclusions?:string;rules?:string;hostCreated?:boolean};
function DetailIcon({name}:{name:'calendar'|'clock'|'pin'|'users'|'check'|'shield'|'lock'|'spark'|'chat'|'activity'}){
 const paths={calendar:'M3 6h18v15H3zM7 3v6m10-6v6M3 11h18',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4v5l3 2',pin:'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0zM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',users:'M9 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM3 20v-3a6 6 0 0 1 12 0v3m2-15a3 3 0 0 1 0 6m0 3q4 0 4 4v2',check:'m5 12 4 4L19 6',shield:'m12 3 8 3v6c0 4-4 7-8 9-4-2-8-5-8-9V6zM8 12l3 3 5-6',lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3',spark:'m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',chat:'M20 11a8 8 0 0 1-8 8H4l2-5a8 8 0 1 1 14-3zM8 11h.1M12 11h.1M16 11h.1',activity:'M3 12h5l3-7 3 14 3-7h4'};
 return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}
export function ExperienceDetails({event:e,cover,actions,hostLink,helpLink,sample=true}:{event:Detail;cover:ReactNode;actions:ReactNode;hostLink?:string;helpLink?:string;sample?:boolean}){
 const info=experienceCopy[e.category],label=categories.find(c=>c.id===e.category)?.label??'Social experience';
 const included=e.inclusions?e.inclusions.split(/\n+/).map(s=>s.trim()).filter(Boolean):e.hostCreated||!sample?[]:info.included;
 const description=e.description??(sample?info.intro:'Event description will be provided by the host.');
 const categoryArt=categories.find(c=>c.id===e.category)?.art;
 const seats=e.hostCreated?e.seats+' seats':e.seats>0?e.seats+' seats left':'Sold out';
 const facts=[{icon:'calendar' as const,value:e.date,label:'Date'},{icon:'clock' as const,value:e.time,label:'Time'},{icon:'pin' as const,value:e.area+', Bengaluru',label:'Location'},{icon:'users' as const,value:seats,label:e.hostCreated?'Group capacity':'Availability'}];
 return <article className="experience-page">
  <header className="experience-hero">
   <div className="experience-intro"><span className="experience-kicker">{label}</span><h1>{e.title}</h1><svg className="experience-squiggle" viewBox="0 0 120 15" aria-hidden="true"><path d="M3 9Q20 2 37 9T70 8T116 5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/></svg><p className="experience-intro-copy">{description}</p>{sample&&<span className="experience-sample">Sample event</span>}</div>
   <div className="experience-cover">{cover}</div>
  </header>
  <div className="experience-facts" aria-label="Event facts">{facts.map(f=><div key={f.label}><DetailIcon name={f.icon}/><span><small>{f.label}</small><strong>{f.value}</strong></span></div>)}</div>
  <aside className="experience-booking" aria-label="Joining information"><div className="experience-price-side"><p className="experience-price">{money(e.price)}</p><p>per person</p>{sample&&<small>Sample price</small>}</div><div className="experience-join-side">{actions}<p className="experience-booking-note"><DetailIcon name="lock"/> No live payment or reservation yet.</p></div></aside>
  <section className="experience-block experience-plan"><div><h2>What’s the plan?</h2><p>{description}</p>{sample&&!e.hostCreated&&<span className="experience-soft-tag">Come solo. No pressure.</span>}</div>{categoryArt&&<img src={import.meta.env.BASE_URL+'brand/'+categoryArt} alt=""/>}</section>
  {sample&&!e.hostCreated&&<section className="experience-block experience-process"><h2>How it works</h2><ol className="experience-agenda">{info.steps.map((step,i)=><li key={step.title}><span className="experience-step-icon"><DetailIcon name={(['users','chat','spark'] as const)[i%3]}/></span><h3>{step.title}</h3><p>{step.description}</p></li>)}</ol><p className="experience-muted">Sample itinerary; final arrangements will be confirmed by the host.</p></section>}
  <section className="experience-block experience-host-section"><h2>Meet your host</h2><div className="experience-host"><div className="experience-avatar" aria-hidden="true"><DetailIcon name="users"/></div><div><strong>{sample?'Sample host':'Event host'}</strong><p>Community host · verification pending backend</p></div>{hostLink&&<Link to={hostLink}>View profile →</Link>}</div></section>
  <div className="experience-highlights" aria-label="Experience highlights">{[{icon:'activity' as const,label},{icon:'users' as const,label:'Small group'},{icon:'shield' as const,label:'Safety guidelines'},{icon:'spark' as const,label:'Meet new people'}].map(item=><div key={item.label}><DetailIcon name={item.icon}/><strong>{item.label}</strong></div>)}</div>
  <div className="experience-more">
   <section className="experience-block"><h2>What’s included</h2>{included.length?<ul className="experience-checklist">{included.map(item=><li key={item}><DetailIcon name="check"/>{item}</li>)}</ul>:<p>Inclusions to be confirmed by the host.</p>}{sample&&!e.hostCreated&&<><p className="experience-muted">Sample inclusions, not a confirmed offer.</p><h3 className="experience-subheading">Good to bring</h3><ul className="experience-checklist">{info.bring.map(item=><li key={item}><DetailIcon name="check"/>{item}</li>)}</ul></>}</section>
   <section className="experience-block"><h2>Where we’ll meet</h2><div className="experience-place"><img src={import.meta.env.BASE_URL+'brand/bengaluru.png'} alt=""/><div><strong>{e.area}, Bengaluru</strong><p><DetailIcon name="lock"/> Exact meeting point is shared only with confirmed attendees.</p></div></div></section>
   <section className="experience-block"><h2>Good to know</h2><div className="experience-guidelines"><DetailIcon name="shield"/><div><strong>Respect the circle</strong><p>{e.rules??'Be respectful, arrive on time and follow the host’s instructions. StrangerCircle is for adults aged 18 and above.'}</p></div></div><details><summary>Can I come alone?</summary><p>Yes, the experience is designed to help people meet new people in a group.</p></details><details><summary>What if I need to cancel?</summary><p>Ticket payments and financial cancellation rules are not finalized. No charge or refund occurs in this preview.</p></details>{helpLink&&<Link className="experience-help" to={helpLink}>Event-day help and safety →</Link>}</section>
  </div>
 </article>;
}
