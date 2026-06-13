// @ts-ignore
import Strands from './Strands'

export const Hero = () => {
  return (
    <section className="relative min-h-[707px] flex flex-col justify-center items-center text-center px-margin-page py-space-xl overflow-hidden">
      {/* Strands Background Animation */}
      <div className="absolute inset-0 z-0" style={{ width: '100%', height: '100%' }}>
        <Strands
          colors={["#5E6AD2", "#bdc2ff", "#7C3AED"]}
          count={3}
          speed={0.3}
          amplitude={0.8}
          waviness={1.2}
          thickness={0.6}
          glow={2.8}
          taper={3.5}
          spread={1.2}
          intensity={0.5}
          saturation={1.8}
          opacity={0.4}
          scale={1.8}
          glass={false}
          refraction={1}
          dispersion={1}
          glassSize={1}
          hueShift={0}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="inline-block px-3 py-1 mb-6 rounded-full glass border-primary/20 text-primary font-label-md text-label-md">
          欢迎新项目合作
        </div>
        
        <h1 className="font-display text-display text-gradient mb-4 max-w-4xl">
          全栈开发工程师 & 机器学习专家
        </h1>
        
        <p className="font-body-md text-body-md text-on-surface-variant max-w-md mb-8">
          致力于打造技术卓越与精致设计并存的高精度数字化体验。
        </p>
        
        <div className="flex gap-4">
          <button className="bg-primary-container text-on-primary-container px-8 py-4 rounded-xl font-label-md text-label-md shadow-[0_0_20px_rgba(94,106,210,0.3)] lift-effect">
            查看作品
          </button>
        </div>
      </div>
    </section>
  )
}
