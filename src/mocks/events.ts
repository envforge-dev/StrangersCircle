import type { EventSummary } from '../features/discovery/catalog';
export const fixtures: EventSummary[] = [
  {id:'coffee-1',category:'coffee',title:'Bengaluru Coffee Mixer',area:'Indiranagar',date:'Sat, 12 Dec',time:'10 AM – 12 PM',price:499,seats:4,art:'coffee-event.png'},
  {id:'trips-1',category:'trips',title:'Nandi Hills Sunrise Walk',area:'Nandi Hills',date:'Sun, 13 Dec',time:'5 AM – 11 AM',price:899,seats:8,art:'trips-event.png'},
  {id:'coffee-2',category:'coffee',title:'Conversations & City Stories',area:'Koramangala',date:'Sun, 13 Dec',time:'4 PM – 6 PM',price:599,seats:8,art:'coffee-event.png'},
  {id:'games-1',category:'games',title:'Board Game Social',area:'Koramangala',date:'Fri, 11 Dec',time:'7 PM – 9 PM',price:399,seats:6,art:'games-icon.png'},
  {id:'wellness-1',category:'wellness',title:'Cubbon Park Slow Walk',area:'Cubbon Park',date:'Sun, 13 Dec',time:'8 AM – 10 AM',price:299,seats:7,art:'wellness-icon.png'},
  {id:'workshops-1',category:'workshops',title:'Clay & Coffee',area:'Indiranagar',date:'Sat, 12 Dec',time:'11 AM – 1 PM',price:799,seats:5,art:'workshops-icon.png'},
  {id:'dinner-1',category:'dinner',title:'Dinner with New Faces',area:'Church Street',date:'Sat, 12 Dec',time:'7 PM – 9 PM',price:899,seats:4,art:'dinner-icon.png'},
  {id:'games-soldout',category:'games',title:'Chess & Conversation',area:'Indiranagar',date:'Sun, 13 Dec',time:'5 PM – 7 PM',price:399,seats:0,art:'games-icon.png'},
];
