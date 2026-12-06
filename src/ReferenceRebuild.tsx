import React from 'react';
import '@fontsource/oswald/cyrillic-700.css';
import '@fontsource/oswald/latin-700.css';
import '@fontsource/manrope/cyrillic-400.css';
import '@fontsource/manrope/cyrillic-700.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-700.css';
import {
  AbsoluteFill, OffthreadVideo, Sequence, staticFile, interpolate,
  useCurrentFrame, Easing,
} from 'remotion';

const C = {ink:'#0B0D14', paper:'#F1EEE7', white:'#FFFFFF', lime:'#C8FF35', muted:'#A7A7A3', line:'#D5D0C6'};
const display = 'Oswald, Impact, sans-serif';
const body = 'Manrope, Arial, sans-serif';
const ease = Easing.bezier(0.16, 1, 0.3, 1);

const Video: React.FC<{from?:number; muted?:boolean; style?:React.CSSProperties; position?:string}> = ({from=0,muted=true,style,position='50% 50%'}) => (
  <OffthreadVideo
    src={staticFile('source.mp4')}
    startFrom={from}
    endAt={936}
    muted={muted}
    loop
    style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:position,...style}}
  />
);

const Label:React.FC<{children:React.ReactNode; dark?:boolean}> = ({children,dark=false}) => (
  <div style={{height:58,padding:'0 22px',borderRadius:9,background:dark?C.ink:C.white,color:dark?C.white:C.ink,border:'1px solid '+(dark?'#555A65':'#C9C4BA'),display:'flex',alignItems:'center',justifyContent:'space-between',fontFamily:body,fontWeight:800,fontSize:19,letterSpacing:'.08em'}}>
    <span>{children}</span><span style={{color:C.lime}}>RD / 01</span>
  </div>
);

const Caption:React.FC<{text:string;accent?:string}> = ({text,accent}) => {
  const f=useCurrentFrame();
  const y=interpolate(f,[0,10],[24,0],{extrapolateRight:'clamp',easing:ease});
  return <div style={{position:'absolute',left:58,right:58,bottom:112,display:'flex',justifyContent:'center',zIndex:20,opacity:interpolate(f,[0,5],[0,1],{extrapolateRight:'clamp'}),transform:`translateY(${y}px)`}}>
    <div style={{background:'rgba(8,10,15,.88)',border:'1px solid rgba(255,255,255,.2)',borderRadius:12,padding:'17px 25px',fontFamily:body,fontWeight:800,fontSize:32,lineHeight:1.18,color:C.white,textAlign:'center',boxShadow:'0 10px 32px #0005'}}>
      {text.split(accent||'\\u0000').map((part,i)=><React.Fragment key={i}>{i>0&&accent?<span style={{color:C.lime}}>{accent}</span>:null}{part}</React.Fragment>)}
    </div>
  </div>;
};

const Scene01:React.FC=()=>{
 const f=useCurrentFrame();
 const slide=interpolate(f,[0,20],[90,0],{extrapolateRight:'clamp',easing:ease});
 return <AbsoluteFill style={{overflow:'hidden'}}>
   <Video muted position="50% 42%"/>
   <AbsoluteFill style={{background:'linear-gradient(180deg,rgba(5,7,12,.72) 0%,rgba(5,7,12,.05) 42%,rgba(5,7,12,.7) 100%)'}}/>
   <div style={{position:'absolute',top:64,left:52,right:52}}><Label dark>ПЕРВЫЙ ЭПИЗОД · ЛИЧНЫЙ БЛОГ</Label></div>
   <div style={{position:'absolute',top:255,left:55,right:40,transform:`translateX(${slide}px)`}}>
    <div style={{fontFamily:display,fontSize:106,lineHeight:.88,color:C.white,textShadow:'0 5px 25px #0008'}}>ПЕРВОЕ<br/><span style={{color:C.lime}}>ВИДЕО</span></div>
    <div style={{marginTop:16,fontFamily:body,fontSize:24,fontWeight:800,letterSpacing:'.08em',color:C.white}}>МОЕГО ЛИЧНОГО БЛОГА</div>
   </div>
   <div style={{position:'absolute',left:56,right:56,bottom:70,height:5,background:'#FFFFFF55'}}><div style={{height:5,width:`${Math.min(100,f/186*100)}%`,background:C.lime}}/></div>
 </AbsoluteFill>;
};

