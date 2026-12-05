import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { interestOptions, isIndianPhone, isOtpFormat, validateProfile, photoError, type ProfileDraft, type Interest } from './validation';
import { authIntegrationAvailable } from '../../api/auth';
import './account.css';

type Step = 'phone'|'otp'|'setup'|'complete';
const previewEnabled = import.meta.env.DEV;
const emptyDraft=():ProfileDraft=>({firstName:'',adultConfirmed:false,communityAccepted:false,interests:[],socialLink:'',photo:null});
const demoOtp='123456';
export function AttendeeAccount(){
 const [step,setStep]=useState<Step>('phone');
 const [phone,setPhone]=useState('');
 const [otp,setOtp]=useState('');
 const [issue,setIssue]=useState('');
 const [resendAt,setResendAt]=useState(0);
 const [now,setNow]=useState(()=>Date.now());
 const [draft,setDraft]=useState<ProfileDraft>(emptyDraft);
 const [errors,setErrors]=useState<ReturnType<typeof validateProfile>>({});
 const [photoUrl,setPhotoUrl]=useState('');
 useEffect(()=>{ if(step!=='otp') return; const timer=window.setInterval(()=>setNow(Date.now()),1000); return ()=>window.clearInterval(timer); },[step]);
 useEffect(()=>{ if(!draft.photo){setPhotoUrl('');return;} const url=URL.createObjectURL(draft.photo);setPhotoUrl(url);return ()=>URL.revokeObjectURL(url); },[draft.photo]);
 function go(next:Step){setIssue('');setStep(next);}
 function request(e:FormEvent){e.preventDefault();if(!previewEnabled){setIssue('Phone authentication is not connected.');return;}if(!isIndianPhone(phone)){setIssue('Enter a 10-digit Indian mobile number.');return;}setOtp('');const time=Date.now();setNow(time);setResendAt(time+30000);go('otp');}
 function verify(e:FormEvent){e.preventDefault();if(!previewEnabled)return;if(!isOtpFormat(otp)||otp!==demoOtp){setIssue('Enter the six-digit preview code shown above.');return;}go('setup');}
 function resend(){if(!previewEnabled||Date.now()<resendAt)return;setOtp('');const time=Date.now();setNow(time);setResendAt(time+30000);setIssue('Preview code reset. No SMS was sent.');}
 function edit<K extends keyof ProfileDraft,>(key:K,value:ProfileDraft[K]){setDraft(prev=>({...prev,[key]:value}));setErrors(prev=>({...prev,[key]:undefined}));}
 function toggleInterest(value:Interest){edit('interests',draft.interests.includes(value)?draft.interests.filter(i=>i!==value):[...draft.interests,value]);}
 function save(e:FormEvent){e.preventDefault();if(!previewEnabled)return;const next=validateProfile(draft);setErrors(next);if(Object.keys(next).length){setIssue('Please complete the highlighted profile fields.');return;}go('complete');}
 function reset(){setPhone('');setOtp('');setDraft(emptyDraft());setErrors({});go('phone');}
 const seconds=Math.max(0,Math.ceil((resendAt-now)/1000));
 return <div className="account-layout"><div className="account-art"><img src={import.meta.env.BASE_URL+'brand/hero.png'} alt="Illustrated friends spending time together"/><h2>Good company starts here.</h2><p>Go solo. Find your people.</p></div><section className="account-panel" aria-labelledby="account-title">
 <Link className="account-back" to="/">← Back to home</Link>{previewEnabled&&<p><Link className="account-back" to="/review">Review all pages →</Link></p>}
 {!previewEnabled&&!authIntegrationAvailable ? <><h1 id="account-title">Sign in to StrangerCircle</h1><p>Phone sign-in and profile services are not connected yet.</p><p className="notice" role="status">No account can be created until the backend is available.</p><Link className="button" to="/explore">Explore events →</Link></> : <>
 <p className="account-preview-note" role="status">Development preview · no SMS, uploads or real account creation. Use sample details only. Data stays in this screen and is discarded on leaving.</p>
 {step!=='complete'&&<div className="account-steps" aria-label={'Step '+({phone:1,otp:2,setup:3}[step])+' of 3'}>{['phone','otp','setup'].map((s,i)=><span key={s} className={s===step?'current':''}>{i+1}</span>)}</div>}
 {step==='phone'&&<><h1 id="account-title">Let's get you in.</h1><p>Sign up or sign in using your mobile number.</p><form onSubmit={request} noValidate><label htmlFor="phone">Mobile number</label><div className="phone-input"><span aria-hidden="true">+91</span><input id="phone" type="tel" autoComplete="off" inputMode="numeric" maxLength={10} value={phone} onChange={e=>{setPhone(e.target.value.replace(/\D/g,''));setIssue('');}} placeholder="10-digit sample number" required aria-invalid={!!issue}/></div><button className="button" type="submit">Continue →</button></form></>}
 {step==='otp'&&<><h1 id="account-title">Enter your code.</h1><p>Preview for +91 ••••••{phone.slice(-4)}. Use code <strong>{demoOtp}</strong>.</p><button type="button" className="account-text-button" onClick={()=>go('phone')}>Change number</button><form onSubmit={verify} noValidate><label htmlFor="otp">6-digit code</label><input id="otp" className="otp-input" inputMode="numeric" autoComplete="off" maxLength={6} value={otp} onChange={e=>{setOtp(e.target.value.replace(/\D/g,''));setIssue('');}} required aria-invalid={!!issue}/><button className="button" type="submit">Verify preview code →</button></form><button type="button" className="account-text-button" disabled={seconds>0} onClick={resend}>{seconds>0?'Resend in '+seconds+'s':'Resend preview code'}</button></>}
 {step==='setup'&&<><h1 id="account-title">Make it yours.</h1><p>Tell us a little about yourself.</p><form onSubmit={save} noValidate>
 <label htmlFor="photo">Profile photo</label><div className="photo-row"><div className="photo-preview">{photoUrl?<img src={photoUrl} alt="Selected sample profile photo"/>:<span aria-hidden="true">＋</span>}</div><div><input id="photo" type="file" accept="image/jpeg,image/png,image/webp" aria-describedby="photo-help" aria-invalid={!!errors.photo} onChange={e=>{const file=e.target.files?.[0]??null;const message=photoError(file);edit('photo',message?null:file);if(message)setErrors(prev=>({...prev,photo:message}));}}/><small id="photo-help">JPG, PNG or WebP · up to 5 MB · preview only</small></div></div>{errors.photo&&<p className="field-error">{errors.photo}</p>}
 <label htmlFor="first-name">First name</label><input id="first-name" maxLength={60} value={draft.firstName} onChange={e=>edit('firstName',e.target.value)} placeholder="Your first name" aria-invalid={!!errors.firstName}/>{errors.firstName&&<p className="field-error">{errors.firstName}</p>}
 <fieldset><legend>What are you into?</legend><div className="interest-grid">{interestOptions.map(value=><label key={value} className={draft.interests.includes(value)?'interest selected':'interest'}><input type="checkbox" checked={draft.interests.includes(value)} onChange={()=>toggleInterest(value)}/><span>{value}</span></label>)}</div></fieldset>{errors.interests&&<p className="field-error">{errors.interests}</p>}
 <label htmlFor="social">Social link <small>(optional)</small></label><input id="social" type="url" value={draft.socialLink} maxLength={240} onChange={e=>edit('socialLink',e.target.value)} placeholder="https://…" aria-invalid={!!errors.socialLink}/>{errors.socialLink&&<p className="field-error">{errors.socialLink}</p>}
 <label className="age-check"><input type="checkbox" checked={draft.adultConfirmed} onChange={e=>edit('adultConfirmed',e.target.checked)}/>I confirm I am 18 or older.</label>{errors.adultConfirmed&&<p className="field-error">{errors.adultConfirmed}</p>}
 <details><summary>Sample community guidelines</summary><p>Respect others, ask for consent, avoid harassment, protect personal information and report safety concerns privately. Final legal and community policies require client approval.</p></details><label className="age-check"><input type="checkbox" checked={draft.communityAccepted} onChange={e=>edit('communityAccepted',e.target.checked)}/>I accept the sample community guidelines.</label>{errors.communityAccepted&&<p className="field-error">{errors.communityAccepted}</p>}<button className="button" type="submit">Preview my profile →</button></form></>}
 {step==='complete'&&<><h1 id="account-title">Hey, {draft.firstName.trim()}.</h1>{photoUrl&&<img className="account-avatar" src={photoUrl} alt="Sample profile"/>}<p>Your sample profile is ready. Nothing has been saved to a server.</p><div className="interest-grid">{draft.interests.map(i=><span className="interest selected" key={i}>{i}</span>)}</div><div className="account-actions"><button type="button" className="button" onClick={()=>go('setup')}>Edit preview</button><Link className="button" to="/explore">Explore events →</Link><Link to="/account/privacy">Your data and privacy →</Link><button type="button" className="account-text-button" onClick={reset}>Clear preview and start again</button></div></>}
 {issue&&<p className="field-error" role="alert">{issue}</p>}
 </>}
 </section></div>;
}
