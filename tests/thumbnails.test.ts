import {describe,it,expect} from 'vitest';
import {categories} from '../src/features/discovery/catalog';
import {templates,templatesFor,resolveTemplate} from '../src/features/host/thumbnails';
describe('event thumbnail library',()=>{
 it('contains 60 unique templates',()=>{expect(templates).toHaveLength(60);expect(new Set(templates.map(t=>t.id)).size).toBe(60);});
 it('offers ten templates and five activities in every category',()=>{for(const c of categories){const options=templatesFor(c.id);expect(options).toHaveLength(10);expect(new Set(options.map(t=>t.scene)).size).toBe(5);}});
 it('suggests a stable default and accepts an in-category choice',()=>{const list=templatesFor('coffee');expect(resolveTemplate('coffee')).toEqual(list[0]);expect(resolveTemplate('coffee',list[5].id)).toEqual(list[5]);});
 it('does not reuse a template from another category',()=>expect(resolveTemplate('games',templatesFor('coffee')[0].id)).toEqual(templatesFor('games')[0]));
 it('falls back on an unknown ID',()=>expect(resolveTemplate('trips','unknown')).toEqual(templatesFor('trips')[0]));
});
