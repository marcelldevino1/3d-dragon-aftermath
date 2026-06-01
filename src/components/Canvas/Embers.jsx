import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Embers({ count = 250 }) {
  const pointsRef = useRef()

  // 1. MEMBUAT DATA KOORDINAT ACAK (X, Y, Z) & KECEPATAN TIAP PARTIKEL
  const [positions, speeds, sways] = useMemo(() => {
    const positions = new Float32Array(count * 3) // Tiap partikel butuh 3 titik: X, Y, Z
    const speeds = new Float32Array(count)       // Kecepatan melayang ke atas
    const sways = new Float32Array(count)        // Frekuensi ayunan angin

    for (let i = 0; i < count; i++) {
      // Menyebar partikel di area kotak berukuran 10x10x10 di sekitar maket
      positions[i * 3] = (Math.random() - 0.5) * 10     // X (Kiri - Kanan)
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10 // Y (Atas - Bawah)
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 // Z (Depan - Belakang)
      
      speeds[i] = 0.005 + Math.random() * 0.015  // Variasi kecepatan naik
      sways[i] = 0.5 + Math.random() * 1.5       // Variasi ayunan angin
    }

    return [positions, speeds, sways]
  }, [count])

  // 2. ANIMASI LOOP: MENGGERAKKAN PARTIKEL TIAP FRAME
  useFrame((state) => {
    if (!pointsRef.current) return
    
    const geo = pointsRef.current.geometry
    const posAttr = geo.attributes.position
    const time = state.clock.getElapsedTime()

    for (let i = 0; i < count; i++) {
      let x = posAttr.getX(i)
      let y = posAttr.getY(i)
      let z = posAttr.getZ(i)

      // Gerakan 1: Naikkan posisi Y (Melayang ke atas)
      y += speeds[i]

      // Gerakan 2: Ayunan halus ke kiri-kanan (X) & depan-belakang (Z) menggunakan rumus Sinus
      x += Math.sin(time * sways[i] + i) * 0.003
      z += Math.cos(time * sways[i] + i) * 0.002

      // Batas Atas: Jika partikel sudah terbang terlalu tinggi (melewati langit-langit), 
      // kembalikan posisinya ke bawah lantai dengan koordinat acak baru
      if (y > 5) {
        y = -4
        x = (Math.random() - 0.5) * 10
        z = (Math.random() - 0.5) * 10
      }

      // Masukkan kembali koordinat yang baru ke dalam sistem memori GPU
      posAttr.setX(i, x)
      posAttr.setY(i, y)
        posAttr.setZ(i, z)
    }

    // WAJIB: Beritahu Three.js bahwa data posisi partikel telah berubah agar dirender ulang
    posAttr.needsUpdate = true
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
      {/* PENGATURAN MATERIAL BARA API */}
      <pointsMaterial
        size={0.06}                  // Ukuran butiran abu
        color="#f97316"              // Warna Oranye bara api yang menyala
        transparent={true}           // Mengaktifkan fitur opacity
        opacity={0.6}                // Transparansi partikel agar terlihat menyatu dengan udara
        blending={THREE.AdditiveBlending} // Trik Awwwards: Bikin partikel otomatis makin bersinar terang kalau saling bertumpukan
        depthWrite={false}           // Mencegah glitch kotak hitam di sekitar partikel
      />
    </points>
  )
}