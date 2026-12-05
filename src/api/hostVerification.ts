// Proposed frontend boundary, pending backend agreement. No provider credentials or URLs.
import type {HostStatus} from '../features/review/reviewModel';
export type IdentityMethod='digilocker'|'alternative';
export type HostVerificationState={status:HostStatus;providerReference?:string;reasonCode?:string;updatedAt?:string};
export type VerificationSession={sessionId:string;redirectUrl:string;expiresAt:string};
export interface HostVerificationPort {
 beginIdentityVerification(method:IdentityMethod,consentVersion:string):Promise<VerificationSession>;
 getVerificationStatus():Promise<HostVerificationState>;
}
// Server creates the authorized session and validates callback/webhook results.
// Frontend must validate redirect origins against an agreed allowlist; never accept an arbitrary URL.
// No real identity documents or selfies in preview, storage or query strings.
