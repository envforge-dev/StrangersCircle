// Pure development preview rules. These are NOT production booking/authorization rules.
export type BookingStatus='confirmed'|'cancelled';
export type HostStatus='NOT_STARTED'|'IN_PROGRESS'|'NEEDS_REVIEW'|'APPROVED'|'REJECTED';
export type ReviewBooking={eventId:string;status:BookingStatus;reference:string;checkedIn:boolean};
import type {CustomCover} from '../host/coverModel';
export type PreviewEvent={id?:string;cover?:CustomCover;title:string;category:string;area:string;description:string;date:string;time:string;meeting:string;seats:number;price:number;policy:string;inclusions:string;rules:string;thumbnailId:string;status:'Draft'|'Published'|'Cancelled'|'Completed'};
export const canCreateEvent=(kyc:HostStatus)=>kyc==='APPROVED';
export const holdRemaining=(deadline:number,now:number)=>Math.max(0,Math.ceil((deadline-now)/1000));
export const canBookPreview=(bookings:ReviewBooking[],eventId:string,seats:number,remaining:number)=>seats>0&&remaining>0&&!bookings.some(b=>b.eventId===eventId&&b.status==='confirmed');
export const canCheckIn=(b:ReviewBooking|undefined)=>!!b&&b.status==='confirmed'&&!b.checkedIn;
export const hasReason=(reason:string)=>reason.trim().length>=3;
export const eventFormValid=(e:PreviewEvent)=>!!(e.title.trim()&&e.description.trim()&&e.area.trim()&&e.date&&e.time&&e.meeting.trim()&&e.inclusions.trim()&&e.rules.trim()&&e.thumbnailId&&Number.isInteger(e.seats)&&e.seats>=4&&e.seats<=25&&Number.isFinite(e.price)&&e.price>0);
