'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Logo } from '../../components/Logo'

export default function DemoPage() {
  const [activeTab, setActiveTab] = useState('hero')
  const [activeCodeTab, setActiveCodeTab] = useState('sagara.config.ts')

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-400 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Background grid */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between pt-6 pb-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-slate-800/80 backdrop-blur-md bg-[#0f172a]/80 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9">
            <Logo className="w-full h-full" />
          </div>
          <span className="text-white font-bold text-xl tracking-tight hidden sm:block">SagaraUI Demo</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors">Back to Home</Link>
          <div className="w-px h-5 bg-slate-700 hidden sm:block"></div>
          <a href="https://github.com" className="text-slate-400 hover:text-white transition-colors">
            <span className="sr-only">GitHub</span>
            <svg viewBox="0 0 16 16" className="w-5 h-5" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path></svg>
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">Interactive Component Demo</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">Explore how SagaraUI components are built and look in a production environment with this live, interactive showcase.</p>
        </div>

        {/* Demo Tabs Navigation */}
        <div className="flex flex-wrap gap-2 mb-10 justify-center">
          {['hero', 'dashboard', 'pricing', 'components', 'responsive', 'css-viewer'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeTab === tab
                  ? 'bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                  : 'bg-slate-800/50 text-slate-400 hover:text-slate-200 hover:bg-slate-800 ring-1 ring-white/10'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1).replace('-', ' ')}
            </button>
          ))}
        </div>

        {/* Hero Demo */}
        {activeTab === 'hero' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-[#1e293b]/80 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
              <div className="p-4 border-b border-white/5 bg-[#0f172a]/50 flex items-center justify-between">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="text-xs font-mono text-slate-500">hero.tsx</div>
              </div>
              <div className="p-8 sm:p-12 md:p-16 relative overflow-hidden flex items-center justify-center bg-slate-900">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-purple-500/20 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 rounded-full bg-cyan-500/20 blur-3xl"></div>
                
                <div className="relative z-10 text-center max-w-3xl mx-auto">
                  <div className="inline-flex items-center px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-xs font-medium border border-cyan-500/20 mb-6">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 mr-2 animate-pulse"></span>
                    Version 1.0 is here
                  </div>
                  <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight">
                    Design better, <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">deliver faster</span>
                  </h2>
                  <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto">
                    A beautiful, functional hero section crafted with precision. Ready to capture attention and drive conversions.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="px-6 py-3 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-colors">Get started</button>
                    <button className="px-6 py-3 bg-slate-800 text-white rounded-lg font-semibold hover:bg-slate-700 ring-1 ring-white/10 transition-colors">Documentation</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dashboard Demo */}
        {activeTab === 'dashboard' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-[#1e293b]/80 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
              <div className="p-4 border-b border-white/5 bg-[#0f172a]/50 flex items-center justify-between">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="text-xs font-mono text-slate-500">dashboard.tsx</div>
              </div>
              <div className="p-6 bg-slate-900 grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1 bg-[#1e293b] rounded-xl p-4 border border-white/5">
                  <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3 px-2">Menu</div>
                  <nav className="space-y-1">
                    <a href="#" className="flex items-center gap-3 px-3 py-2 bg-cyan-500/10 text-cyan-400 rounded-lg font-medium">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                      Overview
                    </a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-slate-200 hover:bg-white/5 rounded-lg font-medium transition-colors">
                      <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                      Analytics
                    </a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-slate-200 hover:bg-white/5 rounded-lg font-medium transition-colors">
                      <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                      Customers
                    </a>
                  </nav>
                </div>
                <div className="lg:col-span-3 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="bg-[#1e293b] rounded-xl p-5 border border-white/5">
                      <div className="text-slate-400 text-sm font-medium mb-1">Total Revenue</div>
                      <div className="text-2xl font-bold text-white">$45,231.89</div>
                      <div className="mt-2 text-xs font-medium text-emerald-400 flex items-center">
                        <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
                        +20.1% from last month
                      </div>
                    </div>
                    <div className="bg-[#1e293b] rounded-xl p-5 border border-white/5">
                      <div className="text-slate-400 text-sm font-medium mb-1">Subscriptions</div>
                      <div className="text-2xl font-bold text-white">+2,350</div>
                      <div className="mt-2 text-xs font-medium text-emerald-400 flex items-center">
                        <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
                        +180.1% from last month
                      </div>
                    </div>
                    <div className="bg-[#1e293b] rounded-xl p-5 border border-white/5 hidden lg:block">
                      <div className="text-slate-400 text-sm font-medium mb-1">Active Now</div>
                      <div className="text-2xl font-bold text-white">+573</div>
                      <div className="mt-2 text-xs font-medium text-slate-500">
                        +201 since last hour
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#1e293b] rounded-xl p-5 border border-white/5 h-64 flex flex-col">
                    <div className="text-white font-semibold mb-4">Overview</div>
                    <div className="flex-1 border-t border-slate-700/50 mt-2 flex items-end justify-between pt-6 px-2">
                       <div className="w-8 bg-cyan-500/40 rounded-t-sm h-[40%] hover:bg-cyan-500 transition-colors"></div>
                       <div className="w-8 bg-cyan-500/40 rounded-t-sm h-[60%] hover:bg-cyan-500 transition-colors"></div>
                       <div className="w-8 bg-cyan-500/40 rounded-t-sm h-[30%] hover:bg-cyan-500 transition-colors"></div>
                       <div className="w-8 bg-cyan-500/40 rounded-t-sm h-[80%] hover:bg-cyan-500 transition-colors"></div>
                       <div className="w-8 bg-cyan-500/40 rounded-t-sm h-[50%] hover:bg-cyan-500 transition-colors"></div>
                       <div className="w-8 bg-cyan-500/40 rounded-t-sm h-[90%] hover:bg-cyan-500 transition-colors"></div>
                       <div className="w-8 bg-cyan-500/40 rounded-t-sm h-[70%] hover:bg-cyan-500 transition-colors"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Pricing Demo */}
        {activeTab === 'pricing' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <div className="bg-[#1e293b]/50 backdrop-blur-md rounded-2xl p-8 border border-white/5 hover:border-cyan-500/30 transition-colors relative flex flex-col">
                   <h3 className="text-slate-300 font-semibold text-lg mb-2">Hobby</h3>
                   <div className="text-3xl font-bold text-white mb-6">$15 <span className="text-sm font-normal text-slate-500">/mo</span></div>
                   <ul className="space-y-4 mb-8 flex-1">
                      <li className="flex items-center text-sm text-slate-400">
                         <svg className="w-4 h-4 text-cyan-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                         5 Products
                      </li>
                      <li className="flex items-center text-sm text-slate-400">
                         <svg className="w-4 h-4 text-cyan-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                         Up to 1,000 subscribers
                      </li>
                   </ul>
                   <button className="w-full py-2.5 rounded-lg bg-white/5 text-white font-medium hover:bg-white/10 transition-colors border border-white/10">Subscribe</button>
                </div>

                <div className="bg-[#1e293b]/90 backdrop-blur-md rounded-2xl p-8 border border-cyan-500/50 relative flex flex-col shadow-[0_0_30px_rgba(6,182,212,0.15)] md:-mt-4 md:mb-4">
                   <div className="absolute top-0 right-0 -mt-3 mr-4 px-3 py-1 bg-gradient-to-r from-cyan-400 to-blue-500 text-white text-xs font-bold rounded-full shadow-lg">Most Popular</div>
                   <h3 className="text-cyan-400 font-semibold text-lg mb-2">Pro</h3>
                   <div className="text-4xl font-bold text-white mb-6">$49 <span className="text-sm font-normal text-slate-500">/mo</span></div>
                   <ul className="space-y-4 mb-8 flex-1">
                      <li className="flex items-center text-sm text-slate-300">
                         <svg className="w-4 h-4 text-cyan-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                         Unlimited Products
                      </li>
                      <li className="flex items-center text-sm text-slate-300">
                         <svg className="w-4 h-4 text-cyan-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                         Up to 10,000 subscribers
                      </li>
                      <li className="flex items-center text-sm text-slate-300">
                         <svg className="w-4 h-4 text-cyan-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                         Advanced Analytics
                      </li>
                   </ul>
                   <button className="w-full py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium hover:from-cyan-400 hover:to-blue-400 transition-all shadow-lg shadow-cyan-500/25">Subscribe</button>
                </div>

                <div className="bg-[#1e293b]/50 backdrop-blur-md rounded-2xl p-8 border border-white/5 hover:border-cyan-500/30 transition-colors relative flex flex-col">
                   <h3 className="text-slate-300 font-semibold text-lg mb-2">Enterprise</h3>
                   <div className="text-3xl font-bold text-white mb-6">$99 <span className="text-sm font-normal text-slate-500">/mo</span></div>
                   <ul className="space-y-4 mb-8 flex-1">
                      <li className="flex items-center text-sm text-slate-400">
                         <svg className="w-4 h-4 text-cyan-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                         Everything in Pro
                      </li>
                      <li className="flex items-center text-sm text-slate-400">
                         <svg className="w-4 h-4 text-cyan-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                         Unlimited subscribers
                      </li>
                      <li className="flex items-center text-sm text-slate-400">
                         <svg className="w-4 h-4 text-cyan-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                         Dedicated Support
                      </li>
                   </ul>
                   <button className="w-full py-2.5 rounded-lg bg-white/5 text-white font-medium hover:bg-white/10 transition-colors border border-white/10">Contact Sales</button>
                </div>
             </div>
          </div>
        )}

        {/* Components Demo */}
        {activeTab === 'components' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="bg-[#1e293b]/80 backdrop-blur-md rounded-2xl p-8 border border-white/5 shadow-xl">
                <h3 className="text-white font-semibold mb-6">Buttons</h3>
                <div className="flex flex-wrap gap-4">
                   <button className="px-4 py-2 bg-white text-slate-900 rounded-md font-medium hover:bg-slate-100 transition-colors text-sm">Primary</button>
                   <button className="px-4 py-2 bg-slate-800 text-white rounded-md font-medium hover:bg-slate-700 border border-slate-700 transition-colors text-sm">Secondary</button>
                   <button className="px-4 py-2 bg-cyan-500/10 text-cyan-400 rounded-md font-medium hover:bg-cyan-500/20 border border-cyan-500/20 transition-colors text-sm">Outline</button>
                   <button className="px-4 py-2 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-md font-medium hover:from-red-400 hover:to-rose-500 shadow-lg shadow-red-500/20 transition-colors text-sm">Danger</button>
                </div>
             </div>

             <div className="bg-[#1e293b]/80 backdrop-blur-md rounded-2xl p-8 border border-white/5 shadow-xl">
                <h3 className="text-white font-semibold mb-6">Badges</h3>
                <div className="flex flex-wrap gap-3">
                   <span className="px-2.5 py-0.5 bg-slate-800 text-slate-300 border border-slate-700 rounded-full text-xs font-medium">Default</span>
                   <span className="px-2.5 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full text-xs font-medium">New Feature</span>
                   <span className="px-2.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-medium">Success</span>
                   <span className="px-2.5 py-0.5 bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 rounded-full text-xs font-medium">Warning</span>
                   <span className="px-2.5 py-0.5 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-full text-xs font-medium">Failed</span>
                </div>
             </div>

             <div className="bg-[#1e293b]/80 backdrop-blur-md rounded-2xl p-8 border border-white/5 shadow-xl md:col-span-2">
                <h3 className="text-white font-semibold mb-6">Form Elements</h3>
                <div className="max-w-md space-y-4">
                   <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Email Address</label>
                      <input type="email" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-shadow" placeholder="you@example.com" />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Project Status</label>
                      <select className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-shadow appearance-none">
                         <option>In Progress</option>
                         <option>Completed</option>
                         <option>On Hold</option>
                      </select>
                   </div>
                   <div className="flex items-center pt-2">
                      <input type="checkbox" className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500 focus:ring-offset-slate-900" />
                      <label className="ml-2 text-sm text-slate-400">Remember me on this device</label>
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* Responsive Demo */}
        {activeTab === 'responsive' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="bg-[#1e293b]/80 backdrop-blur-md rounded-2xl p-6 md:p-12 border border-white/5 shadow-xl">
               <h3 className="text-white font-semibold text-xl mb-8 text-center">Resize your browser to see the magic</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-300">
                  {[1, 2, 3, 4].map((i) => (
                     <div key={i} className="bg-slate-800 rounded-xl p-4 border border-slate-700 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center shrink-0">
                           <span className="text-cyan-400 font-bold">{i}</span>
                        </div>
                        <div>
                           <div className="h-4 w-24 bg-slate-700 rounded mb-2"></div>
                           <div className="h-3 w-16 bg-slate-700/50 rounded"></div>
                        </div>
                     </div>
                  ))}
               </div>
               <div className="mt-8 text-center text-slate-500 text-sm font-mono bg-slate-900 py-3 rounded-lg border border-slate-800">
                  grid-cols-1 md:grid-cols-2 lg:grid-cols-4
               </div>
             </div>
          </div>
        )}

        {/* CSS Viewer */}
        {activeTab === 'css-viewer' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-[#1e293b]/80 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden shadow-2xl max-w-4xl mx-auto">
              <div className="flex border-b border-white/5 bg-[#0f172a]/80">
                {['html', 'css', 'sagara.config.ts'].map((tab) => (
                   <button 
                     key={tab} 
                     onClick={() => setActiveCodeTab(tab)}
                     className={`px-6 py-3 text-sm font-mono transition-colors ${
                        activeCodeTab === tab 
                        ? 'text-cyan-400 border-b-2 border-cyan-400 bg-white/5' 
                        : 'text-slate-500 hover:text-slate-300 hover:bg-white/5 border-b-2 border-transparent'
                     }`}
                   >
                     {tab}
                   </button>
                ))}
              </div>
              <div className="p-6 overflow-x-auto bg-[#0f172a] text-sm font-mono leading-relaxed max-h-[500px] selection:bg-cyan-900 selection:text-cyan-100">
                 {activeCodeTab === 'html' && (
                    <div className="text-slate-400">
                      <span className="text-slate-500">&lt;!-- Example of SagaraUI utility-first HTML --&gt;</span>
                      <br/>
                      &lt;<span className="text-pink-400">div</span> <span className="text-cyan-300">className</span>=<span className="text-green-300">"sg-p-6 sg-max-w-sm sg-mx-auto sg-bg-white sg-rounded-xl sg-shadow-lg sg-flex sg-items-center sg-gap-4"</span>&gt;
                      <br/>
                      &nbsp;&nbsp;&lt;<span className="text-pink-400">div</span> <span className="text-cyan-300">className</span>=<span className="text-green-300">"sg-shrink-0"</span>&gt;
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-pink-400">img</span> <span className="text-cyan-300">className</span>=<span className="text-green-300">"sg-h-12 sg-w-12"</span> <span className="text-cyan-300">src</span>=<span className="text-green-300">"/img/logo.svg"</span> <span className="text-cyan-300">alt</span>=<span className="text-green-300">"SagaraUI Logo"</span>&gt;
                      <br/>
                      &nbsp;&nbsp;&lt;/<span className="text-pink-400">div</span>&gt;
                      <br/>
                      &nbsp;&nbsp;&lt;<span className="text-pink-400">div</span>&gt;
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-pink-400">div</span> <span className="text-cyan-300">className</span>=<span className="text-green-300">"sg-text-xl sg-font-medium sg-text-slate-900"</span>&gt;SagaraUI&lt;/<span className="text-pink-400">div</span>&gt;
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-pink-400">p</span> <span className="text-cyan-300">className</span>=<span className="text-green-300">"sg-text-slate-500"</span>&gt;AI-ready styling framework&lt;/<span className="text-pink-400">p</span>&gt;
                      <br/>
                      &nbsp;&nbsp;&lt;/<span className="text-pink-400">div</span>&gt;
                      <br/>
                      &lt;/<span className="text-pink-400">div</span>&gt;
                    </div>
                 )}
                 {activeCodeTab === 'css' && (
                    <div className="text-slate-400">
                      <span className="text-slate-500">/* Generated by SagaraUI */</span>
                      <br/>
                      <span className="text-pink-400">.sg-p-6</span> {'{'} <span className="text-cyan-300">padding</span>: <span className="text-purple-300">1.5rem</span>; {'}'}
                      <br/>
                      <span className="text-pink-400">.sg-max-w-sm</span> {'{'} <span className="text-cyan-300">max-width</span>: <span className="text-purple-300">24rem</span>; {'}'}
                      <br/>
                      <span className="text-pink-400">.sg-mx-auto</span> {'{'} <span className="text-cyan-300">margin-left</span>: <span className="text-purple-300">auto</span>; <span className="text-cyan-300">margin-right</span>: <span className="text-purple-300">auto</span>; {'}'}
                      <br/>
                      <span className="text-pink-400">.sg-bg-white</span> {'{'} <span className="text-cyan-300">background-color</span>: <span className="text-purple-300">#fff</span>; {'}'}
                      <br/>
                      <span className="text-pink-400">.sg-rounded-xl</span> {'{'} <span className="text-cyan-300">border-radius</span>: <span className="text-purple-300">0.75rem</span>; {'}'}
                      <br/>
                      <span className="text-pink-400">.sg-shadow-lg</span> {'{'} <span className="text-cyan-300">box-shadow</span>: <span className="text-purple-300">0 10px 15px -3px rgba(0, 0, 0, 0.1)</span>; {'}'}
                      <br/>
                      <span className="text-pink-400">.sg-flex</span> {'{'} <span className="text-cyan-300">display</span>: <span className="text-purple-300">flex</span>; {'}'}
                      <br/>
                      <span className="text-pink-400">.sg-items-center</span> {'{'} <span className="text-cyan-300">align-items</span>: <span className="text-purple-300">center</span>; {'}'}
                      <br/>
                      <span className="text-pink-400">.sg-gap-4</span> {'{'} <span className="text-cyan-300">gap</span>: <span className="text-purple-300">1rem</span>; {'}'}
                    </div>
                 )}
                 {activeCodeTab === 'tailwind.config.js' && (
                    <div className="text-slate-400">
                      <span className="text-slate-500">// sagara.config.ts</span>
                      <br/>
                      <span className="text-pink-400">export default</span> {'{'}
                      <br/>
                      &nbsp;&nbsp;<span className="text-cyan-300">theme</span>: {'{'}
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-cyan-300">colors</span>: {'{'}
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-cyan-300">cyan</span>: {'{'} <span className="text-green-300">400</span>: <span className="text-green-300">'#22d3ee'</span>, <span className="text-green-300">500</span>: <span className="text-green-300">'#06b6d4'</span> {'}'},
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-cyan-300">blue</span>: {'{'} <span className="text-green-300">500</span>: <span className="text-green-300">'#3b82f6'</span> {'}'},
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-cyan-300">slate</span>: {'{'} <span className="text-green-300">900</span>: <span className="text-green-300">'#0f172a'</span>, <span className="text-green-300">500</span>: <span className="text-green-300">'#64748b'</span> {'}'},
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;{'}'},
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-cyan-300">spacing</span>: {'{'}
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-green-300">4</span>: <span className="text-green-300">'1rem'</span>,
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-green-300">6</span>: <span className="text-green-300">'1.5rem'</span>,
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;{'}'},
                      <br/>
                      &nbsp;&nbsp;{'}'},
                      <br/>
                      &nbsp;&nbsp;<span className="text-cyan-300">variants</span>: {'{'}
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-cyan-300">responsive</span>: [<span className="text-green-300">'sm'</span>, <span className="text-green-300">'md'</span>, <span className="text-green-300">'lg'</span>],
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-cyan-300">interactive</span>: [<span className="text-green-300">'hover'</span>],
                      <br/>
                      &nbsp;&nbsp;{'}'},
                      <br/>
                      {'}'}
                    </div>
                 )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