const Scene02:React.FC=()=>{
 const f=useCurrentFrame();
 const scale=interpolate(f,[0,18],[.78,1],{extrapolateRight:'clamp',easing:ease});
 return <AbsoluteFill style={{background:C.ink,overflow:'hidden'}}>
   <div style={{position:'absolute',inset:0,width:'56%'}}><Video muted from={190} position="50% 42%"/></div>
   <div style={{position:'absolute',top:0,right:0,bottom:0,width:'44%',background:C.ink,borderLeft:`5px solid ${C.lime}`}}/>
   <div style={{position:'absolute',top:64,left:48,right:48}}><Label dark>МОТИВ / 01</Label></div>
   <div style={{position:'absolute',top:270,left:52,width:'48%',fontFamily:display,fontSize:68,lineHeight:.94,color:C.white}}>НЕ ДЛЯ<br/>ОХВАТОВ.</div>
   <div style={{position:'absolute',top:455,left:52,width:'48%',fontFamily:display,fontSize:82,lineHeight:.9,color:C.lime}}>ДЛЯ СЕБЯ.</div>
   <div style={{position:'absolute',right:48,top:570,width:400,height:400,borderRadius:'50%',overflow:'hidden',border:`9px solid ${C.lime}`,transform:`scale(${scale})`,boxShadow:'0 0 0 14px #C8FF3522'}}>
     <Video muted from={205} position="50% 38%"/>
   </div>
   <div style={{position:'absolute',left:54,bottom:75,fontFamily:body,fontSize:19,fontWeight:800,color:'#C4C5C8',letterSpacing:'.08em'}}>БОЛЬШЕ ДЛЯ СЕБЯ, ЧЕМ ДЛЯ ТЕБЯ</div>
 </AbsoluteFill>;
};

