
import { useMemo } from 'react'
import * as THREE from 'three'
import { MeshReflectorMaterial } from '@react-three/drei'

function makeNoiseTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 128
    canvas.height = 128

    const ctx = canvas.getContext('2d')
    const image = ctx.createImageData(128, 128)

    for (let i = 0; i < 128 * 128; i++) {
      const value = 110 + Math.random() * 40
      image.data.set([value, value, value, 255], i * 4)
    }

    ctx.putImageData(image, 0, 0)

    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    texture.repeat.set(6, 6)

    return texture
  }, [])
}

function makeShadowTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 256

    const ctx = canvas.getContext('2d')
    const gradient = ctx.createRadialGradient(
      128, 128, 0, 128, 128, 128
    )

    gradient.addColorStop(0, 'rgba(0,0,0,0.85)')
    gradient.addColorStop(0.35, 'rgba(0,0,0,0.45)')
    gradient.addColorStop(1, 'rgba(0,0,0,0)')

    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 256, 256)

    return new THREE.CanvasTexture(canvas)
  }, [])
}

export default function ReflectiveFloor() {
  const noise = makeNoiseTexture()
  const shadow = makeShadowTexture()

  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position-y={0}>
        <planeGeometry args={[400, 400]} />

        <MeshReflectorMaterial
          resolution={1024}
          blur={[160, 40]}
          mixBlur={0.25}
          mixStrength={62}
          mixContrast={1.05}
          mirror={0.97}
          depthScale={0.35}
          minDepthThreshold={0.35}
          maxDepthThreshold={1.6}
          distortion={0.06}
          distortionMap={noise}
          color="#1a1418"
          metalness={0}
          roughness={0.75}
        />
      </mesh>

      <mesh
        rotation-x={-Math.PI / 2}
        position={[0, 0.004, 0]}
        renderOrder={0}
      >
        <planeGeometry args={[1.6, 1.6]} />
        <meshBasicMaterial
          map={shadow}
          transparent
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <mesh
        rotation-x={-Math.PI / 2}
        position={[0.05, 0.003, 0.1]}
        renderOrder={0}
      >
        <planeGeometry args={[7, 7]} />
        <meshBasicMaterial
          map={shadow}
          transparent
          opacity={0.45}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}
