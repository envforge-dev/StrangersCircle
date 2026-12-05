import {describe,it,expect} from 'vitest';
import {validateCover,cropRectangle,visibleCustomCover} from '../src/features/host/coverModel';
import {isPromotionVisible,campaignLabel,type Campaign} from '../src/features/host/promotionModel';
describe('custom covers',()=>{
 it('rejects unsupported and oversized images',()=>{expect(validateCover({type:'image/svg+xml',size:123})).toBeTruthy();expect(validateCover({type:'image/png',size:6*1024*1024})).toBeTruthy();expect(validateCover({type:'image/jpeg',size:0})).toBeTruthy();expect(validateCover({type:'image/webp',size:123})).toBeUndefined();});
 it('calculates a bounded 16:9 crop',()=>{for(const [w,h] of [[960,540],[480,960],[2000,500]]){for(const z of [1,2,3]){const r=cropRectangle(w,h,z,100,100);expect(r.sw/r.sh).toBeCloseTo(16/9);expect(r.sx+r.sw).toBeLessThanOrEqual(w+.000001);expect(r.sy+r.sh).toBeLessThanOrEqual(h+.000001);}}});
 it('only uses approved custom covers publicly',()=>{const dataUrl='data:image/jpeg;base64,sample';expect(visibleCustomCover({dataUrl,status:'pending'})).toBeUndefined();expect(visibleCustomCover({dataUrl,status:'rejected'})).toBeUndefined();expect(visibleCustomCover({dataUrl,status:'approved'})).toBe(dataUrl);});
});
describe('homepage placement',()=>{const c:Campaign={id:'demo',eventId:'demo-event',status:'approved',payment:'confirmed',startsAt:100,endsAt:200};
 it('requires approval, paid status, published event and active time',()=>{expect(isPromotionVisible(c,'Published',150)).toBe(true);expect(isPromotionVisible({...c,payment:'unpaid'},'Published',150)).toBe(false);expect(isPromotionVisible({...c,status:'pending'},'Published',150)).toBe(false);expect(isPromotionVisible({...c,status:'rejected'},'Published',150)).toBe(false);expect(isPromotionVisible(c,'Cancelled',150)).toBe(false);expect(isPromotionVisible(c,'Published',99)).toBe(false);expect(isPromotionVisible(c,'Published',200)).toBe(false);});
 it('does not treat approval as payment',()=>expect(campaignLabel({...c,payment:'unpaid'},'Published',150)).toBe('Awaiting verified advance payment'));
});
