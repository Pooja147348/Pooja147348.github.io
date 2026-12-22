import * as THREE from 'three';
const canvas=document.querySelector('#scene');
if(canvas && window.matchMedia('(prefers-reduced-motion: reduce)').matches===false){
 const scene=new THREE.Scene();
 const camera=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,.1,100);
 camera.position.set(0,0,9);
 const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);
 const group=new THREE.Group();scene.add(group);
 const geo=new THREE.IcosahedronGeometry(1.55,2);
 const mat=new THREE.MeshPhysicalMaterial({color:0x8b7cf6,metalness:.62,roughness:.19,transparent:true,opacity:.78,transmission:.12,clearcoat:1,wireframe:false});
 const orb=new THREE.Mesh(geo,mat);group.add(orb);
 const wire=new THREE.Mesh(new THREE.IcosahedronGeometry(1.59,1),new THREE.MeshBasicMaterial({color:0x75dff5,wireframe:true,transparent:true,opacity:.23}));group.add(wire);
 const ringMat=new THREE.MeshBasicMaterial({color:0x9b8bff,transparent:true,opacity:.52});
 for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(2.05+i*.25,.006,8,180),ringMat);ring.rotation.set(.7+i*.6,.4+i*.5,.3);group.add(ring)}
 const points=new THREE.BufferGeometry(),arr=[];for(let i=0;i<650;i++){const r=3.1+Math.random()*2.7,a=Math.random()*Math.PI*2,b=Math.acos(2*Math.random()-1);arr.push(r*Math.sin(b)*Math.cos(a),r*Math.sin(b)*Math.sin(a),r*Math.cos(b))}
 points.setAttribute('position',new THREE.Float32BufferAttribute(arr,3));
 group.add(new THREE.Points(points,new THREE.PointsMaterial({color:0x8ddff0,size:.018,transparent:true,opacity:.65})));
 const light=new THREE.PointLight(0x9b8bff,45);light.position.set(3,3,5);scene.add(light);scene.add(new THREE.AmbientLight(0x8794c9,1.4));
 let mx=0,my=0;window.addEventListener('pointermove',e=>{mx=(e.clientX/innerWidth-.5)*.4;my=(e.clientY/innerHeight-.5)*.25},{passive:true});
 function animate(){requestAnimationFrame(animate);group.rotation.y+=(mx-group.rotation.y)*.025;group.rotation.x+=(my-group.rotation.x)*.025;orb.rotation.x+=.002;orb.rotation.y+=.003;wire.rotation.x-=.001;wire.rotation.y+=.0015;renderer.render(scene,camera)}animate();
 addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
}
const menu=document.querySelector('.menu'),nav=document.querySelector('.nav');menu?.addEventListener('click',()=>nav.classList.toggle('open'));document.querySelectorAll('.nav nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.section-label,.intro-grid,.skill-card,.project,.timeline article,.education-row,.cert-row').forEach(el=>{el.classList.add('reveal');reveal.observe(el)});
