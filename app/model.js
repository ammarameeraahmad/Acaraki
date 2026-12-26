import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {useEffect,useRef} from 'react'
export default function Model({part,open}){
 const box=useRef(), scene=useRef()
 useEffect(()=>{
 const el=box.current,s=new T.Scene(),cam=new T.PerspectiveCamera(32,1,1,3000)
 let renderer
 try{renderer=new T.WebGLRenderer({alpha:true,antialias:true})}catch{return}
 el.append(renderer.domElement)
 const controls=new OrbitControls(cam,renderer.domElement)
 controls.enablePan=false
 controls.minDistance=340
 controls.maxDistance=1500
 cam.position.set(400,450,720)
 controls.target.set(0,140,0)
 controls.update()
 s.add(new T.HemisphereLight(0xffffff,0x827965,2))
 const light=new T.DirectionalLight(0xfff4df,3)
 light.position.set(250,400,100);s.add(light)
 const groups=Array.from({length:5},()=>new T.Group())
 s.add(...groups)
 function add(i,g,x,y,z,color=0xc1c6be){
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({color,side:T.DoubleSide,metalness:.24,roughness:.38}))
 mesh.position.set(x,y,z);groups[i].add(mesh);return mesh}
 function rect(i,x,y,z,w,h,d,c){return add(i,new T.BoxGeometry(w,h,d),x,y,z,c)}
 function disc(i,x,y,z,r,h,c){return add(i,new T.CylinderGeometry(r,r,h,80),x,y,z,c)}
 rect(0,0,5,0,360,10,260,0x16463a)
 for(let x of [-155,155])for(let z of [-105,105])disc(0,x,-5,z,12,10,0x222222)
 rect(1,-115,14,0,25,8,13);rect(1,-87.5,24.5,0,80,13,13,0xe09832);rect(1,-60,35,0,25,8,13)
 rect(2,-60,41.5,0,180,5,180)
 add(3,new T.LatheGeometry([[0,0],[70,0],[70,170],[69,170],[69,1],[0,1]].map(p=>new T.Vector2(...p)),96),-60,44,0)
 disc(3,-60,108,0,68.9,1,0xdf790c)
 rect(4,110,42.5,0,100,65,160,0x214c42)
 rect(4,110,76,-30,50,2,25,0x102524)
 for(let x of [94,126])disc(4,x,77,25,6,4,x===94?0xfcc550:0xf0e8d0)
 const grid=new T.GridHelper(700,28,0xbdbdad,0xd6d6c9);grid.position.y=-11;s.add(grid)
 const draw=()=>renderer.render(s,cam)
 controls.addEventListener('change',draw)
 const resize=new ResizeObserver(()=>{cam.aspect=el.clientWidth/el.clientHeight;cam.fov=cam.aspect<1?46:34;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(el.clientWidth,el.clientHeight);draw()})
 resize.observe(el)
 scene.current={groups,draw}
 return ()=>{resize.disconnect();controls.dispose();s.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});renderer.dispose();renderer.domElement.remove()}
 },[])
 useEffect(()=>{if(!scene.current)return
 scene.current.groups.forEach((g,i)=>{g.position.y=open?[0,45,95,145,40][i]:0;g.children.forEach(m=>m.material.emissive.set(i===part?0x633306:0))});scene.current.draw()},[part,open])
 return <div className="scene" ref={box}><small>Model memerlukan WebGL 2</small></div>
}
