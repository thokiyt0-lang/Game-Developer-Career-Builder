'use client'
import Cape from './Cape'
import {useEffect,useState} from 'react'
import {Pause,BookOpen,BriefcaseBusiness,Play,ArrowRight,ArrowLeft,ArrowUpRight,Code2,Box,Blocks,Braces,Shapes,Grid2X2} from 'lucide-react'
const sections=['Courses','Job Roles','Video Tutorials']
const icons=[BookOpen,BriefcaseBusiness,Play]
const topics=[Blocks,Box,Code2,Braces,Shapes,Grid2X2]
const paths=['courses','jobs','videos']
const desc=['Explore courses in game engines, programming and art.','Discover job titles and what each person does on a game team.','Follow a handpicked YouTube tutorial for every course.']
function Sky(){
 return <div aria-hidden="true" className="sky">
 {Array.from({length:42},(_,i)=><i key={i} className={i%5?'spark':'star'} style={{left:(3+i*37%94)+'%',top:(4+i*53%83)+'%',animationDelay:(-i*.79)+'s',animationDuration:(4+i%7)+'s'}}/>)}
 <div className="meteor"/><div className="meteor second"/>
 <div className="flock">{[0,1,2].map(i=><svg key={i} viewBox="0 0 18 9" width={17-i*3} height="10"><path d="M0 1h5v2h3v2h2V3h3V1h5v2h-4v2h-3v2H7V5H4V3H0Z"/></svg>)}</div>
 </div>
}
function light(e:React.PointerEvent<HTMLElement>){
 if(e.pointerType!=='mouse')return
 const el=e.currentTarget,rect=el.getBoundingClientRect()
 const x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height
 el.style.setProperty('--x',x*100+'%')
 el.style.setProperty('--y',y*100+'%')
 el.style.setProperty('--rx',(0.5-y)*6+'deg')
 el.style.setProperty('--ry',(x-0.5)*7+'deg')
}
export default function Home({courses,jobs}:{courses:string[][],jobs:[string,string,number][]}){
const [section,select]=useState(-1)
useEffect(()=>{function sync(){select(paths.indexOf(location.hash.slice(1)));window.scrollTo(0,0)}sync();window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync)},[])
const home=section===-1
const [motion,setMotion]=useState<boolean|null>(null)
useEffect(()=>{
 const pref=matchMedia('(prefers-reduced-motion: reduce)')
 function syncMotion(){let value=null;try{value=localStorage.getItem('gc-motion')}catch{}
 setMotion(value===null?!pref.matches:value==='on')}
 syncMotion();pref.addEventListener('change',syncMotion)
 return ()=>pref.removeEventListener('change',syncMotion)
},[])
function flip(){setMotion(!motion);try{localStorage.setItem('gc-motion',motion?'off':'on')}catch{}}

return <div className={motion?'animated':'still'}><header><div className="wrap bar"><a className="logo" href="#"><img src="/v-games.svg" alt="" width="50" height="50"/><span>V</span> GAMES</a>{!home&&<a href="#"><ArrowLeft size={17}/> Back home</a>}<button className="motion" onClick={flip} title={motion?'Pause animations':'Enable animations'} aria-label={motion?'Pause animations':'Enable animations'}>{motion?<Pause size={16}/>:<Play size={16}/>}</button></div></header>
{home?<main><div className="hero">{motion&&<Cape/>}<Sky/><div className="wrap"><h1>Explore game<br/><span>development</span></h1><p>Choose a starting point for your game dev journey.</p></div></div>
<div className="wrap choices">{sections.map((s,i)=>{const Icon=icons[i];return <a href={'#'+paths[i]} key={s} onPointerMove={light} className={'choice t'+i}><div className="art"><div className="shine"/></div><div className="info"><h2><Icon size={25}/>{s}</h2><p>{desc[i]}</p><b>{['Browse courses','Explore jobs','Watch tutorials'][i]}<ArrowRight size={18}/></b></div></a>})}</div></main>:
<main key={section} className={'wrap detail t'+section}><nav>{sections.map((s,i)=><a key={s} href={'#'+paths[i]} aria-current={i===section?'page':undefined}>{s}</a>)}</nav>
<h1>{sections[section]}</h1><p>{desc[section]}</p>
<div className="list">{(section===1?jobs:courses).map((row,i)=>{
const j=section===1?Number(row[2]):i,c=courses[j],Icon=topics[j],video='https://www.youtube.com/watch?v='+c[4],course='https://'+c[3]
return <article key={row[0]} onPointerMove={light} style={{animationDelay:Math.min(i,7)*55+"ms"}}><small><Icon size={20}/>{section===0?c[1]:c[0]}</small><h2>{section===2?c[5]:row[0]}</h2>{section===2&&<em>{c[6]}</em>}<p>{section===1?row[1]:section===2?c[7]:c[2]}</p><div className="links">{section!==2&&<a href={course} target="_blank" rel="noreferrer">{section===0?'Open course':'Related course'}<ArrowUpRight size={16}/></a>}{section!==1&&<a href={video} target="_blank" rel="noreferrer"><Play size={15}/>{section===2?'Watch on YouTube':'Video tutorial'}</a>}</div></article>})}</div></main>}</div>}
