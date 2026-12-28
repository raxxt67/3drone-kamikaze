import * as T from 'three';
export function createBoom(scene,h){
 const ball=new T.IcosahedronGeometry(1,1),disc=new T.CircleGeometry(2,20),parts=[],marks=[];
 const mat=(color,glow,opacity=1)=>new T.MeshBasicMaterial({color,opacity,transparent:true,depthWrite:false,blending:glow?T.AdditiveBlending:T.NormalBlending});
 const light=new T.PointLight(0xff8a30,0,40);scene.add(light);
 const spawn=(at,color,glow,count,speed,size,life,up,g)=>{for(let i=0;i<count;i++){const m=new T.Mesh(ball,mat(color,glow)),v=new T.Vector3().randomDirection().multiplyScalar(speed*(.3+Math.random()*.7));v.y=Math.abs(v.y)+up;m.position.copy(at);m.scale.setScalar(size*.4);scene.add(m);parts.push({m,v,g,t:0,life:life*(.6+Math.random()*.4),s:size*(.5+Math.random())})}};
 return{
  at(p){light.position.copy(p);light.position.y+=1;light.intensity=300;
   spawn(p,0xffd27a,true,6,3,.9,.4,0,0);spawn(p,0xff5a14,true,12,9,.5,.8,1,4);spawn(p,0x241f1a,false,20,11,.08,1.8,3,14);spawn(p,0x4a4640,false,14,2.5,1.1,7,1.4,-.2);
   const s=new T.Mesh(disc,mat(0x050403,false,.7));s.rotation.x=-Math.PI/2;s.position.set(p.x,h(p.x,p.z)+.12,p.z);scene.add(s);marks.push(s);if(marks.length>6)scene.remove(marks.shift())},
  update(dt){light.intensity*=Math.exp(-dt*6);for(let i=parts.length-1;i>=0;i--){const q=parts[i],m=q.m;q.t+=dt;const k=q.t/q.life;if(k>=1){scene.remove(m);m.material.dispose();parts.splice(i,1);continue}
   q.v.y-=q.g*dt;q.v.multiplyScalar(Math.exp(-dt*1.5));m.position.addScaledVector(q.v,dt);m.position.y=Math.max(m.position.y,h(m.position.x,m.position.z));m.scale.setScalar(q.s*(.4+k));m.material.opacity=(1-k)*.9}}}}
