"use client"

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function ParticleGlobe() {
  const pointsRef = useRef()

  const particleCount = 2000
  const globeRadius = 2.5

  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / particleCount)
      const theta = Math.sqrt(particleCount * Math.PI) * phi
      
      pos[i * 3] = globeRadius * Math.cos(theta) * Math.sin(phi)
      pos[i * 3 + 1] = globeRadius * Math.sin(theta) * Math.sin(phi)
      pos[i * 3 + 2] = globeRadius * Math.cos(phi)
    }
    return pos
  }, [particleCount, globeRadius])

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.003
      
      // Subtle tilt based on pointer
      const targetX = state.pointer.y * 0.2
      const targetZ = -state.pointer.x * 0.2
      
      pointsRef.current.rotation.x += (targetX - pointsRef.current.rotation.x) * 0.05
      pointsRef.current.rotation.z += (targetZ - pointsRef.current.rotation.z) * 0.05
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color="#38bdf8" size={0.05} transparent opacity={0.8} />
    </points>
  )
}

function BackgroundParticles() {
  const pointsRef = useRef()
  const particleCount = 300

  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return pos
  }, [particleCount])

  useFrame(() => {
    if (pointsRef.current) {
      pointsRef.current.position.y += 0.005
      if (pointsRef.current.position.y > 10) {
        pointsRef.current.position.y = -10
      }
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color="#64748b" size={0.03} transparent opacity={0.4} />
    </points>
  )
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6] }}>
      <BackgroundParticles />
      <ParticleGlobe />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
    </Canvas>
  )
}
