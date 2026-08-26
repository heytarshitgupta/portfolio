"use client"

import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html, Line } from '@react-three/drei'
import * as THREE from 'three'
import { projects } from '@/data/projects'

const positions = {
  "HostelHive": [-3, 1.2, 0],
  "VakalatNama": [0, 2.0, 0],
  "SafeCircle": [3, 1.0, 0],
  "MeriMaa": [-2, -1.5, 0],
  "EasyShop": [1.5, -1.8, 0],
  "AI Khata Book": [3.5, -0.5, 0]
}

function ProjectNode({ project, position, onSelect }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame(() => {
    const targetScale = hovered ? 1.5 : 1
    if (meshRef.current) {
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15)
    }
  })

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation()
          onSelect(project)
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={(e) => {
          setHovered(false)
          document.body.style.cursor = 'auto'
        }}
      >
        <sphereGeometry args={[0.18, 32, 32]} />
        <meshStandardMaterial 
          color={project.color} 
          emissive={project.color} 
          emissiveIntensity={2} 
        />
      </mesh>
      {hovered && (
        <Html distanceFactor={10} position={[0, 0.4, 0]} center zIndexRange={[100, 0]}>
          <div 
            className="px-3 py-1 rounded-full whitespace-nowrap text-sm font-medium text-white backdrop-blur-md"
            style={{ 
              backgroundColor: '#030712', 
              border: `1px solid ${project.color}`,
              boxShadow: `0 0 10px ${project.color}40`
            }}
          >
            {project.title}
          </div>
        </Html>
      )}
    </group>
  )
}

function Connections() {
  const lines = [
    [positions["HostelHive"], positions["SafeCircle"]],
    [positions["VakalatNama"], positions["MeriMaa"]],
    [positions["EasyShop"], positions["AI Khata Book"]],
    [positions["VakalatNama"], positions["SafeCircle"]],
  ]

  return (
    <>
      {lines.map((pts, i) => (
        <Line 
          key={i}
          points={pts}
          color="rgba(56,189,248,0.2)"
          lineWidth={1}
          transparent
        />
      ))}
    </>
  )
}

export default function ConstellationScene({ onSelectProject }) {
  return (
    <div style={{ width: '100%', height: '600px' }}>
      <Canvas camera={{ position: [0, 0, 8] }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={1} />
        
        <Connections />
        
        {projects.map((project) => (
          <ProjectNode 
            key={project.id} 
            project={project} 
            position={positions[project.title]} 
            onSelect={onSelectProject} 
          />
        ))}

        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          autoRotate={true} 
          autoRotateSpeed={0.4} 
        />
      </Canvas>
    </div>
  )
}
