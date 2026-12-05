import {Thumbnail} from '../host/ThumbnailStudio';
import {resolveTemplate} from '../host/thumbnails';
import {visibleCustomCover,type CustomCover} from '../host/coverModel';
import type {Category} from './catalog';
import {defaultExperienceHero,hasDarkHero} from './experienceHeroModel';
export function ExperienceHero({category,eventId,templateId,cover}:{category:Category;eventId?:string;templateId?:string;cover?:CustomCover}){
 const custom=visibleCustomCover(cover);
 if(custom)return <img className="custom-cover" src={custom} alt="Approved event cover"/>;
 const chosen=templateId?resolveTemplate(category,templateId).id:undefined;
 // Preserve explicitly chosen host templates. Default artwork is category/fixture specific.
 if(chosen&&!hasDarkHero(chosen))return <Thumbnail category={category} templateId={chosen}/>;
 const id=chosen??defaultExperienceHero(category,eventId);
 return <img className="experience-dark-art" src={import.meta.env.BASE_URL+'experience/'+id+'.svg'} alt="" />;
}
