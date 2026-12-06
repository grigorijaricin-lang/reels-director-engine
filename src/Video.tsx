import '@fontsource/manrope/800.css';
import '@fontsource/oswald/700.css';
import '@fontsource/inter/600.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/caveat/700.css';
import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame} from 'remotion';

const bg = '#090B12', fg = '#F6F4EF', lime = '#C8FF38', muted = '#A5A9B4', panel = '#171D2A';
const ease = Easing.bezier(0.16, 1, 0.3, 1);

const Kicker: React.FC<{children: string}> = ({children}) =>
  <div style={{fontSize:24,fontWeight:800,letterSpacing:'.22em',color:lime}}>{children}</div>;

const Reveal: React.FC<{children: React.ReactNode; delay?: number}> = ({children,delay=0}) => {
  const f=useCurrentFrame()-delay;
  const y=interpolate(f,[0,24],[64,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:ease});
  const opacity=interpolate(f,[0,12],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <div style={{transform:`translateY(${y}px)`,opacity}}>{children}</div>;
};

const Scene1:React.FC=()=> {
 const f=useCurrentFrame();
 const x=interpolate(f,[0,28],[140,0],{extrapolateRight:'clamp',easing:ease});
 return <AbsoluteFill style={{background:bg,color:fg,padding:88,justifyContent:'center',fontFamily:'Arial,sans-serif'}}>
  <Kicker>REELS DIRECTOR / MOTION TEST</Kicker>
  <div style={{overflow:'hidden',marginTop:54}}><div style={{fontSize:154,fontWeight:950,letterSpacing:'-.075em',lineHeight:.82,transform:`translateX(${x}px)`}}>MAKE</div></div>
  <Reveal delay={7}><div style={{fontSize:154,fontWeight:950,letterSpacing:'-.075em',lineHeight:.9,color:lime}}>IT MATTER.</div></Reveal>
  <Reveal delay={18}><div style={{fontSize:27,color:muted,letterSpacing:'.12em',marginTop:52}}>A STRONG IDEA DESERVES A STRONG FRAME.</div></Reveal>
 </AbsoluteFill>;
};

const Scene2:React.FC=()=> {
 const f=useCurrentFrame();
 const n=Math.round(interpolate(f,[0,66],[0,87],{extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)}));
 const w=interpolate(f,[0,66],[0,87],{extrapolateRight:'clamp',easing:ease});
 return <AbsoluteFill style={{background:bg,color:fg,padding:88,justifyContent:'center',fontFamily:'Arial,sans-serif'}}>
  <Kicker>THE ATTENTION ECONOMY</Kicker>
  <div style={{fontSize:340,fontWeight:950,letterSpacing:'-.09em',lineHeight:1,marginTop:24}}>{n}<span style={{fontSize:116,color:lime}}>%</span></div>
  <Reveal delay={10}><div style={{fontSize:48,fontWeight:850,lineHeight:1.04}}>THE FIRST SECOND<br/>SETS THE TONE.</div></Reveal>
  <div style={{height:18,background:'#303747',borderRadius:20,marginTop:72,overflow:'hidden'}}><div style={{height:'100%',width:`${w}%`,background:lime,borderRadius:20}}/></div>
  <div style={{display:'flex',justifyContent:'space-between',fontSize:22,color:muted,marginTop:16}}><span>HOOK STRENGTH</span><span>0—100</span></div>
 </AbsoluteFill>;
};

