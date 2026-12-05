export const interestOptions = ['Coffee & conversations','Board games','Wellness','Day trips','Creative workshops','Food & dining'] as const;
export type Interest = typeof interestOptions[number];
export interface ProfileDraft { firstName:string; adultConfirmed:boolean; communityAccepted:boolean; interests:Interest[]; socialLink:string; photo:File|null }
export const isIndianPhone = (value:string) => /^[6-9]\d{9}$/.test(value.trim());
export const isOtpFormat = (value:string) => /^\d{6}$/.test(value);
export const isSafeSocialLink = (value:string) => {
 if (!value.trim()) return true;
 try { const url=new URL(value.trim()); return url.protocol==='https:' && !!url.hostname && !url.username && !url.password; } catch { return false; }
};
export const allowedPhotoTypes = ['image/jpeg','image/png','image/webp'];
// Provisional UI limit only; backend must validate type, contents, size and access.
export function photoError(file:Pick<File,'type'|'size'>|null):string|undefined {
 if (!file) return 'Choose a profile photo.';
 if (!allowedPhotoTypes.includes(file.type)) return 'Choose a JPG, PNG or WebP image.';
 if (file.size===0 || file.size>5*1024*1024) return 'Choose a non-empty image up to 5 MB.';
}
export function validateProfile(draft:ProfileDraft) {
 const errors:Partial<Record<keyof ProfileDraft,string>>={};
 if (!draft.firstName.trim() || draft.firstName.trim().length>60) errors.firstName='Enter your first name (up to 60 characters).';
 if (!draft.adultConfirmed) errors.adultConfirmed='You must confirm that you are 18 or older.';
 if (!draft.communityAccepted) errors.communityAccepted='Accept the sample community guidelines before continuing.';
 if (!draft.interests.length || draft.interests.some(i=>!interestOptions.includes(i))) errors.interests='Choose at least one available interest.';
 if (!isSafeSocialLink(draft.socialLink)) errors.socialLink='Enter an HTTPS social link, or leave this blank.';
 const photo=photoError(draft.photo); if(photo) errors.photo=photo;
 return errors;
}
