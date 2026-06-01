import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

const waypointLabels = [
  { id: 1, name: "Overview" },
  { id: 2, name: "Main Street" },
  { id: 3, name: "Dragon Slayers" },
  { id: 4, name: "Rescue Team" },
  { id: 5, name: "Firefighters" }
]

export default function Interface({ currentView, setCurrentView }) {
  const containerRef = useRef()

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".hero-title", { yPercent: 30, scrollTrigger: { trigger: "#section-hero", start: "top top", end: "bottom top", scrub: true } })
      gsap.to(".hero-desc", { yPercent: -20, scrollTrigger: { trigger: "#section-hero", start: "top top", end: "bottom top", scrub: true } })
      gsap.to(".chronicles-card", { y: -100, scrollTrigger: { trigger: "#section-chronicles", start: "top bottom", end: "bottom top", scrub: true } })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="relative z-20 pointer-events-none w-full flex flex-col">
      
      {/* MENU NAVIGASI LIST HOTSPOTS */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 pointer-events-auto flex flex-col gap-3 bg-black/50 border border-white/5 p-5 backdrop-blur-xl rounded-2xl min-w-[180px] shadow-2xl">
        <span className="text-[10px] font-mono text-amber-500 font-bold tracking-[0.2em] mb-2 block border-b border-white/10 pb-2">LOCATION LOG</span>
        
        {waypointLabels.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`w-full text-left font-mono text-xs py-2 px-3 rounded-lg border transition-all duration-300 flex items-center gap-3 ${
              currentView === item.id
                ? "bg-gradient-to-r from-red-950/50 to-ember-orange/20 text-ember-orange border-ember-orange shadow-[0_0_15px_rgba(234,88,12,0.15)] font-bold translate-x-1"
                : "bg-transparent text-gray-400 border-transparent hover:text-white hover:bg-white/5"
            }`}
          >
            <span className={currentView === item.id ? "text-ember-orange" : "text-gray-600"}>0{item.id}</span>
            {item.name}
          </button>
        ))}
      </div>

      {/* TOP HEADER NAVBAR */}
      <nav className="fixed top-0 z-50 w-full p-8 flex justify-between items-start pointer-events-auto">
        <div className="flex flex-col animate-fade-up opacity-0">
          <div className="text-ember-orange font-mono text-xs tracking-[0.3em] uppercase">Chronicles of Eldor // Archive</div>
          <div className="font-serif font-black text-3xl tracking-wide text-white uppercase mt-1">THE AFTERMATH</div>
        </div>
        <div className="font-mono text-xs text-gray-500 text-right bg-black/40 backdrop-blur-md p-3 border border-white/5 rounded-md animate-fade-up opacity-0">
          CHAPTER IV <br /> <span className="text-amber-600">ERA OF ASH</span>
        </div>
      </nav>

      {/* SECTION 1: HERO */}
      <section id="section-hero" className="h-screen w-full px-12 flex items-center justify-start pointer-events-auto pt-20">
        <div className="flex flex-col gap-6 max-w-xl z-10">
          <div className="inline-block bg-red-950/40 text-red-400 font-mono px-4 py-1.5 rounded-sm text-xs tracking-widest w-fit border border-red-800/40 animate-fade-up opacity-0">
            DRAGON ATTACK // AREA COMPROMISED
          </div>
          <h1 className="hero-title text-6xl md:text-8xl font-serif font-black tracking-tight text-white leading-[0.9] animate-fade-up opacity-0 will-change-transform">
            Wrath <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ember-orange via-ember-red to-ancient-gold font-serif italic font-normal normal-case">
              of the Dragon.
            </span>
          </h1>
          <div className="hero-desc flex flex-col gap-6 items-start will-change-transform">
            <p className="text-gray-400 text-sm font-medium leading-relaxed max-w-sm font-sans animate-fade-up opacity-0">
              Witness the scorching aftermath of the black drake's fury. A miniature diorama detailing the silent ruins, burning embers, and shattered history.
            </p>
            <div className="mt-2 animate-fade-up opacity-0">
               <button 
                onClick={() => setCurrentView(2)}
                className="border border-ember-orange text-ember-orange px-8 py-3.5 font-mono text-xs tracking-widest hover:bg-ember-orange hover:text-white transition duration-300 shadow-fire"
               >
                EXPLORE THE RUINS
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: CHRONICLES */}
      <section id="section-chronicles" className="h-screen w-full px-12 flex items-center justify-end pointer-events-auto">
        <div className="chronicles-card max-w-md bg-ash-gray/60 border border-white/5 p-8 backdrop-blur-lg rounded-xl shadow-2xl will-change-transform">
          <span className="font-mono text-xs text-ancient-gold uppercase tracking-widest">Historical Log</span>
          <h2 className="text-3xl font-serif font-bold text-white mt-2 mb-4">The Day of Fire</h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Within mere minutes, the fortress walls crumbled into charcoal. The extreme heat vitrified the stone foundations, leaving a permanent scar upon the valley.
          </p>
          <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 font-mono text-xs text-gray-500">
            <div><span className="block text-white font-bold text-base">2,400 °C</span>Peak Flame Temp</div>
            <div><span className="block text-white font-bold text-base">Zero</span>Survivors Located</div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SURVIVAL */}
      <section id="section-survival" className="h-[80vh] w-full flex flex-col items-center justify-center pointer-events-auto text-center px-6">
        <div className="survival-content max-w-xl bg-gradient-to-b from-transparent to-ash-dark/90 p-8 rounded-b-3xl will-change-transform">
          <h2 className="text-4xl font-serif font-black mb-4 text-white uppercase tracking-wider">Rebuild the Realm</h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto font-sans leading-relaxed mb-8">
            From the smoldering ash, a new dawn awaits. Documenting history to ensure the kingdom remembers the price of the dragon's wrath.
          </p>
          <button 
            onClick={() => setCurrentView(1)}
            className="bg-white text-ash-dark font-mono text-xs font-bold px-10 py-4 tracking-widest hover:bg-ember-orange hover:text-white transition-all duration-300 rounded-sm"
          >
            RETURN TO OVERVIEW
          </button>
        </div>
      </section>

    </div>
  )
}