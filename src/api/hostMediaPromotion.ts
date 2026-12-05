// Proposed frontend contracts only. Backend chooses storage, moderation and advertising checkout.
export interface CoverUploadResult {assetId:string;status:'pending'|'approved'|'rejected';approvedUrl?:string;reason?:string}
export interface CoverPort {uploadCover(eventId:string,image:Blob):Promise<CoverUploadResult>;getCoverStatus(eventId:string):Promise<CoverUploadResult>}
export interface PromotionQuote {quoteId:string;amountMinor:number;currency:string;startsAt:string;endsAt:string;expiresAt:string}
export interface PromotionStatus {campaignId:string;status:'pending'|'approved'|'rejected';paymentStatus:'unpaid'|'confirmed'|'failed'|'refunded';startsAt:string;endsAt:string}
export interface PromotionPort {requestReview(eventId:string):Promise<PromotionStatus>;getQuote(campaignId:string):Promise<PromotionQuote>;getStatus(campaignId:string):Promise<PromotionStatus>}
// Backend: enforce host ownership/KYC, published and eligible event, cover moderation, slot availability,
// authoritative price and currency, server-verified advance payment, expiry and cancellation/takedown.
// Never authorize placement based on browser state, payment redirects or host-reported success.
