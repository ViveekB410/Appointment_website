"use client";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Sphere, Torus, Box } from "@react-three/drei";

export default function Scene3D(){
 return <div style={{height:430,width:"100%"}}><Canvas camera={{position:[0,0,7],fov:45}}>
  <ambientLight intensity={1.2}/><pointLight position={[4,5,6]} intensity={3}/>
  <Float speed={2} rotationIntensity={1.2} floatIntensity={1.8}><Torus args={[1.55,.28,32,100]} position={[0,0,0]}><meshStandardMaterial color="#8b5cf6" metalness={.65} roughness={.18}/></Torus></Float>
  <Float speed={1.7}><Sphere args={[.62,48,48]} position={[-2.1,1.15,.6]}><meshStandardMaterial color="#ec4899" metalness={.55} roughness={.12}/></Sphere></Float>
  <Float speed={2.4}><Box args={[1.05,1.05,1.05]} position={[2.2,-1.05,.4]} rotation={[.6,.7,.2]}><meshStandardMaterial color="#38bdf8" metalness={.5} roughness={.17}/></Box></Float>
  <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.5}/>
 </Canvas></div>
}
