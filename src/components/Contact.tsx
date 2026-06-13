import { Mail, Code, Share2 } from 'lucide-react'

export const Contact = () => {
  return (
    <section className="px-margin-page py-space-xl text-center">
      <h2 className="font-display text-headline-lg-mobile mb-6">
        让我们共同开启新项目
      </h2>
      <p className="font-body-md text-body-md text-on-surface-variant mb-10">
        可承接合同制项目及技术协作开发。
      </p>
      
      {/* Social Icons */}
      <div className="flex justify-center gap-6 mb-12">
        <a href="#" className="w-14 h-14 rounded-full glass flex items-center justify-center lift-effect">
          <Mail className="text-primary" />
        </a>
        <a href="#" className="w-14 h-14 rounded-full glass flex items-center justify-center lift-effect">
          <Code className="text-primary" />
        </a>
        <a href="#" className="w-14 h-14 rounded-full glass flex items-center justify-center lift-effect">
          <Share2 className="text-primary" />
        </a>
      </div>
      
      {/* CTA Button */}
      <button className="w-full glass-bright py-6 rounded-2xl font-headline-md text-headline-md text-primary lift-effect border-primary/20">
        发起对话
      </button>
    </section>
  )
}
