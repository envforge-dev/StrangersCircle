import {useEffect,useRef,useState} from 'react';
import {cropRectangle,validateCover,type CustomCover} from './coverModel';
import './cover.css';
export function CoverPicker({cover,onChange}:{cover?:CustomCover;onChange:(value:CustomCover|undefined)=>void}){
 const [image,setImage]=useState<HTMLImageElement|null>(null),[error,setError]=useState(''),[zoom,setZoom]=useState(1),[x,setX]=useState(50),[y,setY]=useState(50);
 const [busy,setBusy]=useState(false);
 const canvas=useRef<HTMLCanvasElement>(null),revision=useRef(0),input=useRef<HTMLInputElement>(null);
 useEffect(()=>()=>{revision.current++;},[]);
 function draw(target:HTMLCanvasElement){
  if(!image)return false;
  const ctx=target.getContext('2d');if(!ctx)return false;
  const r=cropRectangle(image.naturalWidth,image.naturalHeight,zoom,x,y);
  ctx.fillStyle='#ffffff';ctx.fillRect(0,0,target.width,target.height);
  ctx.drawImage(image,r.sx,r.sy,r.sw,r.sh,0,0,target.width,target.height);return true;
 }
 useEffect(()=>{if(canvas.current&&image)draw(canvas.current);},[image,zoom,x,y]);
 async function select(file:File|undefined){
  if(!file)return;const token=++revision.current;setError('');setImage(null);setBusy(false);
  const issue=validateCover(file);if(issue){setError(issue);return;}
  const url=URL.createObjectURL(file);setBusy(true);
  try{const img=new Image();img.src=url;await img.decode();if(token!==revision.current)return;
    if(img.naturalWidth<320||img.naturalHeight<180||img.naturalWidth>6000||img.naturalHeight>6000){setError('Use an image between 320 × 180 and 6000 × 6000 pixels.');return;}
    setZoom(1);setX(50);setY(50);setImage(img);
  }catch{if(token===revision.current)setError('This image could not be read. Choose another file.');}
  finally{URL.revokeObjectURL(url);if(token===revision.current)setBusy(false);}
 }
 function apply(){
  const target=document.createElement('canvas');target.width=960;target.height=540;
  try{if(!draw(target))throw Error('crop unavailable');const dataUrl=target.toDataURL('image/jpeg',.86);if(!dataUrl.startsWith('data:image/jpeg;base64,'))throw Error('encode failed');onChange({dataUrl,status:'pending'});setImage(null);setError('');if(input.current)input.current.value='';}
  catch{setError('Could not crop this image. Try another photo.');}
 }
 function remove(){revision.current++;setBusy(false);setImage(null);setError('');if(input.current)input.current.value='';onChange(undefined);}
 return <fieldset className="cover-picker"><legend>Custom event cover (optional)</legend><p>Use an original event photo, venue image or poster. A built-in illustration remains the fallback until the custom cover is approved.</p><label>Upload custom thumbnail<input ref={input} type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>{void select(e.target.files?.[0]);}}/></label><small>JPG, PNG or WebP · maximum 5 MB · 16:9 crop</small>{busy&&<p role="status">Reading image…</p>}{error&&<p className="cover-error" role="alert">{error}</p>}{image&&<div className="crop-controls"><canvas ref={canvas} width={960} height={540} aria-label="16:9 crop preview"/><label>Zoom<input type="range" min={1} max={3} step={.05} value={zoom} onChange={e=>setZoom(Number(e.target.value))}/></label><label>Horizontal position<input type="range" min={0} max={100} value={x} onChange={e=>setX(Number(e.target.value))}/></label><label>Vertical position<input type="range" min={0} max={100} value={y} onChange={e=>setY(Number(e.target.value))}/></label><button type="button" className="button" onClick={apply}>Use this crop</button></div>}{cover&&<><img className="custom-cover" src={cover.dataUrl} alt="Private custom cover preview"/><p role="status">Cover status: {cover.status==='pending'?'Pending moderation':cover.status==='approved'?'Approved (sample)':'Rejected — fallback illustration shown publicly'}</p>{cover.reason&&<p>{cover.reason}</p>}<button type="button" className="cover-remove" onClick={remove}>Remove custom image</button></>}<small>Development preview only. Files are processed locally, not uploaded or stored on a server. Use sample images and only content you have permission to use.</small></fieldset>;
}
