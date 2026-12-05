// Proposed frontend port. The backend team will supply the real transport,
// wire schemas, session mechanism and authorization. No endpoint is assumed.
import type { ProfileDraft } from '../features/auth/validation';
export interface AuthChallenge { challengeId:string; expiresAt:string; resendAfter:string }
export type AccountRole = 'attendee'|'host'|'admin';
export interface AccountSession { userId:string; roles:AccountRole[]; profileComplete:boolean }
export interface AuthPort {
 requestOtp(phoneE164:string):Promise<AuthChallenge>;
 verifyOtp(challengeId:string,code:string):Promise<AccountSession>;
 saveAttendeeProfile(draft:ProfileDraft):Promise<void>;
 signOut():Promise<void>;
}
export const authIntegrationAvailable = false;
