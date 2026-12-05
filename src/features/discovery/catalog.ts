export const categories = [
  { id: 'coffee', label: 'Coffee & Conversations', art: 'coffee-icon.png' },
  { id: 'games', label: 'Game Nights', art: 'games-icon.png' },
  { id: 'wellness', label: 'Wellness Circles', art: 'wellness-icon.png' },
  { id: 'trips', label: 'Day Trips', art: 'trips-icon.png' },
  { id: 'workshops', label: 'Workshops', art: 'workshops-icon.png' },
  { id: 'dinner', label: 'Dinners & Mixers', art: 'dinner-icon.png' },
] as const;
export type Category = typeof categories[number]['id'];
export const cities = [
  { id: 'bengaluru', label: 'Bengaluru', landmark: 'Vidhana Soudha', live: true },
  { id: 'hyderabad', label: 'Hyderabad', landmark: 'Charminar', live: false },
  { id: 'chennai', label: 'Chennai', landmark: 'Marina Lighthouse', live: false },
  { id: 'mumbai', label: 'Mumbai', landmark: 'Gateway of India', live: false },
  { id: 'delhi', label: 'Delhi', landmark: 'India Gate', live: false },
] as const;
export interface EventSummary {
  id: string; category: Category; title: string; area: string; date: string; time: string; price: number; seats: number; art: string; thumbnailId?: string;
}
export function filterEvents(events: readonly EventSummary[], category: Category | 'all', query: string, maxPrice?: number) {
  const term = query.trim().toLowerCase();
  return events.filter(e => (category === 'all' || e.category === category) &&
    (!term || (e.title + ' ' + e.area).toLowerCase().includes(term)) &&
    (maxPrice === undefined || e.price <= maxPrice));
}
export const money = (price: number) => new Intl.NumberFormat('en-IN', {style:'currency',currency:'INR',maximumFractionDigits:0}).format(price);
