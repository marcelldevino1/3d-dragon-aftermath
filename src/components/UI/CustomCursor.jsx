import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const glow = glowRef.current

    if (!cursor || !glow) return

    // 1. SINKRONISASI POSISI MOUSE (Menggunakan quickSetter demi performa 60fps)
    const setCursorX = gsap.quickSetter(cursor, "x", "px")
    const setCursorY = gsap.quickSetter(cursor, "y", "px")

    const onMouseMove = (e) => {
      // Titik inti langsung menempel di ujung mouse
      setCursorX(e.clientX - 4)
      setCursorY(e.clientY - 4)
      
      // Lingkaran luar bergeser dengan efek smooth easing (agak lambat mengejar mouse)
      gsap.to(glow, {
        x: e.clientX - 16,
        y: e.clientY - 16,
        duration: 0.15,
        ease: "power2.out"
      })
    }

    // 2. INTERAKSI HOVER: Membesar saat menyentuh elemen interaktif (button/link)
    const onMouseOver = (e) => {
      if (e.target.closest('button, a, [role="button"]')) {
        gsap.to(glow, { 
          scale: 1.8, 
          backgroundColor: "rgba(234, 88, 12, 0.35)", // Makin oranye pekat
          borderColor: "#ea580c",
          duration: 0.3 
        })
        gsap.to(cursor, { 
          scale: 0.5, // Titik tengah mengecil fokus
          backgroundColor: "#ea580c", 
          duration: 0.3 
        })
      }
    }

    const onMouseOut = (e) => {
      if (e.target.closest('button, a, [role="button"]')) {
        gsap.to(glow, { 
          scale: 1, 
          backgroundColor: "rgba(234, 88, 12, 0.15)", 
          borderColor: "rgba(234, 88, 12, 0.4)",
          duration: 0.3 
        })
        gsap.to(cursor, { 
          scale: 1, 
          backgroundColor: "#ffffff", 
          duration: 0.3 
        })
      }
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseover', onMouseOver)
    window.addEventListener('mouseout', onMouseOut)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseover', onMouseOver)
      window.removeEventListener('mouseout', onMouseOut)
    }
  }, [])

  return (
    // hidden md:block berguna agar kursor kustom tersembunyi di HP (karena HP pakai layar sentuh)
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">
      {/* 1. Lingkaran Luar (Pendaran Bara Api) */}
      <div 
        ref={glowRef} 
        className="absolute w-8 h-8 rounded-full border border-ember-orange/40 bg-ember-orange/15 shadow-[0_0_15px_rgba(234,88,12,0.4)] will-change-transform"
      />
      {/* 2. Titik Inti (Inti Panas Api) */}
      <div 
        ref={cursorRef} 
        className="absolute w-2 h-2 rounded-full bg-white shadow-[0_0_8px_#fff,0_0_15px_#ea580c] will-change-transform"
      />
    </div>
  )
}