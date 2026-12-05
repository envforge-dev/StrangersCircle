import {describe,it,expect} from 'vitest';
import {categories} from '../src/features/discovery/catalog';
import {defaultExperienceHero,hasDarkHero} from '../src/features/discovery/experienceHeroModel';
describe('event detail artwork',()=>{
 it('maps every category to its own existing hero ID',()=>{const ids=categories.map(c=>defaultExperienceHero(c.id));expect(new Set(ids).size).toBe(categories.length);for(const c of categories){expect(defaultExperienceHero(c.id).startsWith(c.id+'-')).toBe(true);expect(hasDarkHero(defaultExperienceHero(c.id))).toBe(true);}});
 it('uses walking and chess artwork for the specific sample activities',()=>{expect(defaultExperienceHero('wellness','wellness-1')).toBe('wellness-walk-group');expect(defaultExperienceHero('games','games-soldout')).toBe('games-chess-group');expect(defaultExperienceHero('coffee','wellness-1')).toBe('coffee-coffee-table-group');});
});
