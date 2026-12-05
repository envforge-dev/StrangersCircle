import {Thumbnail} from '../host/ThumbnailStudio';
import {resolveTemplate} from '../host/thumbnails';
import {visibleCustomCover,type CustomCover} from '../host/coverModel';
import type {Category} from './catalog';
import {defaultExperienceHero} from './experienceHeroModel';
export function ExperienceHero({category,eventId,templateId,cover}:{category:Category;eventId?:string;templateId?:string;cover?:CustomCover}){
 const custom=visibleCustomCover(cover);
 if(custom)return <img className="custom-cover" src={custom} alt="Approved event cover"/>;
 const id=templateId?resolveTemplate(category,templateId).id:defaultExperienceHero(category,eventId);
 return <Thumbnail category={category} templateId={id}/>;
}
