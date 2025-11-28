import React, { useState } from 'react';
import { Radar, ShieldCheck, TrendingUp, Cpu, FileText, Menu, X, ChevronRight, Github, Twitter, Linkedin, Database } from 'lucide-react';
import Roadmap from './components/Roadmap';
import FinancialChart from './components/FinancialChart';
import LiveDemo from './components/LiveDemo';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Mission' },
    { id: 'framework', label: 'Framework' },
    { id: 'engine', label: 'Live Engine' },
    { id: 'commercialization', label: 'Commercialization' },
  ];

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('home')}>
              <Radar className="text-blue-500" size={28} />
              <span className="font-bold text-xl tracking-tight text-white">R.A.D.A.R.<span className="text-blue-500">.</span> Nexus</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-colors hover:text-blue-400 ${
                    activeSection === item.id ? 'text-blue-500' : 'text-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <Github size={20} />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-300">
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-800 border-b border-slate-700">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-700"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main className="pt-16">
        
        {/* Hero Section */}
        <section id="home" className="relative py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/0 via-slate-900/80 to-slate-900"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/30 border border-blue-800 text-blue-400 text-xs font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              System Online: v1.0.4
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
              Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Intelligence</span>
            </h1>
            <p className="mt-4 text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              The R.A.D.A.R. Framework provides a unified, scientifically rigorous methodology for structured intelligence engineering across compliance, cybersecurity, and federal systems.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => scrollToSection('engine')} className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold shadow-lg shadow-blue-900/40 transition-all flex items-center justify-center gap-2">
                Launch Live Engine <ChevronRight size={20} />
              </button>
              <button onClick={() => scrollToSection('commercialization')} className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg font-semibold transition-all">
                View Business Plan
              </button>
            </div>

            {/* Metrics Ticker */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-800 pt-8 max-w-4xl mx-auto">
              <div>
                <div className="text-3xl font-bold text-white">99.9%</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">Audit Readiness</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">&lt;20ms</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">Analysis Latency</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">ISO</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">27001 Aligned</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">NIST</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">RMF Compliant</div>
              </div>
            </div>
          </div>
        </section>

        {/* Framework Section */}
        <section id="framework" className="py-20 bg-slate-900 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-white mb-4">The Metamethodology</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                A closed-loop system designed for adaptability and rigor. R.A.D.A.R. transforms raw data into actionable, compliant intelligence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {[
                { l: 'R', t: 'Retrieve', d: 'Systematic acquisition of relevant data from trusted sources.', i: <Database /> },
                { l: 'A', t: 'Analyze', d: 'Application of analytical models to extract patterns and insights.', i: <TrendingUp /> },
                { l: 'D', t: 'Document', d: 'Standardized recording of findings for transparency and auditability.', i: <FileText /> },
                { l: 'A', t: 'Advise', d: 'Generation of actionable recommendations based on documented analysis.', i: <ShieldCheck /> },
                { l: 'R', t: 'Report', d: 'Delivery of structured outputs for stakeholders and decision-makers.', i: <Cpu /> },
              ].map((item, idx) => (
                <div key={idx} className="relative group p-6 bg-slate-800 rounded-xl border border-slate-700 hover:bg-slate-750 transition-all hover:-translate-y-1">
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-slate-900 rounded-full border border-slate-700 flex items-center justify-center text-blue-500 font-bold text-xl shadow-xl z-10">
                    {item.l}
                  </div>
                  <div className="mt-4 mb-4 text-blue-400">
                    {item.i}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.t}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live Engine Section */}
        <section id="engine" className="py-20 bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Interactive Engine</h2>
              <p className="text-slate-400">
                Test the framework against real-world scenarios powered by the Gemini 2.5 Flash model.
              </p>
            </div>
            <LiveDemo />
          </div>
        </section>

        {/* Commercialization Section */}
        <section id="commercialization" className="py-20 bg-slate-900 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              
              {/* Roadmap Column */}
              <div>
                <h2 className="text-3xl font-bold text-white mb-8">Execution Roadmap</h2>
                <p className="text-slate-400 mb-8">
                  A structured 12-month plan to transform R.A.D.A.R. from methodology to a market-leading SaaS and certification ecosystem.
                </p>
                <Roadmap />
              </div>

              {/* Financials Column */}
              <div>
                <h2 className="text-3xl font-bold text-white mb-8">Financial Projections</h2>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <div className="text-slate-400 text-sm">Year 1 Revenue</div>
                    <div className="text-2xl font-bold text-green-400">$727,000</div>
                  </div>
                  <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <div className="text-slate-400 text-sm">Year 1 Net Profit</div>
                    <div className="text-2xl font-bold text-blue-400">$437,000</div>
                  </div>
                </div>
                <FinancialChart />
                
                <div className="mt-8 bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                   <h3 className="text-lg font-bold text-white mb-4">Investment Opportunity</h3>
                   <p className="text-slate-400 text-sm mb-4">
                     We are seeking strategic partners to accelerate Phase 3 (Validation) and Phase 4 (Market Entry). Capital allocation will focus on:
                   </p>
                   <ul className="list-disc list-inside text-slate-300 text-sm space-y-2">
                     <li>Technical Infrastructure (AWS/Azure Scaling)</li>
                     <li>NIST/ISO Standardization Legal Fees</li>
                     <li>Sales & Marketing for Federal Contracts</li>
                   </ul>
                   <button className="mt-6 w-full py-3 bg-white text-slate-900 font-bold rounded hover:bg-slate-200 transition-colors">
                     Request Pitch Deck
                   </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-950 border-t border-slate-800 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Radar className="text-blue-600" size={24} />
              <span className="font-bold text-lg text-slate-300">R.A.D.A.R. Nexus</span>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Github size={20} /></a>
            </div>
            <div className="mt-4 md:mt-0 text-slate-600 text-sm">
              &copy; 2024 Ole Brook Web Services. All rights reserved.
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
};

export default App;