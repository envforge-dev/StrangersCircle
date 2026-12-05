export type CoverStatus='pending'|'approved'|'rejected';
export type CustomCover={dataUrl:string;status:CoverStatus;reason?:string};
export const COVER_TYPES=['image/jpeg','image/png','image/webp'];
export const COVER_MAX_BYTES=5*1024*1024;
export function validateCover(file:{type:string;size:number}):string|undefined{
 if(!COVER_TYPES.includes(file.type))return 'Choose a JPG, PNG or WebP image.';
 if(file.size<=0||file.size>COVER_MAX_BYTES)return 'Choose a non-empty image up to 5 MB.';
}
export function cropRectangle(width:number,height:number,zoom:number,x:number,y:number){
 const z=Math.min(3,Math.max(1,zoom)),ratio=16/9;
 const w=Math.min(width,height*ratio)/z,h=w/ratio;
 return {sx:(width-w)*Math.min(100,Math.max(0,x))/100,sy:(height-h)*Math.min(100,Math.max(0,y))/100,sw:w,sh:h};
}
export const visibleCustomCover=(cover:CustomCover|undefined)=>cover?.status==='approved'?cover.dataUrl:undefined;
