import type {Category} from './catalog';
export const darkCoverIds=["coffee-coffee-table-group","coffee-conversation-group","games-board-group","games-chess-group","wellness-walk-group","wellness-yoga-group","trips-hike-group","workshops-pottery-group","dinner-dinner-table-group"] as const;
export const categoryHero:Record<Category,typeof darkCoverIds[number]>={coffee:'coffee-coffee-table-group',games:'games-board-group',wellness:'wellness-yoga-group',trips:'trips-hike-group',workshops:'workshops-pottery-group',dinner:'dinner-dinner-table-group'};
const eventHero:Record<string,typeof darkCoverIds[number]>={'coffee-2':'coffee-conversation-group','wellness-1':'wellness-walk-group','games-soldout':'games-chess-group'};
export function defaultExperienceHero(category:Category,eventId?:string){
 const specific=eventId?eventHero[eventId]:undefined;
 return specific&&specific.startsWith(category+'-')?specific:categoryHero[category];
}
export function hasDarkHero(id:string):id is typeof darkCoverIds[number]{return darkCoverIds.some(v=>v===id);}
