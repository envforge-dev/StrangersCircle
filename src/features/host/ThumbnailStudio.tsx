import { useState } from 'react';
import { Link } from 'react-router-dom';
import { categories, type Category } from '../discovery/catalog';
import { templatesFor, resolveTemplate } from './thumbnails';
import './thumbnails.css';
import { CoverPicker } from './CoverPicker';
import type {CustomCover} from './coverModel';

const asset=(path:string)=>import.meta.env.BASE_URL+path;
export function Thumbnail({category,templateId,fallbackArt}:{category:Category;templateId?:string;fallbackArt?:string}) {
 // Legacy approved artwork remains untouched; a stored template must belong to this category.
 const src=!templateId && fallbackArt ? asset('brand/'+fallbackArt) : asset('thumbnails/'+resolveTemplate(category,templateId).file);
 return <img src={src} alt="" loading="lazy"/>;
}
export function ThumbnailStudio(){
 const [category,setCategory]=useState<Category>('coffee');
 const [title,setTitle]=useState('Coffee with strangers');
 const [area,setArea]=useState('Indiranagar');
 const [selected,setSelected]=useState<string>();
 const [cover,setCover]=useState<CustomCover>();
 const current=resolveTemplate(category,selected);
 return <><Link to="/host">← Host studio</Link><h1 className="page-title">Create your event thumbnail</h1><p className="subtitle">Choose the activity. We'll suggest an illustration. You can change it anytime before publishing.</p><p className="notice" role="status">Frontend preview only. No event will be created or published.</p><div className="thumbnail-studio"><div><div className="thumbnail-fields"><label>Event category<select value={category} onChange={e=>{setCategory(e.target.value as Category);setSelected(undefined);}}>{categories.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}</select></label><label>Event title<input maxLength={80} value={title} onChange={e=>setTitle(e.target.value)} placeholder="Your event name"/></label><label>Neighbourhood<input maxLength={60} value={area} onChange={e=>setArea(e.target.value)} placeholder="Your event area"/></label></div><fieldset className="thumbnail-options"><legend>Choose an illustration</legend><p className="notice">10 ready-made designs for this activity. Choose the one that best matches your event.</p><div className="thumbnail-grid">{templatesFor(category).map(t=><label key={t.id} className={'thumbnail-option '+(t.id===current.id?'chosen':'')}><input type="radio" name="thumbnail" value={t.id} checked={t.id===current.id} onChange={()=>setSelected(t.id)}/><img src={asset('thumbnails/'+t.file)} alt=""/><span>{t.label}</span></label>)}</div></fieldset><CoverPicker cover={cover} onChange={setCover}/></div><aside className="thumbnail-preview"><h2>Live event preview</h2><div className="thumbnail-preview-card">{cover?<img className="custom-cover" src={cover.dataUrl} alt="Private custom cover preview"/>:<Thumbnail category={category} templateId={current.id}/>}<div><p className="notice">{categories.find(c=>c.id===category)?.label}</p><h3>{title.trim()||'Your event name'}</h3><p>{area.trim()||'Neighbourhood'} · Bengaluru</p></div></div><p className="notice">Your title and location remain readable outside the artwork. This template ID will be saved with the event once the backend integration is available.</p><button type="button" className="button" onClick={()=>setSelected(undefined)}>Reset to suggested thumbnail</button><p className="notice">Custom covers are private until moderation. This standalone studio does not create or save an event.</p></aside></div></>;
}
