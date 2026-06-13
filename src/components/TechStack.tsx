import { Brain, Layers, Database, Terminal } from 'lucide-react'

export const TechStack = () => {
  return (
    <section className="px-margin-page py-space-xl">
      <h2 className="font-headline-lg-mobile text-headline-lg-mobile mb-gutter text-on-surface">
        技术架构
      </h2>
      
      <div className="flex flex-col gap-bento-gap">
        {/* Large ML Card */}
        <div className="glass p-space-lg rounded-xl lift-effect">
          <div className="w-12 h-12 rounded-lg bg-primary-container/20 flex items-center justify-center mb-4 border border-primary-container/30">
            <Brain className="text-primary text-3xl" />
          </div>
          <h3 className="font-headline-md text-headline-md mb-2">机器学习</h3>
          <p className="font-body-md text-body-md text-on-surface-variant">
            基于 Python 和 PyTorch 的高级神经架构、LLM 微调及预测建模。
          </p>
        </div>
        
        {/* Other Cards Grid */}
        <div className="grid grid-cols-1 gap-bento-gap">
          <div className="glass p-space-lg rounded-xl lift-effect">
            <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center mb-4">
              <Layers className="text-on-surface-variant" />
            </div>
            <h3 className="font-headline-md text-headline-md mb-1">前端开发</h3>
            <p className="font-body-md text-body-md text-on-surface-variant text-sm">
              React、Next.js 以及复杂的 UI 设计系统。
            </p>
          </div>
          
          <div className="glass p-space-lg rounded-xl lift-effect">
            <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center mb-4">
              <Database className="text-on-surface-variant" />
            </div>
            <h3 className="font-headline-md text-headline-md mb-1">后端开发</h3>
            <p className="font-body-md text-body-md text-on-surface-variant text-sm">
              可扩展的微服务、Node.js 以及高性能 API。
            </p>
          </div>
          
          <div className="glass p-space-lg rounded-xl lift-effect">
            <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center mb-4">
              <Terminal className="text-on-surface-variant" />
            </div>
            <h3 className="font-headline-md text-headline-md mb-1">运维开发</h3>
            <p className="font-body-md text-body-md text-on-surface-variant text-sm">
              CI/CD 流水线、Docker 以及 AWS 云端编排。
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
