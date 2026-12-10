import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { ArrowDown, Menu, X } from 'lucide-react';
import './style.css';

import Article from './Article.jsx';
import { SphereGeometry, CatmullRomCurve3, Vector3, DoubleSide } from 'three';

const study = 'https://doi.org/10.1126/science.1140738';
const regions = [
  {name: 'Caudate', position: [.36,.27,.28], scale: [.13,.23,.32], color: '#ffcf83',
   finding: 'The caudate showed a stronger response when participants could choose whether to give than during mandatory transfers. The opportunity to choose mattered to the brain response.'},
  {name: 'Left nucleus accumbens', position: [-.24,-.17,.42], scale: [.14,.12,.14], color: '#87e7ef',
   finding: 'Activity in the left nucleus accumbens also increased in the voluntary condition. A rewarding response leaves open what the giver valued: helping the food bank, making the choice, or both.'}
];

// A flattened medial wall leaves a narrow cleft between the two cortical shells.
function hemisphere(side) {
  const geometry = new SphereGeometry(1, 128, 96);
  const points = geometry.attributes.position;
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i), y = points.getY(i), z = points.getZ(i);
    const groove = Math.sin(13 * z + 3 * x + 2.2 * Math.sin(4 * y + z))
      + .55 * Math.sin(12 * y - 3 * z + 2 * Math.cos(5 * x));
    const relief = 1 - .058 * Math.exp(-5 * groove * groove);
    const width = x >= 0 ? 1.06 * x : .12 * x;
    points.setXYZ(i, side * (.16 + width * relief), .12 + y * relief * (.93 - .09*z),
      1.48 * z * relief - .13 * y);
  }
  geometry.computeVertexNormals();
  return geometry;
}

const shells = [-1, 1].map(side => ({side, geometry: hemisphere(side)}));
const caudateCurve = new CatmullRomCurve3([
  [0,0,0], [.05,.12,-.18], [.08,.15,-.44], [.09,.04,-.63], [.08,-.13,-.62]
].map(point => new Vector3(...point)));

const annotations = [
  {label:'Left hemisphere', anchor:[-.85,.72,0], x:22, y:9, color:'#dfeded'},
  {label:'Right hemisphere', anchor:[.85,.72,0], x:78, y:9, color:'#dfeded'},
  ...regions.map((region,index) => ({
    label:String(index + 1), anchor:region.position, x:index === 0 ? 79 : 21, y:78, color:region.color
  }))
];

// Project the rotating anatomy onto leader lines. Label positions stay inside the frame.
function LabelLeaders({model, lines}) {
  const point = React.useMemo(() => new Vector3(), []);
  useFrame(({camera}) => {
    if (!model.current) return;
    annotations.forEach(({anchor}, index) => {
      const line = lines.current[index];
      if (!line) return;
      point.fromArray(anchor);
      model.current.localToWorld(point).project(camera);
      line.setAttribute('x2', (point.x + 1) * 50 + '%');
      line.setAttribute('y2', (1 - point.y) * 50 + '%');
    });
  });
  return null;
}

function Brain() {
  const [selected, select] = useState(0);
  const region = regions[selected];
  const model = useRef(null);
  const lines = useRef([]);
  return <section id="brain-explorer" className="explorer" aria-label="Explore the donation study">
    <div className="model-stage">
      <Canvas camera={{position:[0,.15,5.6], fov:42}} dpr={[1,1.7]}>
        <ambientLight intensity={1.1}/>
        <directionalLight position={[3,5,4]} intensity={2.4}/>
        <group ref={model} rotation={[.28,.46,0]}>
          {shells.map(({side,geometry}) => <group key={side}>
            <mesh geometry={geometry} raycast={()=>null}>
              <meshStandardMaterial color="#7aa5ad" transparent opacity={.31}
                side={DoubleSide} depthWrite={false} roughness={.78}/>
            </mesh>

          </group>)}
          {regions.map((item,index) => <group key={item.name} position={item.position}
            onClick={event => {event.stopPropagation(); select(index);}}>
            <mesh scale={item.scale.map(value => value * (selected===index ? 1.18 : 1))}><sphereGeometry args={[1,28,20]}/>
              <meshBasicMaterial color={item.color}/>
            </mesh>
            {index===0 && <mesh><tubeGeometry args={[caudateCurve,32,.05,10,false]}/>
              <meshBasicMaterial color={item.color}/>
            </mesh>}
          </group>)}
        </group>
        <LabelLeaders model={model} lines={lines}/>
        <OrbitControls enablePan={false} minDistance={3.8} maxDistance={8}/>
      </Canvas>
      <svg className="brain-leaders" aria-hidden="true">{annotations.map((item,i) =>
        <line key={item.label} ref={el => {lines.current[i]=el;}} x1={item.x+'%'} y1={item.y+'%'}
          stroke={item.color} strokeOpacity={.76}/>)}</svg>
      {annotations.map((item,i) => <span key={item.label}
        className={'brain-callout '+(i>1?'region-number':'')}
        style={{left:item.x+'%',top:item.y+'%',color:item.color}}>{item.label}</span>)}
    </div>
    <small>Drag to rotate. Select a region below to highlight it inside the brain. Locations are approximate.</small>
    <div className="region-tabs">{regions.map((item,index) =>
      <button key={item.name} aria-pressed={index===selected} onClick={()=>select(index)}><b style={{color:item.color}}>{index+1}</b> {item.name}</button>)}</div>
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
 <Article/></main><footer><span>THE SELFISH BRAIN?</span><span>A STUDENT RESEARCH PROJECT</span><a href="#top">BACK TO TOP ↑</a></footer></>};

createRoot(document.getElementById('root')).render(<App/>);
