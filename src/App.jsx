import { useState } from 'react'
import Scene from './components/Canvas/Scene'
import Interface from './components/UI/Interface'
import CustomCursor from './components/UI/CustomCursor'
import { useLenis } from './hooks/useLenis'

function App() {
  useLenis() // Mengaktifkan smooth scroll
  const [currentView, setCurrentView] = useState(1)

  return (
    <main className="bg-ash-dark w-full min-h-screen text-white font-sans overflow-x-hidden">
      <Scene currentView={currentView} />
      <Interface currentView={currentView} setCurrentView={setCurrentView} />
      
      {/* 2. PASANG COMPONENT KURSOR DI SINI */}
      <CustomCursor />
    </main>
  )
}

export default App