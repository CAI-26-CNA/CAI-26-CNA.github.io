export const Footer = () => {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/10 w-full py-space-xl px-margin-page">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter max-w-container-max mx-auto">
        {/* Brand */}
        <div className="mb-gutter md:mb-0">
          <span className="font-display text-headline-md text-on-surface font-bold tracking-tighter">
            STYX_DEV
          </span>
          <p className="font-body-md text-body-md text-on-surface-variant mt-2 opacity-60">
            © 2024 Styx Dev. 精工细作。
          </p>
        </div>
        
        {/* Navigation & Social */}
        <div className="grid grid-cols-2 gap-4 col-span-2">
          {/* Navigation Links */}
          <div>
            <h5 className="font-label-md text-label-md text-on-surface mb-4 uppercase tracking-widest opacity-40">
              导航
            </h5>
            <ul className="flex flex-col gap-2">
              <li>
                <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
                  项目案例
                </a>
              </li>
              <li>
                <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
                  长期规划
                </a>
              </li>
              <li>
                <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
                  关于我
                </a>
              </li>
            </ul>
          </div>
          
          {/* Social Links */}
          <div>
            <h5 className="font-label-md text-label-md text-on-surface mb-4 uppercase tracking-widest opacity-40">
              社交媒体
            </h5>
            <ul className="flex flex-col gap-2">
              <li>
                <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
                  博客文章
                </a>
              </li>
              <li>
                <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
                  隐私政策
                </a>
              </li>
              <li>
                <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
                  源码
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
