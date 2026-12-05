import { describe, expect, it } from 'vitest';
import { categories, cities, filterEvents } from '../src/features/discovery/catalog';
import { fixtures } from '../src/mocks/events';
describe('discovery contract fixtures',()=>{
 it('covers every category',()=>expect(new Set(fixtures.map(e=>e.category))).toEqual(new Set(categories.map(c=>c.id))));
 it('launches only Bengaluru',()=>expect(cities.filter(c=>c.live).map(c=>c.id)).toEqual(['bengaluru']));
 it('combines category, area and price filters',()=>expect(filterEvents(fixtures,'coffee','indiranagar',500).map(e=>e.id)).toEqual(['coffee-1']));
 it('returns no events for an unmatched search',()=>expect(filterEvents(fixtures,'all','not found')).toEqual([]));
 it('does not mutate inputs',()=>{const before=JSON.stringify(fixtures);filterEvents(fixtures,'all','coffee');expect(JSON.stringify(fixtures)).toBe(before);});
});