const Scene3:React.FC=()=> {
 const f=useCurrentFrame();
 const items=[['01','STORY','One clear message'],['02','DESIGN','A visual system'],['03','MOTION','Purposeful movement']];
 return <AbsoluteFill style={{background:'#111322',color:fg,padding:76,justifyContent:'center',fontFamily:'Arial,sans-serif'}}>
  <Kicker>THE CREATIVE SYSTEM</Kicker>
  <Reveal delay={5}><div style={{fontSize:100,fontWeight:950,letterSpacing:'-.07em',lineHeight:.9,margin:'32px 0 62px'}}>THINK IN<br/><span style={{color:lime}}>SEQUENCES.</span></div></Reveal>
  {items.map(([num,title,desc],i)=>{
    const x=interpolate(f,[i*8,i*8+22],[70,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:ease});
    const opacity=interpolate(f,[i*8,i*8+15],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
    return <div key={num} style={{display:'flex',alignItems:'center',gap:24,padding:'30px 24px',marginBottom:18,border:'1px solid #52586A',background:panel,transform:`translateX(${x}px)`,opacity}}>
      <div style={{fontSize:25,color:lime,fontWeight:900}}>{num}</div>
      <div style={{flex:1}}><div style={{fontSize:36,fontWeight:950,letterSpacing:'.04em'}}>{title}</div><div style={{fontSize:23,color:muted,marginTop:6}}>{desc}</div></div>
      <div style={{fontSize:42,color:lime}}>↗</div>
    </div>;
  })}
 </AbsoluteFill>;
};

const Scene4:React.FC=()=> {
 const f=useCurrentFrame();
 const scale=interpolate(f,[0,24],[.84,1],{extrapolateRight:'clamp',easing:ease});
 const opacity=interpolate(f,[0,12],[0,1],{extrapolateRight:'clamp'});
 return <AbsoluteFill style={{background:lime,color:bg,padding:86,justifyContent:'center',fontFamily:'Arial,sans-serif',overflow:'hidden'}}>
  <div style={{opacity,transform:`scale(${scale})`}}>
   <div style={{fontSize:25,fontWeight:900,letterSpacing:'.24em'}}>MAKE YOUR NEXT FRAME COUNT</div>
   <div style={{fontSize:156,fontWeight:950,letterSpacing:'-.08em',lineHeight:.82,marginTop:42}}>CREATE<br/>IMPACT.</div>
   <div style={{fontSize:26,fontWeight:850,letterSpacing:'.12em',marginTop:72}}>REELS DIRECTOR / ENGINE BENCHMARK</div>
  </div>
 </AbsoluteFill>;
};

export const BenchmarkVideo:React.FC=()=> <AbsoluteFill>
 <Sequence from={0} durationInFrames={75}><Scene1/></Sequence>
 <Sequence from={75} durationInFrames={75}><Scene2/></Sequence>
 <Sequence from={150} durationInFrames={75}><Scene3/></Sequence>
 <Sequence from={225} durationInFrames={75}><Scene4/></Sequence>
</AbsoluteFill>;


// Local font specimens: bundled with npm dependencies for deterministic cloud rendering.

const FontSpecimen: React.FC<{
  name: string;
  role: string;
  family: string;
  sample: string;
  frame: number;
  accent?: string;
}> = ({name, role, family, sample, frame, accent = lime}) => {
  const f = useCurrentFrame();
  const local = Math.max(0, f - frame);
  const y = interpolate(local, [0, 18], [54, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });
  const opacity = interpolate(local, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div style={{
      opacity,
      transform: `translateY(${y}px)`,
      border: '1px solid #343B4B',
      borderRadius: 22,
      background: '#111722',
      padding: '25px 30px',
      marginBottom: 18,
    }}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{fontFamily: 'Inter', fontWeight: 600, fontSize: 22, color: accent, letterSpacing: '.08em'}}>{name}</div>
        <div style={{fontFamily: 'IBM Plex Mono', fontSize: 16, color: muted}}>{role}</div>
      </div>
      <div style={{
        fontFamily: family,
        fontWeight: 700,
        fontSize: 58,
        lineHeight: 1.12,
        letterSpacing: '-.035em',
        color: fg,
        marginTop: 22,
      }}>{sample}</div>
    </div>
  );
};

