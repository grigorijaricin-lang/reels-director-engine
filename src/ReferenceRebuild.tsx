import React from 'react';
import '@fontsource/oswald/cyrillic-700.css';
import '@fontsource/oswald/latin-700.css';
import '@fontsource/manrope/cyrillic-400.css';
import '@fontsource/manrope/cyrillic-700.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-700.css';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, interpolate, useCurrentFrame, Easing} from 'remotion';

const C = {ink:'#11131B', paper:'#F4F1E9', white:'#FFFFFF', orange:'#C87835', muted:'#77736D', line:'#D8D2C7'};
const ease = Easing.bezier(0.16,1,0.3,1);
const baseFont = 'Manrope, Arial, sans-serif';
const displayFont = 'Oswald, Impact, sans-serif';

const FadeUp: React.FC<{children:React.ReactNode; delay?:number; style?:React.CSSProperties}> = ({children,delay=0,style}) => {
  const f=useCurrentFrame()-delay;
  const y=interpolate(f,[0,18],[42,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:ease});
  const opacity=interpolate(f,[0,12],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <div style={{opacity,transform:`translateY(${y}px)`,...style}}>{children}</div>;
};

const VideoLayer: React.FC<{start:number;end:number;style?:React.CSSProperties; muted?:boolean}> = ({start,end,style,muted=true}) => (
  <OffthreadVideo src={staticFile('source.mp4')} startFrom={start} endAt={end} loop muted={muted} style={{width:'100%',height:'100%',objectFit:'cover',...style}} />
);

const TopTag:React.FC<{text:string;dark?:boolean}> = ({text,dark=false}) => <div style={{position:'absolute',top:64,left:64,right:64,height:66,borderRadius:12,background:dark?C.ink:C.white,color:dark?C.white:C.ink,border:'1px solid '+(dark?'#777':'#252525'),display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 24px',fontFamily:baseFont,fontWeight:900,fontSize:23,letterSpacing:'.06em',zIndex:5}}><span>{text}</span><span style={{color:C.orange}}>REELS / 01</span></div>;

const Scene01:React.FC=()=> {
 const f=useCurrentFrame();
 const scale=interpolate(f,[0,30],[1.04,1],{extrapolateRight:'clamp'});
 return <AbsoluteFill style={{background:C.ink}}>
   <VideoLayer start={0} end={105} style={{transform:`scale(${scale})`}}/>
   <AbsoluteFill style={{background:'linear-gradient(180deg,rgba(0,0,0,.1),rgba(0,0,0,.42))'}}/>
   <TopTag text="ЛИЧНЫЙ БЛОГ" dark/>
   <FadeUp delay={6} style={{position:'absolute',top:300,left:55,right:55,color:C.white,fontFamily:displayFont,fontSize:100,lineHeight:.92,textTransform:'uppercase',textShadow:'0 4px 20px #0008'}}>
    ПЕРВОЕ ВИДЕО<br/><span style={{color:C.orange}}>МОЕГО БЛОГА</span>
   </FadeUp>
   <div style={{position:'absolute',bottom:105,left:64,right:64,height:5,background:'#FFFFFF66'}}><div style={{height:5,width:`${Math.min(100,f/105*100)}%`,background:C.orange}}/></div>
 </AbsoluteFill>;
};

const CirclePortrait:React.FC<{from:number; size:number; grayscale?:boolean; style?:React.CSSProperties}> = ({from,size,grayscale=false,style}) => (
 <div style={{width:size,height:size,borderRadius:'50%',overflow:'hidden',border:`8px solid ${C.orange}`,background:C.paper,boxShadow:'0 14px 40px #0002',...style}}>
   <VideoLayer start={from} end={from+150} style={{objectPosition:'50% 24%',filter:grayscale?'grayscale(1) contrast(1.05)':'none'}}/>
 </div>
);

const Scene02:React.FC=()=> {
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:C.paper,color:C.ink,fontFamily:baseFont,overflow:'hidden'}}>
   <div style={{position:'absolute',inset:0,backgroundImage:'radial-gradient(#B8B0A3 0.7px, transparent .7px)',backgroundSize:'14px 14px',opacity:.25}}/>
   <TopTag text="ПЕРВЫЙ ШАГ"/>
   <FadeUp delay={4} style={{position:'absolute',top:250,left:60,right:60,fontFamily:displayFont,fontSize:86,lineHeight:.95}}>
    НЕ ДЛЯ ОХВАТОВ.<br/><span style={{color:C.orange}}>ДЛЯ СЕБЯ.</span>
   </FadeUp>
   <div style={{position:'absolute',right:88,bottom:260,transform:`scale(${interpolate(f,[0,22],[.82,1],{extrapolateRight:'clamp',easing:ease})})`}}>
    <CirclePortrait from={105} size={500} grayscale/>
   </div>
   <div style={{position:'absolute',left:65,bottom:180,width:430,fontSize:25,fontWeight:800,letterSpacing:'.08em',color:C.muted}}>НАЧИНАЕМ С ЧИСТОГО ЛИСТА</div>
 </AbsoluteFill>;
};

const ProductCard:React.FC<{n:string;title:string;sub:string;left:number;top:number;delay:number}> = ({n,title,sub,left,top,delay})=>{
 const f=useCurrentFrame()-delay; const y=interpolate(f,[0,18],[80,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:ease});
 return <div style={{position:'absolute',left,top,width:390,height:490,background:C.white,border:'1px solid '+C.line,borderRadius:14,boxShadow:'0 16px 38px #211b1414',padding:28,transform:`translateY(${y}px)`,opacity:interpolate(f,[0,10],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>
  <div style={{fontSize:20,fontWeight:900,color:C.orange}}>{n}</div>
  <div style={{height:245,marginTop:18,background:'#F1EEE7',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',fontSize:110,color:C.ink}}>{n==='01'?'✦':n==='02'?'▤':'◉'}</div>
  <div style={{fontFamily:displayFont,fontSize:42,marginTop:24,lineHeight:.95}}>{title}</div>
  <div style={{fontSize:19,color:C.muted,marginTop:12}}>{sub}</div>
 </div>;
};

const Scene03:React.FC=()=> <AbsoluteFill style={{background:C.paper,color:C.ink,fontFamily:baseFont,overflow:'hidden'}}>
 <TopTag text="ЧТО МЫ СОБИРАЕМ"/>
 <FadeUp delay={2} style={{position:'absolute',top:210,left:64,fontFamily:displayFont,fontSize:76,lineHeight:.95}}>ИДЕЯ → ФОРМАТ → РЕЗУЛЬТАТ</FadeUp>
 <ProductCard n="01" title="ИСТОРИЯ" sub="Смысл и драматургия" left={48} top={510} delay={4}/>
 <ProductCard n="02" title="ДИЗАЙН" sub="Типографика и композиция" left={345} top={650} delay={12}/>
 <ProductCard n="03" title="ДВИЖЕНИЕ" sub="Анимация и ритм" left={642} top={510} delay={20}/>
 <div style={{position:'absolute',bottom:92,left:64,right:64,fontSize:23,fontWeight:900,letterSpacing:'.12em',color:C.orange}}>REELS DIRECTOR / VISUAL STUDY</div>
</AbsoluteFill>;

const Scene04:React.FC=()=> {
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:C.ink,color:C.white,fontFamily:baseFont,overflow:'hidden'}}>
  <VideoLayer start={315} end={555} style={{opacity:.25,filter:'blur(3px)'}}/>
  <AbsoluteFill style={{background:'rgba(12,14,20,.78)'}}/>
  <TopTag text="СИСТЕМА В РАБОТЕ" dark/>
  <FadeUp delay={3} style={{position:'absolute',top:260,left:62,right:62,fontFamily:displayFont,fontSize:88,lineHeight:.92}}>НЕ ПРОСТО<br/><span style={{color:C.orange}}>МОНТАЖ.</span><br/>ВИЗУАЛЬНЫЙ ЯЗЫК.</FadeUp>
  <CirclePortrait from={390} size={390} style={{position:'absolute',right:70,bottom:250}}/>
  <div style={{position:'absolute',left:65,bottom:330,width:450,borderTop:'2px solid '+C.orange,paddingTop:24,fontSize:24,lineHeight:1.35,color:'#E7E3DC'}}>Каждый элемент работает на одну мысль. Ничего случайного.</div>
  <div style={{position:'absolute',bottom:95,left:65,right:65,height:5,background:'#FFFFFF44'}}><div style={{height:5,width:`${Math.min(100,f/240*100)}%`,background:C.orange}}/></div>
 </AbsoluteFill>;
};

const Scene05:React.FC=()=> {
 const f=useCurrentFrame();
 const rise=interpolate(f,[0,22],[60,0],{extrapolateRight:'clamp',easing:ease});
 return <AbsoluteFill style={{background:C.paper,color:C.ink,fontFamily:baseFont,overflow:'hidden'}}>
  <TopTag text="ПЛАН ДЕЙСТВИЙ"/>
  <FadeUp delay={4} style={{position:'absolute',top:220,left:64,fontFamily:displayFont,fontSize:92,lineHeight:.9}}>НЕ КОГДА-НИБУДЬ.<br/><span style={{color:C.orange}}>СЕЙЧАС.</span></FadeUp>
  <div style={{position:'absolute',top:640,left:60,right:60,transform:`translateY(${rise}px)`}}>
   {['РАЗОБРАТЬ РЕФЕРЕНС','ПОВТОРИТЬ КОМПОЗИЦИЮ','СОБРАТЬ СВОЙ СТИЛЬ'].map((s,i)=><div key={s} style={{height:145,marginBottom:22,background:C.white,border:'1px solid '+C.line,borderRadius:12,display:'flex',alignItems:'center',padding:'0 32px',gap:28}}><span style={{fontSize:25,color:C.orange,fontWeight:900}}>0{i+1}</span><span style={{fontFamily:displayFont,fontSize:43}}>{s}</span><span style={{marginLeft:'auto',fontSize:38,color:C.orange}}>↗</span></div>)}
  </div>
  <CirclePortrait from={690} size={320} style={{position:'absolute',bottom:110,right:70}}/>
 </AbsoluteFill>;
};

export const ReferenceRebuild:React.FC=()=> <AbsoluteFill>
 <Sequence from={0} durationInFrames={105}><Scene01/></Sequence>
 <Sequence from={105} durationInFrames={105}><Scene02/></Sequence>
 <Sequence from={210} durationInFrames={105}><Scene03/></Sequence>
 <Sequence from={315} durationInFrames={240}><Scene04/></Sequence>
 <Sequence from={555} durationInFrames={450}><Scene05/></Sequence>
</AbsoluteFill>;
