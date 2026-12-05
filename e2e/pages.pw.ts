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
test('payments remain deferred',async({page})=>{await page.goto('/#/checkout/trips-1');await expect(page.getByText('Payment model pending a decision.',{exact:false})).toBeVisible();await expect(page.getByRole('button',{name:/pay/i})).toHaveCount(0);await page.getByRole('link',{name:'Review existing sample bookings'}).click();await page.getByRole('link',{name:'View ticket'}).click();await expect(page.getByText('DEMO TICKET')).toBeVisible();});
test('duplicate check-in',async({page})=>{await page.goto('/#/host/checkin');await page.getByLabel('Sample ticket reference').fill('DEMO-SC-001');await page.getByRole('button',{name:'Check sample reference'}).click();await expect(page.getByText('Sample attendance marked. No real QR verification occurred.')).toBeVisible();await page.getByRole('button',{name:'Check sample reference'}).click();await expect(page.getByText('Already checked in — duplicate rejected.')).toBeVisible();});
test('host identity gate and admin approval',async({page})=>{await page.goto('/#/host/create');await expect(page.getByText('Verification required.',{exact:false})).toBeVisible();await page.getByRole('link',{name:'View verification'}).click();await page.getByText('I understand this is a sample consent screen.',{exact:false}).click();await page.getByRole('button',{name:'Preview DigiLocker consent'}).click();await page.getByRole('button',{name:'Preview selfie check'}).click();await page.getByRole('link',{name:'Open sample admin review'}).click();await page.getByLabel('Reason (required)').fill('Sample document review');await page.getByRole('button',{name:'Apply preview action'}).click();await expect(page.getByText('APPROVED',{exact:true})).toBeVisible();await page.getByRole('link',{name:'Review all pages'}).click();await page.getByRole('link',{name:'Create event',exact:true}).click();await expect(page.getByLabel('Title',{exact:true})).toBeVisible();});
test('thumbnail category switch',async({page})=>{await page.goto('/#/host/thumbnails');await page.getByLabel('Event category').selectOption('games');await expect(page.getByRole('radio')).toHaveCount(10);await page.getByRole('radio').nth(4).check();await expect(page.getByRole('radio').nth(4)).toBeChecked();});

test('sold-out waitlist preview',async({page})=>{await page.goto('/#/event/games-soldout');await page.getByRole('button',{name:'Join sample waitlist'}).click();await expect(page.getByRole('button',{name:'Leave sample waitlist'})).toBeVisible();await page.getByRole('button',{name:'Leave sample waitlist'}).click();await expect(page.getByRole('button',{name:'Join sample waitlist'})).toBeVisible();});
test('mutual consent preview remains private',async({page})=>{await page.goto('/#/review');await page.getByLabel('Event timing').selectOption('2h after');await page.getByRole('link',{name:'Stay in touch (P1)'}).click();await page.getByRole('button',{name:'Opt in to stay in touch'}).click();await expect(page.getByText('Waiting for mutual consent.',{exact:false})).toBeVisible();});

test('custom cover crop and moderation fallback',async({page})=>{
 await page.goto('/#/admin/kyc');
 await page.getByLabel('Reason (required)').fill('Sample identity review');
 await page.getByRole('button',{name:'Apply preview action'}).click();
 await page.goto('/#/host/edit?event=games-1');
 await expect(page.getByLabel('Title',{exact:true})).toHaveValue('Board Game Social');
 const encoded=await page.evaluate(()=>{const c=document.createElement('canvas');c.width=640;c.height=360;const x=c.getContext('2d')!;x.fillStyle='#e6fd55';x.fillRect(0,0,640,360);return c.toDataURL('image/png').split(',')[1];});
 await page.getByLabel('Upload custom thumbnail').setInputFiles({name:'sample.png',mimeType:'image/png',buffer:Buffer.from(encoded,'base64')});
 await page.getByRole('button',{name:'Use this crop'}).click();
 await expect(page.getByText('Cover status: Pending moderation')).toBeVisible();
 await page.getByRole('button',{name:'Save sample changes'}).click();
 await page.goto('/#/');
 await page.getByRole('button',{name:'Browse Koramangala',exact:true}).click();
 await expect(page.locator('.promoted-card img').first()).not.toHaveAttribute('src',/^data:/);
 await page.goto('/#/admin/covers');
 await page.getByLabel('Reason (required)').fill('Original sample image');
 await page.getByRole('button',{name:'Apply preview action'}).click();
 await page.goto('/#/');
 await page.getByRole('button',{name:'Browse Koramangala',exact:true}).click();
 await expect(page.locator('.promoted-card img').first()).toHaveAttribute('src',/^data:image\/jpeg/);
 await page.goto('/#/admin/covers');
 await page.getByLabel('Cover decision').selectOption('Reject cover');
 await page.getByLabel('Reason (required)').fill('Sample rejection');
 await page.getByRole('button',{name:'Apply preview action'}).click();
 await page.goto('/#/');
 await page.getByRole('button',{name:'Browse Koramangala',exact:true}).click();
 await expect(page.locator('.promoted-card img').first()).not.toHaveAttribute('src',/^data:/);
});
test('unpaid promotion does not appear even after moderation',async({page})=>{
 await page.goto('/#/admin/kyc');
 await page.getByLabel('Reason (required)').fill('Sample identity review');
 await page.getByRole('button',{name:'Apply preview action'}).click();
 await page.goto('/#/host/edit?event=demo-draft');
 await page.getByRole('button',{name:'Preview publish (no live listing)'}).click();
 await page.goto('/#/host/promotions?event=demo-draft');
 await page.getByLabel('Advertising target area').selectOption('Indiranagar');
 await page.getByText('I understand the sample zero-bookings guarantee', {exact:false}).click();
 await page.getByRole('button',{name:'Request promotion review'}).click();
 await expect(page.getByText('Sample campaign request submitted for review.',{exact:false})).toBeVisible();
 await page.goto('/#/admin/promotions');
 await page.getByLabel('Reason (required)').fill('Sample campaign approved');
 await page.getByRole('button',{name:'Apply preview action'}).click();
 await expect(page.getByText('Awaiting verified advance payment',{exact:true})).toBeVisible();
 await page.goto('/#/');
 await page.getByRole('button',{name:'Browse Koramangala',exact:true}).click();
 await expect(page.locator('.promoted-card')).toHaveCount(1);
 await expect(page.locator('.promoted-card').first()).toContainText('Board Game Social');
});

