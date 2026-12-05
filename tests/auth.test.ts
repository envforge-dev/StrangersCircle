import {describe,it,expect} from 'vitest';
import {isIndianPhone,isOtpFormat,isSafeSocialLink,photoError,validateProfile,type ProfileDraft} from '../src/features/auth/validation';
const valid:ProfileDraft={firstName:'Sample',adultConfirmed:true,communityAccepted:true,interests:['Board games'],socialLink:'',photo:{type:'image/png',size:1024} as File};
describe('attendee onboarding validation',()=>{
 it('validates Indian phone format',()=>{expect(isIndianPhone('9000000000')).toBe(true);expect(isIndianPhone('1234567890')).toBe(false);expect(isIndianPhone('9000')).toBe(false);});
 it('requires six numeric OTP digits',()=>{expect(isOtpFormat('123456')).toBe(true);expect(isOtpFormat('12a456')).toBe(false);expect(isOtpFormat('12345')).toBe(false);});
 it('accepts optional secure social URL only',()=>{expect(isSafeSocialLink('')).toBe(true);expect(isSafeSocialLink('https://example.com/profile')).toBe(true);expect(isSafeSocialLink('javascript:alert(1)')).toBe(false);expect(isSafeSocialLink('https://user:pass@example.com')).toBe(false);});
 it('rejects missing, empty, large or unsupported images',()=>{expect(photoError(null)).toBeTruthy();expect(photoError({size:0,type:'image/png'})).toBeTruthy();expect(photoError({size:6*1024*1024,type:'image/jpeg'})).toBeTruthy();expect(photoError({size:10,type:'image/svg+xml'})).toBeTruthy();expect(photoError({size:10,type:'image/webp'})).toBeUndefined();});
 it('requires first name, adult confirmation, interests and photo',()=>{expect(Object.keys(validateProfile({...valid,firstName:' ',adultConfirmed:false,communityAccepted:false,interests:[],photo:null}))).toEqual(expect.arrayContaining(['firstName','adultConfirmed','communityAccepted','interests','photo']));});
 it('accepts a completed sample draft',()=>expect(validateProfile(valid)).toEqual({}));
});
