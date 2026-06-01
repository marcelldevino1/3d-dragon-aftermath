import { Canvas, useThree, useFrame } from '@react-three/fiber'
import { Environment, ContactShadows, Loader, useProgress } from '@react-three/drei'
import { Suspense, useEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import DragonModel from './DragonModel'
import Embers from './Embers'

// MATRIKS KOORDINAT WAYPOINT (Bisa kamu edit angkanya hasil dari Pro-Tip Debugger)
const viewWaypoints = {
  1: { pos: [0, 2, 7], target: [0, -1.8, 0] },          // 01: Overview (Default)
  2: { pos: [0.1, -0.9, 1.5], target: [0, -1.1, -2] },   // 02: Main Street
  3: { pos: [-1.2, -1, 1.2], target: [-0.5, -1.8, 0.2] },// 03: Dragon Slayers
  4: { pos: [1.4, -0.4, 0.8], target: [0.8, -0.1, 0] },  // 04: Rescue Team
  5: { pos: [-0.6, 0.2, 0.5], target: [-0.3, -0.2, 0] }  // 05: Firefighters
}

function WaypointCameraController({ currentView }) {
  const { camera } = useThree()
  const { active } = useProgress()
  const lookAtTarget = useRef(new THREE.Vector3(0, -1.8, 0))

  // 1. Mengunci pandangan kamera ke target secara realtime
  useFrame(() => {
    camera.lookAt(lookAtTarget.current)
  })

  // 2. Animasi perpindahan posisi kamera dan target fokus saat tombol diklik
  useEffect(() => {
    if (active) return

    const config = viewWaypoints[currentView]
    if (!config) return

    gsap.to(camera.position, {
      x: config.pos[0],
      y: config.pos[1],
      z: config.pos[2],
      duration: 2.5,
      ease: "power2.inOut"
    })

    gsap.to(lookAtTarget.current, {
      x: config.target[0],
      y: config.target[1],
      z: config.target[2],
      duration: 2.5,
      ease: "power2.inOut"
    })
  }, [currentView, camera, active])

  // 3. Cinematic Intro saat pertama kali masuk website
  useEffect(() => {
    if (!active) {
      camera.position.set(0, -0.2, 2.5)
      lookAtTarget.current.set(0, -1.8, 0)
      const tl = gsap.timeline({
        onComplete: () => { document.body.style.overflowY = "auto" }
      })
      document.body.style.overflowY = "hidden"
      tl.to(camera.position, { x: 0, y: 2, z: 7, duration: 3, ease: "power3.inOut" })
      tl.fromTo(".animate-fade-up", 
        { opacity: 0, y: 40, filter: "blur(10px)" }, 
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, stagger: 0.2, ease: "power4.out" },
        "-=1.8"
      )
    }
  }, [active, camera])

  // 4. 🔥 PRO-TIP INTEGRATED: DEBUGGER KLIK UNTUK MENCARI KOORDINAT CUSTOM
  useEffect(() => {
    const handleDebugClick = () => {
      console.log(
        `%c 🎯 CAMERA WAYPOINT DATA `, 
        "background: #ea580c; color: white; font-weight: bold; padding: 3px 6px; border-radius: 4px;"
      )
      console.log("pos:", [
        parseFloat(camera.position.x.toFixed(2)),
        parseFloat(camera.position.y.toFixed(2)),
        parseFloat(camera.position.z.toFixed(2))
      ])
      console.log("target:", [
        parseFloat(lookAtTarget.current.x.toFixed(2)),
        parseFloat(lookAtTarget.current.y.toFixed(2)),
        parseFloat(lookAtTarget.current.z.toFixed(2))
      ])
    }

    window.addEventListener('click', handleDebugClick)
    return () => window.removeEventListener('click', handleDebugClick)
  }, [camera])

  return null
}

export default function Scene({ currentView }) {
  return (
    <>
      <div className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none bg-ash-dark">
        <div className="absolute inset-0 z-10 vignette pointer-events-none" />
        <Canvas shadows dpr={[1, 2]}>
          <ambientLight intensity={0.3} color="#1e1b4b" />
          <directionalLight position={[-5, 8, -3]} intensity={1.2} color="#93c5fd" castShadow />
          <pointLight position={[0, -0.5, 0]} intensity={4} distance={8} color="#f97316" />
          <pointLight position={[2, -1, 1]} intensity={2} distance={5} color="#ef4444" />

          <Suspense fallback={null}>
            <DragonModel />
            <Embers count={250} /> 
            <ContactShadows position={[0, -1.8, 0]} resolution={1024} scale={12} blur={3} opacity={0.7} color="#000000" />
            <Environment preset="night" />
            <WaypointCameraController currentView={currentView} />
          </Suspense>
        </Canvas>
      </div>

      <Loader 
        containerStyles={{ background: '#080606' }} 
        innerStyles={{ width: '250px' }}
        barStyles={{ background: '#ea580c', height: '2px' }} 
        dataStyles={{ color: '#ffffff', fontFamily: 'monospace', fontSize: '14px' }}
        dataInterpolation={(p) => `CONNECTING ARCHIVE // ${p.toFixed(0)}%`}
      />
    </>
  )
}