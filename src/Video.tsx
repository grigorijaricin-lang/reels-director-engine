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
import '@fontsource/manrope/800.css';
import '@fontsource/oswald/700.css';
import '@fontsource/inter/600.css';
import '@fontsource/ibm-plex-mono/500.css';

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
