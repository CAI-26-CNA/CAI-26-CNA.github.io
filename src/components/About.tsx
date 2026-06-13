export const About = () => {
  return (
    <section className="px-margin-page py-space-xl bg-surface-container-low/30 relative">
      <div className="flex flex-col gap-gutter">
        {/* Geometric Abstract Visualization */}
        <div className="relative h-48 w-full glass rounded-xl overflow-hidden mb-gutter">
          <div className="absolute inset-0 flex items-center justify-center opacity-40">
            <div className="w-32 h-32 border-2 border-primary/40 rotate-45 animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute w-40 h-40 border border-primary-container/20 rounded-full animate-pulse"></div>
            <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
          </div>
        </div>
        
        {/* About Content */}
        <div>
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile mb-4 text-on-surface">
            现代工匠精神
          </h2>
          <p className="font-body-md text-body-lg text-on-surface-variant mb-6">
            我专注于在复杂算法逻辑与优雅用户界面之间搭建桥梁。每一行代码都以可扩展性和高性能为核心。
          </p>
          
          {/* Tech Tags */}
          <div className="flex flex-wrap gap-2">
            {['Typescript', 'PyTorch', 'Rust', 'Kubernetes'].map((tech) => (
              <span key={tech} className="px-3 py-1 bg-surface-container-highest rounded-full font-label-md text-label-md border border-outline-variant/30 text-secondary">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
