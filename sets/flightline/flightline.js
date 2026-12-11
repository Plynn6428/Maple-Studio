import {setThree,T,Classic,mat,box,sign,direct,renderShot,loadFonts,loadMouth} from '../lib/blocky/index.js'
const blue='#0649a3',white='#f4f5f6',gold='#c5a35e',glass='#294553',rubber='#22252a';
function ell(g,c,x,y,z,a,b,d){const m=new T.Mesh(new T.SphereGeometry(1,20,12),mat(c));m.scale.set(a,b,d);m.position.set(x,y,z);m.castShadow=true;g.add(m);return m}
function rod(g,a,b,r,c){const p=new T.Vector3(...a),q=new T.Vector3(...b),v=q.clone().sub(p);const m=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),10),mat(c));m.position.copy(p.add(q).multiplyScalar(.5));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());g.add(m);return m}
function panel(g,pts,thick,color){const s=new T.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:thick,bevelEnabled:false}),mat(color));g.add(m);return m}
function lettering(g,text,w,h,x,y,z,ry=0){const s=sign(text,w,h,blue,white,110);s.position.set(x,y,z);s.rotation.y=ry;g.add(s);return s}
export function cessna172(){const g=new T.Group();
 // high-wing, single-engine, fixed tricycle gear, four-seat cabin; nose +Z
 ell(g,white,0,2.7,-.9,1.45,1.42,5.9);ell(g,blue,0,2.72,3.55,1.42,1.15,2.1);
 box(g,2.55,1.65,3.3,white,0,3.15,.6);
 for(const s of [-1,1]){
 box(g,.09,.98,2.85,glass,s*1.32,3.55,.52);
 box(g,.11,1.06,.13,white,s*1.38,3.55,.55);
 box(g,.09,.22,4.25,blue,s*1.39,2.59,.1);box(g,.095,.08,4.3,gold,s*1.4,2.39,.1);
 rod(g,[s*1.1,2.05,.4],[s*5.0,4.4,.4],.09,white);
 rod(g,[s*.65,1.9,.1],[s*1.95,.65,.1],.12,white);
 ell(g,rubber,s*1.95,.57,.1,.29,.57,.57);ell(g,white,s*1.95,.67,.1,.42,.5,.74);
 }
 const wind=box(g,2.45,1.03,.1,glass,0,3.53,2.24);wind.rotation.x=-.24;
 box(g,2.3,.85,.08,glass,0,3.43,-1.1);
 const wing=panel(g,[[-9,-1],[-8.8,1.0],[-1.4,1.65],[1.4,1.65],[8.8,1],[9,-1]],.23,white);wing.rotation.x=-Math.PI/2;wing.position.set(0,4.4,.55);
 for(const s of [-1,1]){box(g,1.25,.25,1.95,blue,s*8.35,4.52,.55);box(g,.15,.26,2.02,gold,s*7.58,4.52,.55)}
 const tail=panel(g,[[-3.2,-.65],[-2.9,.85],[2.9,.85],[3.2,-.65]],.17,white);tail.rotation.x=-Math.PI/2;tail.position.set(0,2.94,-5.7);
 const fin=panel(g,[[-1.8,0],[1.5,0],[-.45,3.2],[-1.65,3.2]],.16,blue);fin.rotation.y=Math.PI/2;fin.position.set(-.08,2.65,-5.5);
 // nose strut and propeller
 rod(g,[0,2.15,3.35],[0,.65,3.35],.12,white);ell(g,rubber,0,.52,3.35,.24,.52,.52);ell(g,white,0,.62,3.35,.36,.4,.65);
 ell(g,'#c9ced3',0,2.74,5.58,.4,.4,.5);const prop=box(g,.19,3.0,.13,'#282b31',0,2.74,5.85);prop.rotation.z=.57;
 for(const s of [-1,1])lettering(g,'ERAU',2.05,.54,s*1.18,2.85,-2.45,s*Math.PI/2);
 return g}
function monitor(g,x,y,z){box(g,2.1,1.32,.19,'#171b20',x,y,z);box(g,1.86,1.08,.03,'#587fa0',x,y,z+.11);box(g,.15,.75,.19,'#25282c',x,y-.79,z);box(g,1.0,.09,.65,'#25282c',x,y-1.15,z);box(g,1.48,.08,.49,'#24262a',x,y-1.12,z+.85)}
function dispatch(){const g=new T.Group(),wall='#c9c2b5',wood='#d4c6ad';box(g,34,.2,24,'#82756a',0,-.1,0);box(g,34,9,.35,wall,0,4.5,-12);box(g,.35,9,24,wall,17,4.5,0);box(g,.35,9,8,wall,-17,4.5,-8);box(g,.35,9,10,wall,-17,4.5,7);box(g,.35,2.5,6,wall,-17,7.75,-1);
 box(g,30,3.1,2.8,wood,0,1.55,-9.8);box(g,30.5,.26,3.1,'#f0e8d9',0,3.23,-9.8);
 for(let x=-13;x<=13;x+=3.25){box(g,.045,2.65,.05,'#a89c8b',x,1.55,-8.37);box(g,.08,.45,.08,'#777b7b',x+.4,2,-8.31)}
 box(g,8,3,1.7,wood,-11,6.65,-10.9);box(g,12,3.1,.12,'#2d3d49',6,5.8,-11.76);box(g,12.4,.45,.18,'#e4dfd3',6,7.55,-11.6);box(g,12.4,.13,.18,'#e4dfd3',6,4.2,-11.6);
 lettering(g,'WEATHER RADAR',7.4,3.8,-8,6.1,-11.65);
 box(g,23,3.1,4.3,wood,0,1.55,2);box(g,23.6,.27,4.8,'#f3eee4',0,3.23,2);
 for(const x of [-7,3,9])monitor(g,x,4.5,2.1);monitor(g,3,4.5,-9.5);
 box(g,2.8,2.3,2.1,'#e9e9e5',12,4.45,-9.5);box(g,2.65,1.35,.08,'#3d6384',12,4.25,-8.42);
 for(const x of [-8,0,8]){box(g,6,.1,1.8,'#fff8df',x,8.85,0)}
 lettering(g,'FLIGHT DISPATCH',11,1.4,0,7.5,-11.62);
 // adjacent supervisor room, doorway open, generic furnishings
 box(g,12,.2,14,'#82756a',-23,-.1,-1);box(g,12,9,.3,wall,-23,4.5,-8);box(g,.3,9,14,wall,-29,4.5,-1);box(g,7,3,3,wood,-23,1.5,-4);box(g,7.3,.22,3.3,'#eee5d7',-23,3.11,-4);monitor(g,-23,4.4,-4);lettering(g,'FLIGHT SUPERVISOR',10,1.4,-23,6.5,-7.8);
 return g}
