import { useMemo, useRef } from "react"
import * as THREE from "three"
import { TrackballControls, useGLTF } from "@react-three/drei"
import { useFrame, useThree } from "@react-three/fiber"

type Props = {
  size: number
  color?: string
  position?: [number, number, number]
}

export default function Model(props: Props) {
  const {
    color,
    size,
  } = props

  const { scene } = useGLTF("/3d/Bear.glb")
  const { viewport } = useThree()
  const mesh = useRef<THREE.Mesh | null>(null)

  // один раз на экземпляр: свой клон и свои материалы
  const cloned = useMemo(() => {
    const c = scene.clone()
    
    c.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (mesh.isMesh) {
        mesh.material = Array.isArray(mesh.material)
          ? mesh.material.map((m) => m.clone())
          : mesh.material.clone()
      }
    })
    return c
  }, [scene])

  // случайный поворот считается один раз
  const rotation = useMemo<[number, number, number]>(
    () => [0, Math.random() * Math.PI * 2, 0.3],
    []
  )

  // цвет
  useMemo(() => {
    if (!color) return
    cloned.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (mesh.isMesh) {
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
        mats.forEach((m) => (m as THREE.MeshStandardMaterial).color?.set(color))
      }
    })
  }, [cloned, color])

  return (
    <group ref={mesh} scale={viewport.width / size} position={[0, -1, 0]}>
      <primitive object={cloned} rotation={rotation} />
      <TrackballControls 
        noPan 
        noZoom 
        rotateSpeed={3} 
      />
    </group>
  )
}


