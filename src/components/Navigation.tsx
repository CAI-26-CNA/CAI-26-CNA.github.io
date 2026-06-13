import { Terminal } from 'lucide-react'

export const Navigation = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/10 shadow-[0_0_30px_rgba(94,106,210,0.05)]">
      <div className="flex justify-between items-center h-20 px-margin-page max-w-container-max mx-auto">
        <div className="flex items-center gap-2">
          <Terminal className="text-primary" size={24} />
          <span className="font-display text-headline-md font-bold tracking-tighter text-on-surface">
            STYX_DEV
          </span>
        </div>
        <button className="bg-primary-container text-on-primary-container px-4 py-2 rounded-full font-label-md text-label-md hover:backdrop-blur-2xl transition-all duration-300 active:scale-95">
          联系我
        </button>
      </div>
    </header>
  )
}
