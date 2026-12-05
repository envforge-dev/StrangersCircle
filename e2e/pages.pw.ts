import {test,expect} from '@playwright/test';
import {reviewRoutes} from '../src/features/review/routes';
import {categories,cities} from '../src/features/discovery/catalog';
import {fixtures} from '../src/mocks/events';
const urls=[ '/', '/explore', '/cities', '/profile', '/host/thumbnails', '/missing-example',...cities.map(c=>'/cities/'+c.id),...categories.map(c=>'/explore?category='+c.id),...fixtures.map(e=>'/event/'+e.id),...reviewRoutes.map(r=>'sample' in r?r.sample:r.path)];
for(const url of new Set(urls)){test('page review '+url,async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/#'+url);await expect(page.locator('main')).toBeVisible();
 if(url==='/')await expect(page.getByText('Design preview · sample events, dates and prices. No live bookings.')).toBeVisible();
 if(url.startsWith('/event/'))await expect(page.getByRole('heading',{name:fixtures.find(e=>url.endsWith('/'+e.id))!.title,exact:true})).toBeVisible();
 await expect(page.locator('main h1')).toBeVisible();
 await page.locator('img').evaluateAll(async images=>{await Promise.all(images.map(async img=>{(img as HTMLImageElement).loading='eager';try{await (img as HTMLImageElement).decode();}catch{}}));});
 const broken=await page.locator('img').evaluateAll(imgs=>imgs.filter(i=>!(i as HTMLImageElement).naturalWidth).map(i=>(i as HTMLImageElement).src));expect(broken).toEqual([]);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBe(true);expect(errors).toEqual([]);
});}
test('sample booking, ticket and cancellation',async({page})=>{await page.goto('/#/checkout/trips-1');await page.getByText('I have read the sample policy.').click();await page.getByRole('button',{name:'Simulate UPI payment'}).click();await expect(page.getByText('DEMO TICKET')).toBeVisible();await page.getByRole('link',{name:'Cancel booking'}).click();await page.getByText('I understand this is a sample cancellation.').click();await page.getByRole('button',{name:'Confirm sample cancellation'}).click();await expect(page.getByText('Sample cancellation recorded.')).toBeVisible();});
test('duplicate check-in',async({page})=>{await page.goto('/#/host/checkin');await page.getByLabel('Sample ticket reference').fill('DEMO-SC-001');await page.getByRole('button',{name:'Check sample reference'}).click();await expect(page.getByText('Sample attendance marked. No real QR verification occurred.')).toBeVisible();await page.getByRole('button',{name:'Check sample reference'}).click();await expect(page.getByText('Already checked in — duplicate rejected.')).toBeVisible();});
test('host verification gate and admin approval',async({page})=>{await page.goto('/#/host/create');await expect(page.getByText('Verification required.',{exact:false})).toBeVisible();await page.getByRole('link',{name:'View verification'}).click();await page.getByRole('link',{name:'Open sample admin review'}).click();await page.getByLabel('Reason (required)').fill('Sample document review');await page.getByRole('button',{name:'Apply preview action'}).click();await expect(page.getByText('APPROVED',{exact:true})).toBeVisible();await page.getByRole('link',{name:'Review all pages'}).click();await page.getByRole('link',{name:'Identity and payout verification'}).click();await page.getByRole('button',{name:'Load verified payout scenario'}).click();await expect(page.getByText('Sample host may create events.')).toBeVisible();});
test('thumbnail category switch',async({page})=>{await page.goto('/#/host/thumbnails');await page.getByLabel('Event category').selectOption('games');await expect(page.getByRole('radio')).toHaveCount(10);await page.getByRole('radio').nth(4).check();await expect(page.getByRole('radio').nth(4)).toBeChecked();});
