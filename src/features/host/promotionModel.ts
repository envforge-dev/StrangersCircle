export type Campaign={id:string;eventId:string;status:'pending'|'approved'|'rejected';payment:'unpaid'|'confirmed';startsAt:number;endsAt:number;reason?:string};
export function isPromotionVisible(c:Campaign,eventStatus:string|undefined,now:number){
 return c.status==='approved'&&c.payment==='confirmed'&&eventStatus==='Published'&&Number.isFinite(c.startsAt)&&Number.isFinite(c.endsAt)&&c.startsAt<=now&&now<c.endsAt;
}
export function campaignLabel(c:Campaign,eventStatus:string|undefined,now:number){
 if(c.status==='rejected')return 'Rejected';
 if(eventStatus!=='Published')return 'Event unavailable';
 if(c.status==='pending')return 'Awaiting moderation';
 if(c.payment!=='confirmed')return 'Awaiting verified advance payment';
 if(now>=c.endsAt)return 'Ended';
 if(now<c.startsAt)return 'Scheduled';
 return 'Active (sample)';
}