export const TypographyTest: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = interpolate(f, [0, 30, 60], [0.72, 1, 0.72], {
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.sin),
  });
  return (
    <AbsoluteFill style={{background: bg, color: fg, padding: '72px 64px', fontFamily: 'Inter'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{fontFamily: 'IBM Plex Mono', fontSize: 19, color: lime, letterSpacing: '.12em'}}>REELS DIRECTOR / TYPE LAB</div>
        <div style={{fontFamily: 'IBM Plex Mono', fontSize: 17, color: muted}}>01—04</div>
      </div>
      <div style={{marginTop: 54, marginBottom: 34}}>
        <div style={{fontFamily: 'Manrope', fontWeight: 800, fontSize: 76, lineHeight: .98, letterSpacing: '-.065em'}}>ШРИФТ — ЭТО</div>
        <div style={{fontFamily: 'Manrope', fontWeight: 800, fontSize: 76, lineHeight: .98, letterSpacing: '-.065em', color: lime}}>ХАРАКТЕР.</div>
        <div style={{fontFamily: 'Inter', fontSize: 24, color: muted, marginTop: 20}}>Сравниваем кириллицу, плотность и читаемость.</div>
      </div>
      <FontSpecimen name="MANROPE EXTRA BOLD" role="DISPLAY" family="Manrope" sample="СМЫСЛ В КАЖДОМ КАДРЕ" frame={8}/>
      <FontSpecimen name="OSWALD BOLD" role="CONDENSED" family="Oswald" sample="СМЫСЛ В КАЖДОМ КАДРЕ" frame={20} accent="#FF5C48"/>
      <FontSpecimen name="INTER SEMIBOLD" role="SUBTITLES" family="Inter" sample="Смысл в каждом кадре" frame={32} accent="#8CB7FF"/>
      <FontSpecimen name="IBM PLEX MONO" role="TECHNICAL" family="IBM Plex Mono" sample="КАДР 030 / 00:01.00" frame={44} accent="#C7A6FF"/>
      <div style={{marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{fontFamily: 'IBM Plex Mono', fontSize: 16, color: muted}}>1080 × 1920 / 30 FPS</div>
        <div style={{width: 170, height: 7, borderRadius: 8, background: '#303747', overflow: 'hidden'}}>
          <div style={{width: `${pulse * 100}%`, height: '100%', background: lime}}/>
        </div>
      </div>
    </AbsoluteFill>
  );
};


// MOTION SHOWCASE 01 — visual prototype based on the user's supplied reference.
// Portrait treatment is a replaceable placeholder; the final render will use clean source footage.
const cream = '#F2EEE7';
const brown = '#6C4635';
const ink = '#17151A';
const accent = '#C9FF36';

const Tag: React.FC<{children: React.ReactNode; dark?: boolean}> = ({children,dark=false}) => (
  <div style={{fontFamily:'IBM Plex Mono',fontSize:18,letterSpacing:'.12em',color:dark?cream:brown}}>{children}</div>
);

const Silhouette: React.FC<{scale?: number}> = ({scale=1}) => (
  <div style={{width:360,height:440,position:'relative',transform:`scale(${scale})`,transformOrigin:'center'}}>
    <div style={{position:'absolute',width:210,height:230,borderRadius:'48% 48% 44% 44%',background:'linear-gradient(145deg,#8C776C,#3A3436)',left:75,top:15,boxShadow:'inset -22px -10px 30px #1D1A20'}}/>
    <div style={{position:'absolute',width:145,height:175,borderRadius:'48%',background:'linear-gradient(135deg,#D8B9A3,#8E695C)',left:107,top:55}}/>
    <div style={{position:'absolute',width:270,height:230,borderRadius:'48% 48% 18% 18%',background:'linear-gradient(140deg,#514A4B,#211F27)',left:45,top:220}}/>
    <div style={{position:'absolute',width:80,height:9,borderRadius:8,background:'#292328',left:140,top:132}}/>
    <div style={{position:'absolute',width:80,height:9,borderRadius:8,background:'#292328',left:140,top:166}}/>
  </div>
);

const Wave: React.FC<{frame:number; color?:string}> = ({frame,color=brown}) => (
  <div style={{display:'flex',alignItems:'center',gap:9,height:62}}>
    {Array.from({length:25},(_,i)=>{
      const h=12+((i*17+frame*3)%37);
      return <div key={i} style={{width:7,height:h,borderRadius:8,background:color,opacity:.35+((i%4)*.16)}}/>;
    })}
  </div>
);

const ShowcaseScene1: React.FC=()=>{
 const f=useCurrentFrame();
 const slide=interpolate(f,[0,24],[100,0],{extrapolateRight:'clamp',easing:ease});
 const op=interpolate(f,[0,12],[0,1],{extrapolateRight:'clamp'});
 return <AbsoluteFill style={{background:cream,color:ink,padding:'78px 62px',fontFamily:'Manrope',overflow:'hidden'}}>
   <div style={{display:'flex',justifyContent:'space-between'}}><Tag>REELS DIRECTOR / MOTION LAB</Tag><Tag>01—04</Tag></div>
   <div style={{marginTop:150,opacity:op,transform:`translateY(${slide}px)`}}>
     <div style={{fontFamily:'Oswald',fontSize:150,lineHeight:.84,letterSpacing:'-.035em',color:brown}}>ИДЕЯ</div>
     <div style={{fontFamily:'Oswald',fontSize:150,lineHeight:.84,letterSpacing:'-.035em'}}>ДОЛЖНА</div>
     <div style={{fontFamily:'Oswald',fontSize:150,lineHeight:.84,letterSpacing:'-.035em',color:brown}}>ЗВУЧАТЬ</div>
     <div style={{fontFamily:'Caveat',fontSize:92,color:'#A66D4F',marginTop:16,transform:'rotate(-4deg)'}}>визуально.</div>
   </div>
   <div style={{position:'absolute',right:-65,bottom:260,width:300,height:300,borderRadius:'50%',border:'2px solid #BDAA99',opacity:.6}}/>
   <div style={{position:'absolute',left:62,bottom:105,width:240,height:8,background:brown,transform:`scaleX(${Math.min(1,f/45)})`,transformOrigin:'left'}}/>
 </AbsoluteFill>;
};

const ShowcaseScene2: React.FC=()=>{
 const f=useCurrentFrame();
 const x=interpolate(f,[0,22],[520,0],{extrapolateRight:'clamp',easing:ease});
 const size=interpolate(f,[10,34],[.65,1],{extrapolateRight:'clamp',easing:ease});
 return <AbsoluteFill style={{background:ink,color:cream,fontFamily:'Manrope',overflow:'hidden'}}>
   <div style={{position:'absolute',left:0,top:0,bottom:0,width:'56%',background:cream}}/>
   <div style={{position:'absolute',left:'56%',top:0,bottom:0,width:5,background:accent}}/>
   <div style={{position:'absolute',left:54,top:90,color:brown}}><Tag>02 / SUBJECT IN FRAME</Tag></div>
   <div style={{position:'absolute',left:10,top:330,transform:`translateX(${x}px)`}}>
     <div style={{width:590,height:960,overflow:'hidden',borderRadius:28,background:'#C9B9AA',display:'flex',alignItems:'center',justifyContent:'center'}}>
       <Silhouette scale={1.18}/>
     </div>
   </div>
   <div style={{position:'absolute',right:60,top:650,width:370,height:370,borderRadius:'50%',border:`9px solid ${accent}`,overflow:'hidden',background:'#B9A99D',transform:`scale(${size})`,display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 24px 70px #0008'}}>
     <Silhouette scale={.78}/>
   </div>
   <div style={{position:'absolute',right:62,top:220,width:360}}>
     <div style={{fontFamily:'Oswald',fontSize:78,lineHeight:.9,color:cream}}>ЛИЦО</div>
     <div style={{fontFamily:'Caveat',fontSize:68,color:accent,marginTop:12}}>в фокусе</div>
     <Wave frame={f} color={accent}/>
   </div>
   <div style={{position:'absolute',left:60,bottom:110,fontFamily:'IBM Plex Mono',fontSize:18,color:brown}}>MASK / SPLIT / SCALE</div>
 </AbsoluteFill>;
};

const ShowcaseScene3: React.FC=()=>{
 const f=useCurrentFrame();
 const cards=[['01','СЦЕНАРИЙ','Одна сильная мысль'],['02','ГРАФИКА','Визуальная система'],['03','ДВИЖЕНИЕ','Каждый кадр живёт']];
 return <AbsoluteFill style={{background:'#E7DED2',color:ink,padding:'80px 58px',fontFamily:'Manrope',overflow:'hidden'}}>
   <Tag>03 / EDITORIAL COLLAGE</Tag>
   <div style={{fontFamily:'Oswald',fontSize:118,lineHeight:.88,color:brown,marginTop:90}}>ВСЁ ДЛЯ<br/>МОНТАЖА</div>
   <div style={{fontFamily:'Caveat',fontSize:78,marginTop:12,transform:'rotate(-3deg)',color:'#A66D4F'}}>в одном месте</div>
   <div style={{position:'absolute',right:44,top:300,width:330,height:500,background:'#F8F5F0',border:'1px solid #BCA998',boxShadow:'0 30px 60px #5C403322',transform:`rotate(${interpolate(f,[0,30],[-7,2],{extrapolateRight:'clamp'})}deg)`,padding:24}}>
     <div style={{fontFamily:'Oswald',fontSize:40,color:brown}}>CREATIVE<br/>STACK</div>
     <div style={{marginTop:24,display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
       {['TYPE','CUT','MOTION','SOUND'].map((t,i)=><div key={t} style={{height:92,background:i%2?'#D8C9B9':'#B78C70',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'IBM Plex Mono',fontSize:17,color:cream}}>{t}</div>)}
     </div>
     <div style={{marginTop:22,fontFamily:'Caveat',fontSize:37,color:brown}}>Make it memorable.</div>
   </div>
   <div style={{position:'absolute',left:58,right:58,bottom:125}}>
     {cards.map(([n,t,d],i)=>{
       const yy=interpolate(f,[i*8,i*8+18],[65,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:ease});
       const o=interpolate(f,[i*8,i*8+12],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
       return <div key={n} style={{opacity:o,transform:`translateY(${yy}px)`,display:'flex',alignItems:'center',gap:22,background:'#F8F5F0',border:'1px solid #CBBBAA',padding:'20px 24px',marginBottom:12}}>
         <div style={{fontFamily:'IBM Plex Mono',fontSize:20,color:'#A66D4F'}}>{n}</div>
         <div style={{flex:1}}><div style={{fontFamily:'Oswald',fontSize:32,color:brown}}>{t}</div><div style={{fontSize:19,color:'#665B54'}}>{d}</div></div>
         <div style={{width:15,height:15,borderRadius:20,background:accent}}/>
       </div>;
     })}
   </div>
 </AbsoluteFill>;
};

const ShowcaseScene4: React.FC=()=>{
 const f=useCurrentFrame();
 const s=interpolate(f,[0,25],[.82,1],{extrapolateRight:'clamp',easing:ease});
 const o=interpolate(f,[0,14],[0,1],{extrapolateRight:'clamp'});
 return <AbsoluteFill style={{background:brown,color:cream,justifyContent:'center',alignItems:'center',fontFamily:'Manrope',overflow:'hidden'}}>
   <div style={{position:'absolute',width:900,height:900,border:'1px solid #EADCC833',borderRadius:'50%',transform:`scale(${1+f*.002})`}}/>
   <div style={{opacity:o,transform:`scale(${s})`,textAlign:'center',padding:60}}>
     <Tag dark>REELS DIRECTOR / MOTION SHOWCASE 01</Tag>
     <div style={{fontFamily:'Oswald',fontSize:150,lineHeight:.86,marginTop:55}}>СОЗДАВАЙ<br/><span style={{color:accent}}>ВПЕЧАТЛЕНИЕ</span></div>
     <div style={{fontFamily:'Caveat',fontSize:78,marginTop:38}}>не просто видео</div>
     <div style={{marginTop:72,display:'inline-block',border:'2px solid #F2EEE7',padding:'18px 34px',fontFamily:'IBM Plex Mono',fontSize:20,letterSpacing:'.12em'}}>STORY / TYPE / MOTION / SOUND</div>
   </div>
   <div style={{position:'absolute',bottom:100,left:64,right:64}}><Wave frame={f} color={accent}/></div>
 </AbsoluteFill>;
};

export const MotionShowcase01: React.FC=()=>(
 <AbsoluteFill>
  <Sequence from={0} durationInFrames={105}><ShowcaseScene1/></Sequence>
  <Sequence from={105} durationInFrames={105}><ShowcaseScene2/></Sequence>
  <Sequence from={210} durationInFrames={120}><ShowcaseScene3/></Sequence>
  <Sequence from={330} durationInFrames={120}><ShowcaseScene4/></Sequence>
 </AbsoluteFill>
);
