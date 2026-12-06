import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react';
import './style.css';

const sections = [
  {id:'question', n:'01', eyebrow:'THE QUESTION', title:'Why do we help others?', kicker:'A moral decision, a biological impulse, or both?', body:'Imagine helping a stranger who will never know your name. You may feel satisfaction afterward. Does that feeling change why you helped? This research exhibition explores the difference between a helping action, the mechanisms that support it, and the motives that explain it.', note:'Drafting prompt: define prosocial behavior and altruism, and introduce the difference between an outcome and a motive.'},
  {id:'biology', n:'02', eyebrow:'THE NEUROSCIENCE', title:'The biology of empathy', kicker:'How the brain participates in helping decisions.', body:'Gallo and colleagues investigated how somatosensory processing contributes to decisions to reduce another person’s pain. Marsh and colleagues review the context-dependent role of oxytocin in prosocial behavior. Neither source identifies a single “altruism center” in the brain.', note:'Drafting prompt: explain the experimental methods and limitations in your own words. Add a licensed anatomical illustration here.'},
  {id:'reward', n:'03', eyebrow:'THE REWARD', title:'What does the giver gain?', kicker:'Personal benefits do not automatically reveal personal motives.', body:'Research on prosocial behavior describes potential benefits for the helper, including social connection, meaning, and changes in stress responses. A crucial question remains: does a benefit that follows helping explain the intention that came before it?', note:'Drafting prompt: use Eisenberger et al. and a verified study of charitable giving and reward processing.'},
  {id:'paradox', n:'04', eyebrow:'THE PHILOSOPHY', title:'The paradox of selflessness', kicker:'Can a rewarding action still be altruistic?', body:'Psychological egoism proposes that human action is ultimately motivated by self-interest. Competing accounts allow that people can act from genuine concern for others. Neuroscience can inform this debate, but a brain response alone does not settle a philosophical definition of selflessness.', note:'Drafting prompt: fairly compare psychological egoism and empathy-based altruism using an additional expert source.'},
  {id:'conclusion', n:'05', eyebrow:'THE SYNTHESIS', title:'Rethinking altruism', kicker:'Where science meets its philosophical limits.', body:'The central challenge is not whether helping has biological causes or personal consequences. It is whether those facts are sufficient to establish why a person acted. This section will synthesize the evidence, acknowledge uncertainties, and offer a carefully qualified conclusion.', note:'Drafting prompt: write your own conclusion after reading the full papers.'}
];

const study = 'https://doi.org/10.1126/science.1140738';
const regions = [
  {name: 'Caudate', position: [.36,.27,.28], scale: [.13,.23,.32], color: '#ffcf83',
   finding: 'The caudate showed a stronger response when participants could choose whether to give than during mandatory transfers. The opportunity to choose mattered to the brain response.'},
  {name: 'Left nucleus accumbens', position: [-.24,-.17,.42], scale: [.14,.12,.14], color: '#87e7ef',
   finding: 'Activity in the left nucleus accumbens also increased in the voluntary condition. A rewarding response leaves open what the giver valued: helping the food bank, making the choice, or both.'}
];

function Brain() {
  const [selected, select] = useState(0);
  const region = regions[selected];
  return <section id="brain-explorer" className="explorer" aria-label="Explore the donation study">
    <div className="model-stage">
      <Canvas camera={{position:[0,.15,5.6], fov:42}} dpr={[1,1.7]}>
        <group rotation={[.1,-.13,0]}>
          {[-1,1].map(side => <mesh key={side} position={[side*.65,.1,0]} scale={[.78,1,1.24]}>
            <sphereGeometry args={[1.12,32,24]}/>
            <meshBasicMaterial wireframe transparent opacity={.13} color="#8cd6d7" depthWrite={false}/>
          </mesh>)}
          {regions.map((item,index) => <mesh key={item.name} position={item.position} scale={item.scale}
            onClick={event => {event.stopPropagation(); select(index);}}>
            <sphereGeometry args={[1,24,24]}/>
            <meshBasicMaterial color={selected===index ? item.color : '#688895'}/>
          </mesh>)}
        </group>
        <OrbitControls enablePan={false} minDistance={3.8} maxDistance={8}/>
      </Canvas>
    </div>
    <small>Schematic locations · Drag to rotate</small>
    <div className="region-tabs">{regions.map((item,index) =>
      <button key={item.name} aria-pressed={index===selected} onClick={()=>select(index)}>{item.name}</button>)}</div>
    <p aria-live="polite">{region.finding}</p>
    <a href={study} target="_blank" rel="noreferrer">Read the food-bank study ↗</a>
  </section>;
}

