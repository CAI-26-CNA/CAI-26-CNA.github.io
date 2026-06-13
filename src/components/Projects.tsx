import { ArrowRight } from 'lucide-react'
// @ts-ignore
import Strands from './Strands'

const projectsData = [
  {
    id: 1,
    title: '神经合成器 (NeuralSynth)',
    description: '由自定义 Transformer 模型驱动的实时生成式音频合成。',
    tag: 'AI / ML',
    gradient: 'from-purple-500/20 to-blue-500/20',
    strandsColors: ['#9333ea', '#3b82f6', '#8b5cf6'],
    icon: (
      <svg className="w-24 h-24" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="30" r="8" fill="currentColor" opacity="0.3" />
        <circle cx="30" cy="60" r="8" fill="currentColor" opacity="0.3" />
        <circle cx="70" cy="60" r="8" fill="currentColor" opacity="0.3" />
        <circle cx="50" cy="75" r="8" fill="currentColor" opacity="0.3" />
        <path d="M50 38 L30 52 M50 38 L70 52 M30 68 L50 67 M70 68 L50 67" 
              stroke="currentColor" strokeWidth="2" opacity="0.5" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'OmniStack',
    description: '一个用于编排多云部署的统一开发者工作空间。',
    tag: '开发工具',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    strandsColors: ['#3b82f6', '#06b6d4', '#0ea5e9'],
    icon: (
      <svg className="w-24 h-24" viewBox="0 0 100 100" fill="none">
        <rect x="20" y="20" width="25" height="25" rx="4" fill="currentColor" opacity="0.3" />
        <rect x="55" y="20" width="25" height="25" rx="4" fill="currentColor" opacity="0.3" />
        <rect x="20" y="55" width="25" height="25" rx="4" fill="currentColor" opacity="0.3" />
        <rect x="55" y="55" width="25" height="25" rx="4" fill="currentColor" opacity="0.3" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Ethos Ledger',
    description: '具有硬件级安全集成的去中心化资产管理系统。',
    tag: 'WEB3',
    gradient: 'from-indigo-500/20 to-purple-500/20',
    strandsColors: ['#6366f1', '#8b5cf6', '#a855f7'],
    icon: (
      <svg className="w-24 h-24" viewBox="0 0 100 100" fill="none">
        <path d="M50 20 L70 35 L70 65 L50 80 L30 65 L30 35 Z" 
              stroke="currentColor" strokeWidth="2" fill="currentColor" opacity="0.2" />
        <circle cx="50" cy="50" r="15" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5" />
        <rect x="45" y="40" width="10" height="15" rx="2" fill="currentColor" opacity="0.6" />
      </svg>
    ),
  },
]

export const Projects = () => {
  return (
    <section className="py-space-xl overflow-hidden">
      <div className="px-margin-page mb-space-md flex justify-between items-end">
        <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
          精选作品
        </h2>
        <span className="font-label-md text-label-md text-primary">滑动查看 →</span>
      </div>
      
      <div className="flex overflow-x-auto gap-gutter px-margin-page no-scrollbar snap-x snap-mandatory">
        {projectsData.map((project, index) => (
          <div key={project.id} className="flex-none w-[85vw] snap-center glass rounded-xl overflow-hidden lift-effect">
            {/* Project Thumbnail with Strands Effect */}
            <div className="aspect-video bg-surface-container-highest relative overflow-hidden">
              {/* Strands Background */}
              <div className="absolute inset-0">
                <Strands
                  colors={project.strandsColors}
                  count={2}
                  speed={0.2}
                  amplitude={0.6}
                  waviness={0.8}
                  thickness={0.5}
                  glow={2.2}
                  taper={4}
                  spread={1.5}
                  intensity={0.4}
                  saturation={1.5}
                  opacity={0.3}
                  scale={2}
                  glass={false}
                  hueShift={index * 0.2}
                />
              </div>
              
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
              
              {/* Grid Pattern */}
              <div className="absolute inset-0" style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }} />
              
              {/* Icon */}
              <div className="absolute inset-0 flex items-center justify-center text-primary/40">
                {project.icon}
              </div>
              
              {/* Tag */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-primary/20 backdrop-blur-md px-2 py-1 rounded text-[10px] font-label-md text-primary border border-primary/30">
                  {project.tag}
                </span>
              </div>
            </div>
            
            {/* Project Info */}
            <div className="p-space-md">
              <h4 className="font-headline-md text-headline-md mb-2">{project.title}</h4>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm mb-4 line-clamp-2">
                {project.description}
              </p>
              <button className="flex items-center gap-2 text-primary font-label-md text-label-md hover:gap-3 transition-all">
                查看详情 <ArrowRight className="text-sm" size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