test('area targeting hides mismatched paid ads',async({page})=>{await page.goto('/#/');await expect(page.locator('.promoted-card')).toHaveCount(0);await page.getByRole('button',{name:'Browse Whitefield',exact:true}).click();await expect(page.locator('.promoted-card')).toHaveCount(0);await page.getByRole('button',{name:'Browse Koramangala',exact:true}).click();await expect(page.locator('.promoted-card')).toHaveCount(1);await page.getByRole('button',{name:'Browse Indiranagar',exact:true}).click();await expect(page.locator('.promoted-card')).toHaveCount(0);});
test('refund guarantee distinguishes zero and positive finalized bookings',async({page})=>{await page.goto('/#/host/promotions');await expect(page.getByText('Eligible for 100% advertising fee refund',{exact:false})).toBeVisible();await expect(page.getByText('Advertising fee retained',{exact:false})).toBeVisible();await expect(page.getByText('No actual refund issued.',{exact:false})).toBeVisible();});

test('neighbourhood search, selection and sponsored strip order',async({page})=>{await page.goto('/#/');await expect(page.getByRole('region',{name:'Sponsored events',exact:true})).toHaveCount(0);await page.getByRole('searchbox',{name:'Search neighbourhood'}).fill('white');await expect(page.getByRole('button',{name:'Browse Whitefield',exact:true})).toBeVisible();await expect(page.getByRole('button',{name:'Browse Koramangala',exact:true})).toHaveCount(0);await page.getByRole('button',{name:'Browse Whitefield',exact:true}).click();await expect(page.getByRole('button',{name:'Browse Whitefield',exact:true})).toHaveAttribute('aria-pressed','true');await expect(page.getByRole('region',{name:'Sponsored events',exact:true})).toHaveCount(0);await page.getByRole('button',{name:'Browse Koramangala',exact:true}).click();await expect(page.getByRole('region',{name:'Sponsored events',exact:true})).toBeVisible();await expect(page.locator('.hero + .homepage-sponsored + .neighbourhood-panel')).toHaveCount(1);await page.getByRole('button',{name:'Clear area',exact:true}).click();await expect(page.getByRole('region',{name:'Sponsored events',exact:true})).toHaveCount(0);await page.getByRole('button',{name:'View all neighbourhoods',exact:false}).click();await expect(page.getByRole('button',{name:'Browse Hebbal',exact:true})).toBeVisible();});

test('coffee event detail is readable and joining remains payment deferred',async({page})=>{await page.goto('/#/event/coffee-1');await expect(page.getByRole('heading',{name:'Bengaluru Coffee Mixer',exact:true})).toBeVisible();await expect(page.getByRole('heading',{name:'What’s the plan?'})).toBeVisible();await expect(page.getByRole('heading',{name:'How it works'})).toBeVisible();await expect(page.getByRole('heading',{name:'What’s included'})).toBeVisible();await expect(page.getByRole('heading',{name:'Meet your host'})).toBeVisible();await expect(page.getByText('Exact meeting point is shared only with confirmed attendees.')).toBeVisible();await page.getByRole('link',{name:'Join event'}).click();await expect(page.getByText('Payment model pending a decision.',{exact:false})).toBeVisible();});

test('lime event design is route scoped and artwork matches the category',async({page})=>{for(const e of fixtures){await page.goto('/#/event/'+e.id);await expect(page.locator('.event-theme')).toBeVisible();await expect(page.locator('.experience-cover img')).toHaveAttribute('src',new RegExp('/thumbnails/'+e.category+'-'));await expect(page.locator('.experience-facts')).toBeVisible();}await page.goto('/#/');await expect(page.locator('.event-theme')).toHaveCount(0);});

test('approved lime hero and black join bar follow the reference layout',async({page})=>{await page.goto('/#/event/coffee-1');await expect(page.locator('.experience-hero')).toHaveCSS('background-color','rgb(230, 253, 85)');await expect(page.locator('.experience-booking')).toHaveCSS('background-color','rgb(28, 28, 28)');await expect(page.locator('.experience-hero + .experience-facts + .experience-booking')).toHaveCount(1);await expect(page.getByRole('button',{name:'Share event'})).toBeVisible();const save=page.getByRole('button',{name:'Save event for this session'});await save.click();await expect(save).toHaveAttribute('aria-pressed','true');await save.click();await expect(save).toHaveAttribute('aria-pressed','false');});
