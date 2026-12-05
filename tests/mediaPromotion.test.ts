import {describe,it,expect} from 'vitest';
import {validateCover,cropRectangle,visibleCustomCover} from '../src/features/host/coverModel';
import {isPromotionVisible,campaignLabel,refundDecision,type Campaign} from '../src/features/host/promotionModel';
describe('custom covers',()=>{
 it('rejects unsupported and oversized images',()=>{expect(validateCover({type:'image/svg+xml',size:123})).toBeTruthy();expect(validateCover({type:'image/png',size:6*1024*1024})).toBeTruthy();expect(validateCover({type:'image/jpeg',size:0})).toBeTruthy();expect(validateCover({type:'image/webp',size:123})).toBeUndefined();});
 it('calculates a bounded 16:9 crop',()=>{for(const [w,h] of [[960,540],[480,960],[2000,500]]){for(const z of [1,2,3]){const r=cropRectangle(w,h,z,100,100);expect(r.sw/r.sh).toBeCloseTo(16/9);expect(r.sx+r.sw).toBeLessThanOrEqual(w+.000001);expect(r.sy+r.sh).toBeLessThanOrEqual(h+.000001);}}});
 it('only uses approved custom covers publicly',()=>{const dataUrl='data:image/jpeg;base64,sample';expect(visibleCustomCover({dataUrl,status:'pending'})).toBeUndefined();expect(visibleCustomCover({dataUrl,status:'rejected'})).toBeUndefined();expect(visibleCustomCover({dataUrl,status:'approved'})).toBe(dataUrl);});
});
describe('homepage placement',()=>{const c:Campaign={id:'demo',eventId:'demo-event',area:'Koramangala',status:'approved',payment:'confirmed',startsAt:100,endsAt:200};
 it('requires approval, paid status, published event and active time',()=>{expect(isPromotionVisible(c,'Published',150,'Koramangala')).toBe(true);expect(isPromotionVisible({...c,payment:'unpaid'},'Published',150,'Koramangala')).toBe(false);expect(isPromotionVisible({...c,status:'pending'},'Published',150,'Koramangala')).toBe(false);expect(isPromotionVisible({...c,status:'rejected'},'Published',150,'Koramangala')).toBe(false);expect(isPromotionVisible(c,'Cancelled',150,'Koramangala')).toBe(false);expect(isPromotionVisible(c,'Published',99,'Koramangala')).toBe(false);expect(isPromotionVisible(c,'Published',200,'Koramangala')).toBe(false);});
 it('does not treat approval as payment',()=>expect(campaignLabel({...c,payment:'unpaid'},'Published',150)).toBe('Awaiting verified advance payment'));
});

describe('local campaign and refund guarantee',()=>{const c:Campaign={id:'c',eventId:'e',area:'Koramangala',status:'approved',payment:'confirmed',startsAt:100,endsAt:200,feeMinor:29900,delivery:'complete',eligibleBookings:0,attributionFinal:true};
 it('matches exact selected area only',()=>{expect(isPromotionVisible(c,'Published',150,'Koramangala')).toBe(true);expect(isPromotionVisible(c,'Published',150,'Whitefield')).toBe(false);expect(isPromotionVisible(c,'Published',150,'')).toBe(false);});
 it('requires campaign completion and finalized count',()=>{expect(refundDecision(c,199)).toBe('pending');expect(refundDecision({...c,attributionFinal:false},201)).toBe('pending');expect(refundDecision({...c,eligibleBookings:undefined},201)).toBe('pending');});
 it('refunds zero eligible bookings, not positive counts',()=>{expect(refundDecision(c,201)).toBe('full');expect(refundDecision({...c,eligibleBookings:1},201)).toBe('none');});
 it('does not auto-refund cancelled, unpaid or unverified fee campaigns',()=>{expect(refundDecision(c,201,'Cancelled')).toBe('review');expect(refundDecision({...c,hostCancelled:true},201)).toBe('review');expect(refundDecision({...c,payment:'unpaid'},201)).toBe('unpaid');expect(refundDecision({...c,feeMinor:undefined},201)).toBe('review');});
 it('covers platform delivery failure',()=>expect(refundDecision({...c,delivery:'failed',eligibleBookings:undefined,attributionFinal:false},201)).toBe('full'));
});
