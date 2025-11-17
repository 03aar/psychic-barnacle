'use client'

import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { BrandGenome } from './brand-genome-engine'

interface WebGLEnvironmentProps {
  genome: BrandGenome
  sentiment?: 'positive' | 'neutral' | 'negative'
  children?: React.ReactNode
}

function Particles({
  count,
  colors,
  sentiment
}: {
  count: number
  colors: string[]
  sentiment?: 'positive' | 'neutral' | 'negative'
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null!)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
        ],
        velocity: [
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02,
        ],
        color: colors[Math.floor(Math.random() * colors.length)]
      })
    }
    return temp
  }, [count, colors])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()

    particles.forEach((particle, i) => {
      const [x, y, z] = particle.position as number[]
      const [vx, vy, vz] = particle.velocity as number[]

      // Update position
      particle.position = [
        x + vx,
        y + vy + Math.sin(time + i) * 0.01,
        z + vz
      ]

      // Wrap around
      if (Math.abs(particle.position[0]) > 10) particle.position[0] *= -0.9
      if (Math.abs(particle.position[1]) > 10) particle.position[1] *= -0.9
      if (Math.abs(particle.position[2]) > 10) particle.position[2] *= -0.9

      dummy.position.set(...particle.position)

      // Scale based on sentiment
      const scale = sentiment === 'positive' ? 1.2 : sentiment === 'negative' ? 0.8 : 1.0
      dummy.scale.setScalar(scale * (0.05 + Math.sin(time + i) * 0.02))

      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    })

    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.1, 8, 8]} />
      <meshBasicMaterial transparent opacity={0.6} />
    </instancedMesh>
  )
}

function AnimatedBackground({
  colors,
  sentiment
}: {
  colors: string[]
  sentiment?: 'positive' | 'neutral' | 'negative'
}) {
  const meshRef = useRef<THREE.Mesh>(null!)

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.1
      meshRef.current.rotation.y = time * 0.15
    }
  })

  // Adjust colors based on sentiment
  const adjustedColor = sentiment === 'positive'
    ? new THREE.Color(colors[0]).multiplyScalar(1.2)
    : sentiment === 'negative'
    ? new THREE.Color(colors[0]).multiplyScalar(0.7)
    : new THREE.Color(colors[0])

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} scale={[4, 4, 4]}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial
          color={adjustedColor}
          attach="material"
          distort={0.4}
          speed={sentiment === 'positive' ? 3 : sentiment === 'negative' ? 1 : 2}
          roughness={0.5}
          metalness={0.8}
          transparent
          opacity={0.3}
        />
      </mesh>
    </Float>
  )
}

function GradientSphere({ colors }: { colors: string[] }) {
  return (
    <mesh position={[0, 0, -5]} scale={[10, 10, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial transparent opacity={0.2}>
        <primitive
          attach="map"
          object={(() => {
            const canvas = document.createElement('canvas')
            canvas.width = 512
            canvas.height = 512
            const ctx = canvas.getContext('2d')!
            const gradient = ctx.createRadialGradient(256, 256, 0, 256, 256, 256)
            gradient.addColorStop(0, colors[0] + '80')
            gradient.addColorStop(0.5, colors[1] + '40')
            gradient.addColorStop(1, colors[2] + '00')
            ctx.fillStyle = gradient
            ctx.fillRect(0, 0, 512, 512)
            return new THREE.CanvasTexture(canvas)
          })()}
        />
      </meshBasicMaterial>
    </mesh>
  )
}

function Scene({ genome, sentiment }: { genome: BrandGenome; sentiment?: string }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color={genome.colors[1]} />

      <GradientSphere colors={genome.colors} />
      <AnimatedBackground
        colors={genome.colors}
        sentiment={sentiment as 'positive' | 'neutral' | 'negative'}
      />
      <Particles
        count={genome.visualTheme.particleCount}
        colors={genome.colors}
        sentiment={sentiment as 'positive' | 'neutral' | 'negative'}
      />
    </>
  )
}

export function WebGLEnvironment({ genome, sentiment, children }: WebGLEnvironmentProps) {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
        <Suspense fallback={null}>
          <Scene genome={genome} sentiment={sentiment} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Suspense>
      </Canvas>
      {children}
    </div>
  )
}
