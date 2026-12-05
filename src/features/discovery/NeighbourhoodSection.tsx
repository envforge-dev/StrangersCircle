import {useState} from 'react';
import {Link} from 'react-router-dom';
import {promotionAreas,type PromotionArea} from '../host/promotionModel';
import './neighbourhood.css';

const featured:readonly PromotionArea[]=['Koramangala','Indiranagar','HSR Layout','Whitefield','Jayanagar'];
const parkAreas:readonly PromotionArea[]=['Jayanagar','Cubbon Park','Hebbal','Yelahanka'];
const cafeAreas:readonly PromotionArea[]=['Koramangala','Indiranagar','Church Street','BTM Layout','Malleshwaram'];
function AreaArt({area}:{area:PromotionArea}){
 const park=parkAreas.includes(area),cafe=cafeAreas.includes(area);
 return <svg className="area-art" viewBox="0 0 160 88" aria-hidden="true" fill="none" stroke="#111" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
  <path d="M12 74h136" strokeWidth="2"/>
  {park?<><path d="M41 73V35m0 12 12-11M41 53 29 40" /><path fill="#e6fd55" d="M23 42c-13-7-10-21 1-25 2-15 22-17 30-7 16-4 28 9 19 21 5 11-6 20-19 15-10 7-22 7-31-4Z"/><path d="M41 73V31m0 17 12-11M41 54 28 42"/><path d="M83 55h47v10H83zm3 10v9m40-9v9M83 50h47v5M91 50v-7m32 7v-7"/><path fill="#e6fd55" d="M12 74q-5-12 8-14 4-12 14-3 10-2 12 17Zm119 0q-4-13 9-15 13-6 10 15Z"/></>:cafe?<><path d="M55 74V31h75v43M49 31l10-15h66l12 15M49 31h88v9q-6 9-14 0-7 9-15 0-8 9-16 0-7 9-15 0-7 9-15 0-6 7-13 0Z" fill="#fff"/><path fill="#e6fd55" d="M49 31l10-15h66l12 15Z"/><path d="M65 74V49h17v25m13-24h24v15H95zM17 59h28m-14 0v15m-17-6h9m-7 0v6m23-6h8m-3 0v6"/><path d="M19 52q-5-6 1-11m9 10q-5-7 1-12"/><path fill="#e6fd55" d="M125 74q-4-12 7-15 4-13 14-3 8 4 3 18Z"/></>:<><path d="M23 74V34l40-10v50M63 74V16l40 13v45M103 74V43l33-11v42M30 43l25-6M30 55l25-6M30 65l25-6M71 29l24 8M71 41l24 8M71 53l24 8M71 65l24 7M110 48l19-6M110 59l19-6M110 69l19-6"/><path fill="#e6fd55" d="M11 74q-5-13 8-15 7-11 16-2 13-4 15 17Zm108 0q-5-12 7-16 6-11 16-2 9 1 8 18Z"/><path d="m111 15 5-8m7 15 10-5m-31-4-1-9"/></>}
 </svg>;
}
export function NeighbourhoodSection({area,onAreaChange,events}:{area:PromotionArea|'';onAreaChange:(area:PromotionArea|'')=>void;events?:readonly {area:string;seats:number}[]}){
 const [query,setQuery]=useState(''),[expanded,setExpanded]=useState(false);
 const normalized=query.trim().toLocaleLowerCase('en-IN');
 const areas=normalized?promotionAreas.filter(a=>a.toLocaleLowerCase('en-IN').includes(normalized)):expanded?promotionAreas:featured.includes(area as PromotionArea)||!area?featured:[...featured,area];
 return <section className="neighbourhood-panel" aria-labelledby="neighbourhood-title">
  <div className="neighbourhood-intro"><div><p className="neighbourhood-eyebrow">Discover</p><h2 id="neighbourhood-title">Your <mark>neighbourhood</mark></h2><p className="neighbourhood-description">Find meetups and experiences in the part of Bengaluru you want to explore.</p></div><div className="neighbourhood-landmark"><img src={import.meta.env.BASE_URL+'brand/bengaluru.png'} alt=""/><Link className="neighbourhood-city" to="/cities"><span aria-hidden="true">◎</span> Bengaluru <span aria-hidden="true">⌄</span></Link></div></div>
  <div className="neighbourhood-controls"><label className="neighbourhood-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg><input type="search" aria-label="Search neighbourhood" placeholder="Search neighbourhood" value={query} onChange={e=>setQuery(e.target.value)}/></label><div className="neighbourhood-selection">{area?<><span>Browsing <strong>{area}</strong></span><button type="button" onClick={()=>onAreaChange('')}>Clear area</button></>:<span>Choose an area to see relevant sponsored events.</span>}</div></div>
  <div className="neighbourhood-list-head"><h3>{normalized?'Matching neighbourhoods':expanded?'All neighbourhoods':'Popular neighbourhoods'}</h3>{!normalized&&<button type="button" onClick={()=>setExpanded(v=>!v)} aria-expanded={expanded}>{expanded?'Show popular':'View all neighbourhoods'} <span aria-hidden="true">→</span></button>}</div>
  {areas.length?<div className="neighbourhood-grid">{areas.map(a=>{const count=events?.filter(e=>e.area===a&&e.seats>0).length;return <button type="button" key={a} className={'neighbourhood-card'+(a===area?' is-selected':'')} aria-label={'Browse '+a} aria-pressed={a===area} onClick={()=>{onAreaChange(a);setQuery('');}}><AreaArt area={a}/><span className="neighbourhood-card-copy"><strong>{a}</strong><small>{count===undefined?'Explore area':count+' sample '+(count===1?'event':'events')}</small></span><span className="neighbourhood-arrow" aria-hidden="true">{a===area?'✓':'→'}</span></button>;})}</div>:<p className="neighbourhood-empty" role="status">No matching neighbourhoods. Try another search.</p>}
  <p className="neighbourhood-privacy">No GPS or precise address needed. Your selection controls which local advertisements you see.</p>
 </section>;
}
