import {describe,it,expect} from 'vitest';
import {reviewRoutes} from '../src/features/review/routes';
import {canBookPreview,canCheckIn,canCreateEvent,holdRemaining,eventFormValid,hasReason,type ReviewBooking,type PreviewEvent} from '../src/features/review/reviewModel';
const booking:ReviewBooking={eventId:'coffee-1',reference:'DEMO',status:'confirmed',checkedIn:false};
describe('preview rules',()=>{
 it('registers unique review routes',()=>expect(new Set(reviewRoutes.map(r=>r.path)).size).toBe(reviewRoutes.length));
 it('requires identity approval in nonfinancial development preview',()=>{expect(canCreateEvent('APPROVED')).toBe(true);expect(canCreateEvent('NOT_STARTED')).toBe(false);expect(canCreateEvent('NEEDS_REVIEW')).toBe(false);});
 it('blocks duplicates, sold out and expired holds',()=>{expect(canBookPreview([booking],'coffee-1',4,60)).toBe(false);expect(canBookPreview([],'coffee-1',0,60)).toBe(false);expect(canBookPreview([],'coffee-1',4,0)).toBe(false);expect(canBookPreview([],'coffee-1',4,60)).toBe(true);});
 it('clamps expired countdown',()=>{expect(holdRemaining(10000,11000)).toBe(0);expect(holdRemaining(10000,0)).toBe(10);});
 it('rejects duplicate or cancelled check-ins',()=>{expect(canCheckIn(booking)).toBe(true);expect(canCheckIn({...booking,checkedIn:true})).toBe(false);expect(canCheckIn({...booking,status:'cancelled'})).toBe(false);expect(canCheckIn(undefined)).toBe(false);});
 it('requires meaningful reasons',()=>{expect(hasReason('  ')).toBe(false);expect(hasReason('Sample reason')).toBe(true);});
 it('rejects invalid seat cap and incomplete draft',()=>{const e={title:'Test',category:'coffee',area:'Area',description:'Description',date:'2026-12-12',time:'10:00',meeting:'Place',seats:4,price:499,policy:'Flexible',inclusions:'Coffee',rules:'Respect',thumbnailId:'coffee-coffee-cups-pair',status:'Draft'} as PreviewEvent;expect(eventFormValid(e)).toBe(true);expect(eventFormValid({...e,seats:26})).toBe(false);expect(eventFormValid({...e,meeting:''})).toBe(false);});
});