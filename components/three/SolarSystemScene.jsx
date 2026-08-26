"use client"

import { useRef, useState, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html, Line } from '@react-three/drei'
import * as THREE from 'three'

const planetsData = [
  {
    name: "Mobile",
    color: "#38bdf8",
    orbitRadius: 2.2,
    orbitSpeed: 0.4,
    size: 0.28,
    moons: ["Flutter", "Dart", "Supabase"]
  },
  {
    name: "Web",
    color: "#a78bfa",
    orbitRadius: 3.3,
    orbitSpeed: 0.25,
    size: 0.32,
    moons: ["Next.js", "Vue.js", "React", "Node.js"]
  },
  {
    name: "AI/ML",
    color: "#34d399",
    orbitRadius: 4.4,
    orbitSpeed: 0.18,
    size: 0.26,
    moons: ["Python", "Claude API", "Gemini"]
  },
  {
    name: "Backend",
    color: "#fbbf24",
    orbitRadius: 5.4,
    orbitSpeed: 0.13,
    size: 0.24,
    moons: ["MongoDB", "PostgreSQL", "Express"]
  },
  {
    name: "Tools",
    color: "#f472b6",
    orbitRadius: 6.4,
    orbitSpeed: 0.09,
    size: 0.22,
    moons: ["Git", "Vercel", "Figma", "ESP32"]
  }
]

function Sun() {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const scale = 1.0 + Math.sin(clock.elapsedTime * 2) * 0.04
      meshRef.current.scale.set(scale, scale, scale)
    }
  })

  return (
    <group>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshStandardMaterial color="#fb923c" emissive="#fb923c" emissiveIntensity={1.5} />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={2} distance={20} color="#fb923c" />
      <Html distanceFactor={15} position={[0, -1.2, 0]} center zIndexRange={[100, 0]}>
        <div className="text-[#fb923c] text-sm font-semibold tracking-wider">Tarshit</div>
      </Html>
    </group>
  )
}

function OrbitPath({ radius }) {
  const points = useMemo(() => {
    const pts = []
    for (let i = 0; i <= 128; i++) {
      const angle = (i / 128) * Math.PI * 2
      pts.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0))
    }
    return pts
  }, [radius])

  return (
    <Line 
      points={points} 
      color="rgba(255,255,255,0.04)" 
      lineWidth={1} 
      rotation={[-Math.PI / 2, 0, 0]} 
      transparent 
    />
  )
}

function Planet({ planet, initialAngle }) {
  const groupRef = useRef()
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  const angleRef = useRef(initialAngle)

  useFrame((state, delta) => {
    if (!hovered) {
      angleRef.current += planet.orbitSpeed * delta
    }
    
    if (groupRef.current) {
      const x = Math.cos(angleRef.current) * planet.orbitRadius
      const z = Math.sin(angleRef.current) * planet.orbitRadius
      const y = Math.sin(angleRef.current * 0.3) * 0.4
      groupRef.current.position.set(x, y, z)
    }

    const targetScale = hovered ? 1.4 : 1
    if (meshRef.current) {
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)
    }
  })

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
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
        <sphereGeometry args={[planet.size, 32, 32]} />
        <meshStandardMaterial 
          color={planet.color} 
          emissive={planet.color} 
          emissiveIntensity={0.8} 
        />
      </mesh>
      
      {hovered && (
        <Html distanceFactor={12} position={[0, planet.size + 0.5, 0]} center zIndexRange={[100, 0]}>
          <div 
            className="flex flex-col items-center p-3 backdrop-blur-md"
            style={{ 
              backgroundColor: 'rgba(3,7,18,0.9)', 
              border: `1px solid ${planet.color}`,
              borderRadius: '12px',
              minWidth: '120px'
            }}
          >
            <span className="font-bold mb-2" style={{ color: planet.color }}>{planet.name}</span>
            <div className="flex flex-wrap justify-center gap-1">
              {planet.moons.map(moon => (
                <span 
                  key={moon} 
                  className="text-[10px] px-2 py-0.5 rounded-full text-white/90 bg-white/10"
                >
                  {moon}
                </span>
              ))}
            </div>
          </div>
        </Html>
      )}
    </group>
  )
}

export default function SolarSystemScene() {
  return (
    <div style={{ width: '100%', height: '650px' }}>
      <Canvas camera={{ position: [0, 4, 12] }} dpr={[1, 2]}>
        <ambientLight intensity={0.3} />
        <Sun />
        
        {planetsData.map((planet, i) => (
          <group key={planet.name}>
            <OrbitPath radius={planet.orbitRadius} />
            <Planet planet={planet} initialAngle={(i * Math.PI * 2) / planetsData.length} />
          </group>
        ))}

        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          autoRotate={false} 
        />
      </Canvas>
    </div>
  )
}