function Music() {
  const [open, setOpen] = useState(false);
  return <div className="music-box">
    <button aria-expanded={open} onClick={()=>setOpen(!open)}>{open ? 'Close player and stop music' : '▶ Play music'}</button>
    {open && <div>
      <iframe title="Exhibit soundtrack on YouTube" src="https://www.youtube-nocookie.com/embed/TtnK4oWlImE?autoplay=1"
        allow="autoplay; encrypted-media" allowFullScreen/>
      <a href="https://youtu.be/TtnK4oWlImE" target="_blank" rel="noreferrer">Listen on YouTube ↗</a>
    </div>}
  </div>;
}
function App(){const [menu,setMenu]=useState(false);return <><header className="topbar"><a href="#top" className="brand">THE SELFISH BRAIN<span>?</span></a><nav className={menu?'open':''}><a href="#question" onClick={()=>setMenu(false)}>Explore</a><a href="#biology" onClick={()=>setMenu(false)}>Neuroscience</a><a href="#paradox" onClick={()=>setMenu(false)}>Philosophy</a><a href="#sources" onClick={()=>setMenu(false)}>Sources</a></nav><button className="menu" aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header>
 <main id="top"><section className="hero"><div className="hero-copy"><p className="overline">AN INTERDISCIPLINARY RESEARCH EXHIBITION <span>·</span> 2026</p><h1>THE<br/><em>SELFISH</em><br/>BRAIN<span>?</span></h1><p className="hero-sub">If helping others makes us feel good, does that make us selfish?</p><p className="hero-detail">Exploring what neuroscience can—and cannot—tell us about genuine human altruism.</p><a className="explore-link" href="#question">BEGIN THE EXPLORATION <ArrowDown size={18}/></a><Music/></div><Brain/><div className="hero-index">NEUROSCIENCE <span>/</span> PSYCHOLOGY <span>/</span> PHILOSOPHY</div></section>
 <div className="thesis-band"><span>THE CENTRAL QUESTION</span><p>To what extent do neurological mechanisms and personal rewards associated with prosocial behavior challenge the idea of genuine human altruism?</p></div>
 {sections.map((s,i)=><section className={'article-section '+(i%2?'alt':'')} id={s.id} key={s.id}><div className="section-number">{s.n} <span>/ 05</span></div><div className="section-content"><p className="overline">{s.eyebrow}</p><h2>{s.title}</h2><h3>{s.kicker}</h3><p className="article-body">{s.body}</p><div className="editor-note"><strong>YOUR RESEARCH GOES HERE</strong><p>{s.note}</p></div>{i===1&&<a href="#brain-explorer">Explore the reward regions ↑</a>}{i===3&&<div className="contrast"><div><small>QUESTION A</small><strong>What motivated the act?</strong></div><div><small>QUESTION B</small><strong>What followed the act?</strong></div></div>}</div></section>)}
 <section id="sources" className="sources"><p className="overline">THE EVIDENCE</p><h2>Research & further reading</h2><p>These are starting references, not a finished Works Cited page. Verify details and add citations as you draft.</p><ol><li>Gallo et al. (2018). <a href="https://doi.org/10.7554/eLife.32740" target="_blank" rel="noreferrer">The causal role of the somatosensory cortex in prosocial behaviour <ArrowUpRight size={14}/></a></li><li>Marsh et al. (2021). <a href="https://doi.org/10.1177/1073858420960111" target="_blank" rel="noreferrer">Oxytocin and the Neurobiology of Prosocial Behavior <ArrowUpRight size={14}/></a></li><li>Eisenberger et al. (2026). <a href="https://doi.org/10.1177/09637214261459027" target="_blank" rel="noreferrer">The Benefits of Prosocial Behavior for Mental and Physical Health <ArrowUpRight size={14}/></a></li><li>Harbaugh, Mayr &amp; Burghart (2007). <a href={study}>Neural Responses to Taxation and Voluntary Giving Reveal Motives for Charitable Donations</a>. <i>Science</i>, 316, 1622–1625.</li><li>Additional philosophy source — to verify and add.</li></ol></section></main><footer><span>THE SELFISH BRAIN?</span><span>A STUDENT RESEARCH PROJECT · WORK IN PROGRESS</span><a href="#top">BACK TO TOP ↑</a></footer></>};

createRoot(document.getElementById('root')).render(<App/>);
