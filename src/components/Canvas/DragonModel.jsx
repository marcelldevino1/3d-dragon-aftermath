import { useGLTF, useAnimations } from '@react-three/drei'
import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function DragonModel() {
  const group = useRef()
  const { scene, animations } = useGLTF('/dragon.glb') 
  const { actions } = useAnimations(animations, group)

  useEffect(() => {
    // Memutar semua animasi bawaan asset
    Object.values(actions).forEach((action) => {
      action.reset().fadeIn(0.5).play()
    })

    // Posisi & Rotasi Awal (Hero Section)
    group.current.position.set(0, -1.8, 0)
    group.current.rotation.set(0.4, -Math.PI / 4, 0)

    const ctx = gsap.context(() => {
      // Beri sedikit jeda agar DOM HTML selesai digambar sempurna
      setTimeout(() => {
        
        // ==========================================
        // 1. ANIMASI SECTION 2: CHRONICLES (MANDIRI)
        // ==========================================
        gsap.to(group.current.rotation, {
          y: Math.PI / 3, 
          x: 0.2,
          scrollTrigger: {
            trigger: "#section-chronicles",
            start: "top bottom", // Mulai saat section masuk dari bawah layar
            end: "top top",     // Selesai saat bagian atas section menyentuh atas layar
            scrub: 1,
            immediateRender: false // Mencegah bug lompat/skip nilai awal
          }
        })

        gsap.to(group.current.position, {
          x: -2,
          z: -0.5,
          scrollTrigger: {
            trigger: "#section-chronicles",
            start: "top bottom",
            end: "top top",
            scrub: 1,
            immediateRender: false
          }
        })

        // ==========================================
        // 2. ANIMASI SECTION 3: SURVIVAL (MANDIRI)
        // ==========================================
        gsap.to(group.current.rotation, {
          y: -Math.PI / 6,
          x: 0.5,
          scrollTrigger: {
            trigger: "#section-survival",
            start: "top bottom",
            end: "top top",
            scrub: 1,
            immediateRender: false
          }
        })

        gsap.to(group.current.position, {
          x: 0,
          z: 3.5, // Efek zoom-in parah
          y: -2.8,
          scrollTrigger: {
            trigger: "#section-survival",
            start: "top bottom",
            end: "top top",
            scrub: 1,
            immediateRender: false
          }
        })

        // Refresh agar GSAP memetakan ulang koordinat layar dengan akurat
        ScrollTrigger.refresh()
      }, 100)
    })

    return () => ctx.revert()
  }, [actions])

  // Efek floating pasif di udara
  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.getElapsedTime()
    group.current.position.y = gsap.utils.interpolate(
      group.current.position.y,
      group.current.position.y + Math.sin(t * 0.8) * 0.002, // Dibuat sangat mikro agar tidak tabrakan dengan scroll
      0.1
    )
  })

  scene.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true
      child.receiveShadow = true
    }
  })

  return <primitive ref={group} object={scene} scale={0.7} />
}

useGLTF.preload('/dragon.glb')