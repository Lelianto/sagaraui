import Link from 'next/link';
import { Logo } from '../components/Logo';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-400 selection:bg-cyan-500/30 selection:text-cyan-200 font-sans">
      {/* Background grid */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Glow effect */}
      <div className="absolute top-0 z-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-30 pointer-events-none blur-[100px] bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full"></div>

      <nav className="relative z-10 flex items-center justify-between pt-6 pb-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9">
            <Logo className="w-full h-full" />
          </div>
          <span className="text-white font-bold text-xl tracking-tight">SagaraUI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#" className="hover:text-cyan-400 transition-colors">Docs</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Components</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Blog</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Showcase</a>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/demo" className="text-sm font-semibold text-slate-200 hover:text-cyan-400 transition-colors">Demo</Link>
          <div className="w-px h-5 bg-slate-700 hidden sm:block"></div>
          <a href="https://github.com" className="text-slate-400 hover:text-white transition-colors">
            <span className="sr-only">GitHub</span>
            <svg viewBox="0 0 16 16" className="w-5 h-5" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path></svg>
          </a>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-24 sm:pb-24 lg:pb-32">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-slate-100 font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight mb-8">
            Rapidly build modern websites without ever leaving your HTML.
          </h1>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            A utility-first CSS framework packed with classes like <code className="font-mono text-cyan-400 font-medium">flex</code>, <code className="font-mono text-cyan-400 font-medium">pt-4</code>, <code className="font-mono text-cyan-400 font-medium">text-center</code> and <code className="font-mono text-cyan-400 font-medium">rotate-90</code> that can be composed to build any design, directly in your markup.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/demo" className="bg-cyan-500 hover:bg-cyan-400 text-white font-semibold h-12 px-6 rounded-lg w-full sm:w-auto flex items-center justify-center transition-all shadow-lg shadow-cyan-500/25">
              Get started
            </Link>
            <div className="relative group w-full sm:w-auto">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg blur opacity-30 group-hover:opacity-60 transition duration-200"></div>
              <div className="relative flex items-center justify-between bg-slate-800/90 backdrop-blur-md text-slate-300 font-mono text-sm h-12 px-6 rounded-lg w-full ring-1 ring-white/10">
                <span className="text-slate-400">$ <span className="text-slate-200">npm install sagaraui</span></span>
                <svg className="w-5 h-5 ml-6 text-slate-500 cursor-pointer hover:text-cyan-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
              </div>
            </div>
          </div>
        </div>

        {/* Code Editor Graphic */}
        <div className="mt-16 sm:mt-24 max-w-5xl mx-auto">
          <div className="bg-[#1e293b] rounded-xl shadow-2xl ring-1 ring-white/10 overflow-hidden flex flex-col md:flex-row backdrop-blur-sm">
            {/* Editor Sidebar / Files */}
            <div className="w-full md:w-64 bg-[#0f172a]/50 p-4 border-b md:border-b-0 md:border-r border-white/5">
              <div className="flex gap-2 mb-6 px-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="space-y-2 text-sm font-medium">
                <div className="flex items-center text-slate-200 gap-2 px-2 py-1 bg-white/5 rounded-md">
                  <svg className="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"></path></svg>
                  <span>src</span>
                </div>
                <div className="pl-6 space-y-1">
                  <div className="flex items-center text-cyan-400 gap-2 px-2 py-1 bg-cyan-500/10 rounded-md cursor-pointer">
                    <svg className="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                    <span>App.tsx</span>
                  </div>
                  <div className="flex items-center text-slate-400 gap-2 px-2 py-1 hover:text-slate-200 transition-colors cursor-pointer">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                    <span>index.css</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Editor Content */}
            <div className="flex-1 p-4 md:p-8 bg-[#0f172a] font-mono text-[13px] leading-relaxed overflow-x-auto selection:bg-cyan-900 selection:text-cyan-100">
              <div className="text-slate-400">
                <span className="text-pink-400">export default</span> <span className="text-blue-400">function</span> <span className="text-yellow-200">RecipeCard</span>() {'{'}
                <br />
                &nbsp;&nbsp;<span className="text-pink-400">return</span> (
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-blue-300">div</span> <span className="text-cyan-300">className</span>=<span className="text-green-300">"bg-white dark:bg-slate-800 rounded-xl px-6 py-8 ring-1 ring-slate-900/5 shadow-xl"</span>&gt;
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-blue-300">div</span>&gt;
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-blue-300">span</span> <span className="text-cyan-300">className</span>=<span className="text-green-300">"inline-flex items-center justify-center p-2 bg-cyan-500 rounded-lg shadow-lg shadow-cyan-500/30"</span>&gt;
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-blue-300">svg</span> <span className="text-cyan-300">className</span>=<span className="text-green-300">"h-6 w-6 text-white"</span> <span className="text-cyan-300">fill</span>=<span className="text-green-300">"none"</span> <span className="text-cyan-300">viewBox</span>=<span className="text-green-300">"0 0 24 24"</span> <span className="text-cyan-300">stroke</span>=<span className="text-green-300">"currentColor"</span>&gt;
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-blue-300">path</span> <span className="text-cyan-300">strokeLinecap</span>=<span className="text-green-300">"round"</span> <span className="text-cyan-300">strokeLinejoin</span>=<span className="text-green-300">"round"</span> <span className="text-cyan-300">strokeWidth</span>=<span className="text-green-300">"2"</span> <span className="text-cyan-300">d</span>=<span className="text-green-300">"M13 10V3L4 14h7v7l9-11h-7z"</span> /&gt;
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="text-blue-300">svg</span>&gt;
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="text-blue-300">span</span>&gt;
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="text-blue-300">div</span>&gt;
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-blue-300">h3</span> <span className="text-cyan-300">className</span>=<span className="text-green-300">"text-slate-900 dark:text-white mt-5 text-base font-semibold tracking-tight"</span>&gt;Zero-Gravity Pen&lt;/<span className="text-blue-300">h3</span>&gt;
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-blue-300">p</span> <span className="text-cyan-300">className</span>=<span className="text-green-300">"text-slate-500 dark:text-slate-400 mt-2 text-sm leading-relaxed"</span>&gt;
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;The Zero Gravity Pen can be used to write in any orientation, including upside-down. It even works in outer space.
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="text-blue-300">p</span>&gt;
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="text-blue-300">div</span>&gt;
                <br />
                &nbsp;&nbsp;)
                <br />
                {'}'}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section className="py-24 border-t border-slate-800/60 bg-slate-900/40 relative z-10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            <div>
               <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl flex items-center justify-center mb-6 shadow-inner">
                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
               </div>
               <h3 className="text-slate-200 text-lg font-semibold mb-3">Build whatever you want, seriously.</h3>
               <p className="text-slate-400 text-sm leading-relaxed">Because SagaraUI is so low-level, it never encourages you to design the same site twice. Even with the same color palette and sizing scale, it's easy to build the same component with a completely different look in the next project.</p>
            </div>
            <div>
               <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center mb-6 shadow-inner">
                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path></svg>
               </div>
               <h3 className="text-slate-200 text-lg font-semibold mb-3">It's tiny in production.</h3>
               <p className="text-slate-400 text-sm leading-relaxed">SagaraUI automatically removes all unused CSS when building for production, which means your final CSS bundle is the smallest it could possibly be. In fact, most SagaraUI projects ship less than 10kB of CSS to the client.</p>
            </div>
            <div>
               <div className="w-12 h-12 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl flex items-center justify-center mb-6 shadow-inner">
                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
               </div>
               <h3 className="text-slate-200 text-lg font-semibold mb-3">Responsive to the core.</h3>
               <p className="text-slate-400 text-sm leading-relaxed">Every SagaraUI utility also comes with responsive variants, making it extremely easy to build responsive interfaces without resorting to custom CSS.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 relative z-10 text-sm text-slate-500 py-12 text-center bg-[#0f172a]">
        <p>Designed taking inspiration from Tailwind CSS.</p>
        <p className="mt-2">© 2026 SagaraUI Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}
