// Proposed frontend contracts only. Backend chooses storage, moderation and advertising checkout.
export interface CoverUploadResult {assetId:string;status:'pending'|'approved'|'rejected';approvedUrl?:string;reason?:string}
export interface CoverPort {uploadCover(eventId:string,image:Blob):Promise<CoverUploadResult>;getCoverStatus(eventId:string):Promise<CoverUploadResult>}
export interface PromotionQuote {quoteId:string;targetAreaId:string;amountMinor:number;currency:string;startsAt:string;endsAt:string;expiresAt:string}
export interface PromotionStatus {campaignId:string;targetAreaId:string;eligibleBookingCount?:number;attributionFinal:boolean;refundEligibility:'pending'|'full'|'none'|'review';refundStatus:'none'|'processing'|'refunded'|'failed';refundAmountMinor?:number;status:'pending'|'approved'|'rejected';paymentStatus:'unpaid'|'confirmed'|'failed'|'refunded';startsAt:string;endsAt:string}
export interface PromotionPort {requestReview(eventId:string,targetAreaId:string):Promise<PromotionStatus>;getQuote(campaignId:string):Promise<PromotionQuote>;getStatus(campaignId:string):Promise<PromotionStatus>;getPlacements(targetAreaId:string):Promise<readonly {campaignId:string;eventId:string;targetAreaId:string}[]>}
// Backend: enforce host ownership/KYC, published and eligible event, cover moderation, slot availability,
// authoritative price and currency, server-verified advance payment, expiry and cancellation/takedown.
// Never authorize placement based on browser state, payment redirects or host-reported success.

// Use stable city/neighbourhood IDs, server-side exact matching, campaign-specific attribution and a separate advertising ledger.
// Finalize genuine confirmed, non-self, non-refunded attributed bookings after the agreed review window; never substitute missing counts with zero.
// Refund full original ad charge once per qualifying campaign; reconcile provider refund webhooks. Host cancellation or early removal requires review.
