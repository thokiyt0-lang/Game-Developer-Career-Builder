'use client'
import {useEffect,useRef} from 'react'

// Work in the original pixel grid so the collar stays locked to the armour.
const W=300,H=180,X=1060,Y=390
type Panel={x:number,top:number,bottom:number,tail:number}
function prepare(src:Uint8ClampedArray){
  const ground=src.slice(), panels:Panel[]=[]
  for(let x=38;x<=280;x++){
    const red:number[]=[]
    for(let y=52;y<144;y++){
      const k=4*(y*W+x)
      if(src[k]>1.22*src[k+2] && src[k]>1.55*src[k+1]) red.push(y)
    }
    if(!red.length) continue
    // Stitch the distant mountains behind the moving fabric, keeping the gap between tails.
    const split=x<186?red.findIndex((v,i)=>i>0 && v-red[i-1]>4):-1
    const groups=split<0?[red]:[red.slice(0,split),red.slice(split)]
    groups.forEach((rows,tail)=>{
      const top=rows[0],bottom=rows[rows.length-1]
      const a=4*((top-3)*W+x),b=4*((bottom+3)*W+x)
      for(let y=top-2;y<=bottom+2;y++){
        const t=(y-top+3)/(bottom-top+6)
        const k=4*(y*W+x)
        for(let c=0;c<3;c++)ground[k+c]=src[a+c]*(1-t)+src[b+c]*t
      }
      const seam=Math.round(86-0.14*(x-200))
      if(split<0 && x>=186 && seam>top && seam<bottom){
        panels.push({x,top,bottom:seam,tail:0},{x,top:seam,bottom,tail:1})
      }else panels.push({x,top,bottom,tail})
    })
  }
  // Blend across the small missing areas, keeping the original sky around them.
  const copy=ground.slice()
  for(let x=38;x<=263;x++)for(let y=46;y<146;y++){
    const k=4*(y*W+x)
    if(copy[k]===src[k] && copy[k+2]===src[k+2])continue
    for(let c=0;c<3;c++){
      const values=[]
      for(let dx=-5;dx<=5;dx++)values.push(copy[k+c+dx*4])
      ground[k+c]=values.sort((a,b)=>a-b)[5]
    }
  }
  return {ground,panels}
}
function paint(frame:ImageData,src:Uint8ClampedArray,cloth:ReturnType<typeof prepare>,t:number){
  const dst=frame.data
  dst.set(cloth.ground)
  // Gusts travel from right to left. The two hems separate beyond the shared fold.
  const gust=0.83+0.17*Math.sin(t*1.7)
  for(const {x,top,bottom,tail} of cloth.panels){
    const d=280-x,u=d/242,free=tail*Math.max(0,Math.min(1,(d-90)/66))
    const phase=d*.035-t*4.25+free*.83
    const bend=gust*u*(24*Math.sin(phase)+6*Math.sin(d*.068-t*6.1)+free*8*Math.cos(phase*1.6))
    const depth=u*Math.cos(phase)
    const light=1+.18*depth+.06*u*Math.sin(phase*2)
    const height=bottom-top+1
    const stretch=Math.round(free*4*Math.sin(phase))
    const count=Math.max(1,height+stretch)
    const start=top+Math.round(bend-stretch/2)
    for(let j=0;j<count;j++){
      const y=top+Math.floor(j*height/count)
      const k=4*(y*W+x),out=4*((start+j)*W+x)
      for(let c=0;c<3;c++)dst[out+c]=src[k+c]*light
    }
  }
}
export default function Cape(){
  const ref=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const canvas=ref.current,ctx=canvas?.getContext('2d')
    if(!canvas||!ctx)return
    const image=new Image()
    let id=0,visible=false,disposed=false,last=-100,time=0
    let render:((t:number)=>void)|undefined
    function tick(now:number){
      if(now-last>=1000/30){
        time+=Math.min(now-last,80)/1000
        render?.(time)
        last=now
      }
      id=requestAnimationFrame(tick)
    }
    function sync(){
      cancelAnimationFrame(id)
      if(!disposed&&visible&&render&&!document.hidden)id=requestAnimationFrame(tick)
    }
    const watch=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
    watch.observe(canvas)
    document.addEventListener('visibilitychange',sync)
    image.onload=()=>{
      if(disposed)return
      ctx.drawImage(image,X,Y,W,H,0,0,W,H)
      const src=ctx.getImageData(0,0,W,H).data,cloth=prepare(src),frame=ctx.createImageData(W,H)
      render=t=>{paint(frame,src,cloth,t);ctx.putImageData(frame,0,0)}
      sync()
    }
    image.src='/world.png'
    return ()=>{disposed=true;watch.disconnect();cancelAnimationFrame(id);document.removeEventListener('visibilitychange',sync)}
  },[])
  return <div className="wind" aria-hidden="true"><div><canvas ref={ref} width={W} height={H}/></div></div>
}