function ramp(){const g=new T.Group();box(g,220,.25,150,'#3c3b3e',0,-.15,0);box(g,220,.12,22,'#505158',0,.01,65);box(g,220,.035,.28,'#efc84c',0,.1,65);
 for(let i=0;i<5;i++){const x=-48+i*25;for(let j=0;j<4;j++){const z=-39+j*24;box(g,22,.06,19,'#77787a',x,.02,z);const a=cessna172();a.position.set(x,.08,z);a.rotation.y=(i===3&&j===2)?.55:Math.PI;g.add(a)}}
 for(let j=0;j<4;j++){const z=-39+j*24;box(g,20,.06,19,'#77787a',-82,.02,z);const a=cessna172();a.position.set(-82,.08,z);a.rotation.y=Math.PI/2;g.add(a)}
 box(g,56,12,32,'#b9aa94',44,6,-63);box(g,57,.4,33,'#8c8278',44,12.2,-63);box(g,22,10,16,'#b9aa94',5,5,-55);box(g,8,5,.16,glass,38,5,-46.9);box(g,4,7,.2,'#36424c',51,3.5,-46.8);lettering(g,'FLIGHT DISPATCH',23,2.3,44,9,-46.75);lettering(g,'FLIGHT SUP',17,1.5,5,7,-46.8);
 for(const x of [-96,-16,83]){rod(g,[x,0,-47],[x,20,-47],.2,'#777779');box(g,3,.35,1.1,'#bdbdbd',x,20,-47);box(g,2.7,.08,.9,'#fff2c5',x,19.78,-47)}
 const mark=sign('ERAU',32,9,'#3c3b3e','#e7d8ad',150);mark.rotation.x=-Math.PI/2;mark.position.set(28,.12,48);g.add(mark);
 for(let i=0;i<15;i++){const x=-210+i*30;const m=new T.Mesh(new T.ConeGeometry(28+(i%4)*7,24+(i%5)*8,5),mat('#4b4a58'));m.position.set(x,5,-145-(i%3)*12);m.rotation.y=i*.8;g.add(m)}
 return g}
export default{
async create({THREE,scene}){setThree(THREE);await loadFonts();scene.background=new T.Color('#e4a18a');scene.fog=new T.Fog('#d7a398',140,390);const ambient=new T.HemisphereLight('#f3c8bb','#77717a',2.0);scene.add(ambient);const sun=new T.DirectionalLight('#ffd0a0',2.6);sun.position.set(-65,22,40);scene.add(sun);const indoorLight=new T.DirectionalLight('#fff4e2',1.2);indoorLight.position.set(0,20,10);scene.add(indoorLight);const outside=ramp(),inside=dispatch();inside.position.set(400,0,0);scene.add(outside,inside);
 const stue=Classic({name:'Stue',skin:'#d8ae8f',hair:{style:'messy',color:'#392b24'},top:{kind:'tee',color:'#253b52',sleeve:.36},pants:{kind:'plain',color:'#e0d5bb',shoes:'#17191c'},seed:87});stue.wear('moustache','#51372b');stue.wear('necklace','#c9cbd0');scene.add(stue.root);return {outside,inside,stue,all:[stue],mouth:await loadMouth(),ambient,sun,indoorLight}},
update(env){const {state:S,index:k,raw,dur}=env;const d=direct(env,S.all);const p=Math.min(1,raw/dur);S.outside.visible=k<2;S.inside.visible=k>=2;S.sun.intensity=k<2?2.6:.3;S.indoorLight.intensity=k<2?.25:2;S.ambient.intensity=k<2?1.8:2.3;
 if(k===0){d.allowEmpty();d.cam([-96+p*25,25,76-p*8],[-5,1,-12],58)}
 else if(k===1){d.allowEmpty();d.cam([-34+p*5,5.5,-12],[-48,3,-15],48)}
 else if(k===2){d.allowEmpty();d.cam([411-p*5,6.6,11],[400,4.5,-7],60)}
 else{d.show(S.stue,400,0,-2,0,p>.65?'shout':'smile');d.shot('medium',S.stue,{side:12,move:'push'});}
 d.done()},
render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping;renderShot(renderer,scene,camera,{dof:state.dof})}
}