const Scene03:React.FC=()=>{
 const f=useCurrentFrame();
 const cards=[{n:'01',t:'СЕБЕ',s:'Обещание, которое пора выполнить'},{n:'02',t:'ТЕБЕ',s:'Честно показать путь'},{n:'03',t:'ДЕЙСТВИЕ',s:'Перестать откладывать'}];
 return <AbsoluteFill style={{background:C.paper,color:C.ink,overflow:'hidden'}}>
   <div style={{position:'absolute',left:0,top:0,bottom:0,width:'43%',overflow:'hidden'}}><Video muted from={315} position="50% 40%"/></div>
   <div style={{position:'absolute',left:'43%',top:0,bottom:0,right:0,background:C.paper}}/>
   <div style={{position:'absolute',top:62,left:52,right:52}}><Label>ОБЕЩАНИЕ</Label></div>
   <div style={{position:'absolute',top:250,left:'47%',right:38,fontFamily:display,fontSize:70,lineHeight:.9}}>ПОРА<br/><span style={{color:'#789B00'}}>МЕНЯТЬ</span><br/>ПРАВИЛА.</div>
   <div style={{position:'absolute',left:'47%',right:36,top:560}}>
    {cards.map((c,i)=>{
      const p=interpolate(f,[i*8,i*8+16],[70,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:ease});
      const op=interpolate(f,[i*8,i*8+10],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
      return <div key={c.n} style={{opacity:op,transform:`translateY(${p}px)`,height:180,marginBottom:18,padding:'20px 22px',background:C.white,border:'1px solid '+C.line,borderRadius:12,boxShadow:'0 12px 30px #17171712'}}>
       <div style={{fontFamily:body,fontSize:17,fontWeight:900,color:'#789B00'}}>{c.n}</div>
       <div style={{fontFamily:display,fontSize:44,lineHeight:1,marginTop:8}}>{c.t}</div>
       <div style={{fontFamily:body,fontSize:17,color:'#666',marginTop:8}}>{c.s}</div>
      </div>;
    })}
   </div>
 </AbsoluteFill>;
};

const Scene04:React.FC=()=>{
 const f=useCurrentFrame();
 const x=interpolate(f,[0,20],[100,0],{extrapolateRight:'clamp',easing:ease});
 return <AbsoluteFill style={{background:C.ink,overflow:'hidden'}}>
   <div style={{position:'absolute',inset:0,width:'58%'}}><Video muted from={555} position="50% 40%"/></div>
   <div style={{position:'absolute',inset:0,background:'linear-gradient(90deg,transparent 35%,rgba(8,10,15,.2) 53%,#0B0D14 64%)'}}/>
   <div style={{position:'absolute',right:45,top:70,width:'43%'}}>
    <Label dark>ПЕРЕЗАПУСК</Label>
    <div style={{marginTop:100,fontFamily:display,fontSize:74,lineHeight:.92,color:C.white,transform:`translateX(${x}px)`}}>ХВАТИТ<br/><span style={{color:C.lime}}>ОТКЛАДЫВАТЬ.</span></div>
    <div style={{marginTop:34,width:'100%',height:2,background:C.lime}}/>
    <div style={{marginTop:24,fontFamily:body,fontSize:22,lineHeight:1.45,color:'#D6D7DB'}}>Менять свою жизнь — не когда-нибудь. Начать с первого шага.</div>
   </div>
   <div style={{position:'absolute',left:55,right:55,bottom:72,height:5,background:'#FFFFFF44'}}><div style={{height:5,width:`${Math.min(100,f/186*100)}%`,background:C.lime}}/></div>
 </AbsoluteFill>;
};

const Scene05:React.FC=()=>{
 const f=useCurrentFrame();
 const s=interpolate(f,[0,20],[.86,1],{extrapolateRight:'clamp',easing:ease});
 return <AbsoluteFill style={{background:C.paper,overflow:'hidden'}}>
   <div style={{position:'absolute',inset:0,width:'62%'}}><Video muted from={810} position="50% 40%"/></div>
   <div style={{position:'absolute',top:0,right:0,bottom:0,width:'38%',background:C.ink,borderLeft:`5px solid ${C.lime}`}}/>
   <div style={{position:'absolute',top:80,right:35,width:'33%'}}><Label dark>РЕШЕНИЕ</Label></div>
   <div style={{position:'absolute',right:32,top:420,width:'34%',fontFamily:display,fontSize:76,lineHeight:.9,color:C.white,transform:`scale(${s})`,transformOrigin:'left center'}}>НАЧАТЬ<br/><span style={{color:C.lime}}>ЖИТЬ.</span></div>
   <div style={{position:'absolute',left:56,bottom:70,right:56,height:5,background:'#FFFFFF66'}}><div style={{height:5,width:`${Math.min(100,f/177*100)}%`,background:C.lime}}/></div>
 </AbsoluteFill>;
};

const captions=[
 {a:43,b:179,t:'Это первое видео моего блога, личного блога.',accent:'первое видео'},
 {a:200,b:290,t:'Я его снимаю больше для себя, чем для тебя.',accent:'для себя'},
 {a:323,b:565,t:'Я хочу пообещать себе и тебе, больше тебе, чем себе, потому что себе я обещал',accent:'себе и тебе'},
 {a:568,b:746,t:'Уже очень много раз как-то поменять свою жизнь и начать что-то делать.',accent:'поменять свою жизнь'},
 {a:812,b:930,t:'Первое, что я хочу сделать, это реально начать жить.',accent:'начать жить'},
];

const CaptionTrack:React.FC=()=>{
 const f=useCurrentFrame();
 const item=captions.find(c=>f>=c.a&&f<=c.b);
 if(!item)return null;
 const parts=item.t.split(item.accent);
 return <div style={{position:'absolute',left:48,right:48,bottom:100,zIndex:50,display:'flex',justifyContent:'center'}}>
   <div style={{maxWidth:'100%',padding:'15px 22px',borderRadius:10,background:'rgba(5,7,12,.9)',border:'1px solid #FFFFFF44',fontFamily:body,fontSize:29,fontWeight:900,lineHeight:1.18,textAlign:'center',color:C.white,boxShadow:'0 12px 30px #0006'}}>
    {parts[0]}<span style={{color:C.lime}}>{item.accent}</span>{parts[1]}
   </div>
 </div>;
};

export const ReferenceRebuild:React.FC=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:C.ink}}>
   <OffthreadVideo src={staticFile('source.mp4')} startFrom={0} endAt={936} muted={false} volume={1} style={{position:'absolute',width:1,height:1,opacity:0}}/>
   <Sequence from={0} durationInFrames={186}><Scene01/></Sequence>
   <Sequence from={186} durationInFrames={132}><Scene02/></Sequence>
   <Sequence from={318} durationInFrames={246}><Scene03/></Sequence>
   <Sequence from={564} durationInFrames={246}><Scene04/></Sequence>
   <Sequence from={810} durationInFrames={126}><Scene05/></Sequence>
   <CaptionTrack/>
   <div style={{position:'absolute',top:0,left:0,height:5,width:`${Math.min(100,f/936*100)}%`,background:C.lime,zIndex:80}}/>
 </AbsoluteFill>;
};
