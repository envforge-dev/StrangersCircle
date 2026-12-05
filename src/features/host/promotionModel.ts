// Development view model. Authoritative delivery, attribution and refunds are backend-owned.
export const promotionAreas=['Indiranagar','Koramangala','HSR Layout','Whitefield','Jayanagar','JP Nagar','BTM Layout','Electronic City','Marathahalli','Hebbal','Yelahanka','Malleshwaram','Church Street','Cubbon Park'] as const;
export type PromotionArea=typeof promotionAreas[number];
export const isPromotionArea=(value:string):value is PromotionArea=>promotionAreas.some(a=>a===value);
export type Campaign={id:string;eventId:string;area:PromotionArea;status:'pending'|'approved'|'rejected';payment:'unpaid'|'confirmed';startsAt:number;endsAt:number;reason?:string;feeMinor?:number;eligibleBookings?:number;attributionFinal?:boolean;delivery?:'complete'|'failed'|'pending';hostCancelled?:boolean;refundStatus?:'none'|'processing'|'refunded'|'failed'};
export function isPromotionVisible(c:Campaign,eventStatus:string|undefined,now:number,area:string){
 return isPromotionArea(area)&&c.area===area&&c.status==='approved'&&c.payment==='confirmed'&&eventStatus==='Published'&&Number.isFinite(c.startsAt)&&Number.isFinite(c.endsAt)&&c.startsAt<=now&&now<c.endsAt&&!c.hostCancelled;
}
export function campaignLabel(c:Campaign,eventStatus:string|undefined,now:number){
 if(c.status==='rejected')return 'Rejected';
 if(c.status==='pending')return 'Awaiting moderation';
 if(c.payment!=='confirmed')return 'Awaiting verified advance payment';
 if(c.hostCancelled||eventStatus==='Cancelled')return 'Cancelled — review required';
 if(now>=c.endsAt)return 'Ended';
 if(eventStatus!=='Published')return 'Event unavailable';
 if(now<c.startsAt)return 'Scheduled';
 return 'Active (sample)';
}
export type RefundDecision='unpaid'|'pending'|'review'|'full'|'none';
export function refundDecision(c:Campaign,now:number,eventStatus?:string):RefundDecision{
 if(c.payment!=='confirmed')return 'unpaid';
 if(c.hostCancelled||eventStatus==='Cancelled'||c.status!=='approved')return 'review';
 if(!Number.isFinite(c.endsAt)||now<c.endsAt)return 'pending';
 if(!Number.isSafeInteger(c.feeMinor)||c.feeMinor!<=0)return 'review';
 if(c.delivery==='failed')return 'full';
 if(c.delivery!=='complete'||!c.attributionFinal||!Number.isSafeInteger(c.eligibleBookings)||c.eligibleBookings!<0)return 'pending';
 return c.eligibleBookings===0?'full':'none';
}
export function refundLabel(c:Campaign,now:number,eventStatus?:string){
 if(c.refundStatus==='refunded')return 'Refunded (sample status)';
 if(c.refundStatus==='processing')return 'Refund processing (sample status)';
 if(c.refundStatus==='failed')return 'Refund failed — review required';
 return {unpaid:'No advertising payment',pending:'Awaiting campaign outcome',review:'Manual review required',full:'Eligible for 100% advertising fee refund',none:'Advertising fee retained'}[refundDecision(c,now,eventStatus)];
}
