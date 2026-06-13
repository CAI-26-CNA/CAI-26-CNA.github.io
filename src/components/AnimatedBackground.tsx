export const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none">
      {/* Base Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050506] via-transparent to-[#050506]"></div>
      
      {/* Ambient Indigo Glows */}
      <div className="absolute top-1/4 -right-1/4 w-[100vw] h-[100vw] rounded-full bg-primary-container/10 blur-[120px] glow-pulse"></div>
      <div className="absolute bottom-1/4 -left-1/4 w-[100vw] h-[100vw] rounded-full bg-primary-container/10 blur-[120px] glow-pulse" style={{animationDelay: '-2s'}}></div>
    </div>
  )
}
