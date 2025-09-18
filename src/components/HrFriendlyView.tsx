'use client';

import { useState } from 'react';
import ProjectModal from './ProjectModal';
import { useResume } from '@/hooks/useResume';

interface HrFriendlyViewProps {
  onSwitchToTech: () => void;
}

export default function HrFriendlyView({ onSwitchToTech }: HrFriendlyViewProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [modal, setModal] = useState<null | 'research' | 'loan' | 'nucleolink'>(null);
  const resume = useResume();
  // Parsed resume data (from public/resume.md loaded at build-time is not feasible here);
  // We'll inline minimal mapping: use the markdown link from /public.
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Formspree endpoint
      const response = await fetch('https://formspree.io/f/xdklrrpw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gradient-to-b from-black to-[#0b0f14]">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="flex justify-between items-center">
            <div>
              <div className="text-sm text-gray-400 mb-2 tracking-wider">SOFTWARE DEVELOPER</div>
              <h1 className="text-6xl font-light text-white mb-3">Augnik Banerjee</h1>
              <div className="text-sm text-gray-400 tracking-wider">SINCE 2022</div>
            </div>
            <button
              onClick={onSwitchToTech}
              className="text-sm text-gray-900 bg-white hover:bg-gray-200 font-medium transition-colors border border-white/20 px-4 py-2 rounded"
            >
              Terminal View →
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <section className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-white mb-6">
            Solving problems with code and design for over 3 years.
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Developing user-centric interfaces that captivate and engage audiences and make a real impact.
            </p>
            <div className="mt-8">
              <a href="#contact" className="inline-block bg-white text-black px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">Work with me</a>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-sm text-gray-400 mb-4 tracking-wider">ABOUT ME</div>
              <h3 className="text-2xl font-light text-white mb-2">Who am I?</h3>
              <p className="text-gray-300 mb-6">A versatile and detail‑oriented Full‑Stack Developer and Machine Learning Engineer, passionate about building intelligent, performant and user‑friendly web applications.</p>
              <div className="text-gray-300 space-y-4 leading-relaxed">
                <p>
                Developer with over three years of project-based experience in Full-Stack and Machine Learning. I began tinkering with web development when I started my computer science degree in 2022. Some time later, I decided to pivot my focus to not just modern frameworks and UI/UX, but also to the power of Machine Learning and the Cloud.
                </p>
                <p>
                  Passionate about creating elegant solutions and naturally curious. Currently, 
                  I am focused on becoming a great leader and continuing to share knowledge.
                </p>
              </div>
            </div>
            <div className="bg-gray-900 p-8 rounded-lg card">
              <div className="text-sm text-gray-400 mb-4">AVAILABLE</div>
              <div className="text-white font-bold text-2xl my-2">Augnik Banerjee</div>
              <div className="text-gray-400 text-sm mb-6">Software Engineer • Everywhere</div>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                  <span className="text-xs">🇮🇳</span>
                </div>
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <span className="text-xs">🌍</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="mb-20">
          <div className="text-sm text-gray-400 mb-4 tracking-wider">PROJECTS AND PRODUCTS</div>
          <h2 className="text-2xl font-light text-white mb-8">List of some of the projects I have worked on :)</h2>
          
          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            {/* Resume Card */}
            <div className="relative glass p-0 rounded-2xl overflow-hidden card cursor-pointer" onClick={() => window.open('/Resume.pdf','_blank')}>
              <div className="absolute left-4 top-4 text-xs font-semibold text-white/90 bg-red-500/80 px-3 py-1 rounded-full">NOW AVAILABLE</div>
              <img src="/img.jpg" alt="Augnik" className="w-full h-56 object-cover" />
              <div className="p-6">
                <div className="text-xs text-white/70 tracking-wider mb-2">RESUME</div>
                <h3 className="text-2xl font-semibold text-white mb-2">View or Download Resume in PDF</h3>
                <p className="text-sm text-white/80">It&apos;s free, so take a look.</p>
                <div className="mt-4 flex items-center gap-3">
                  <svg className="w-5 h-5 text-white/90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <path d="M14 2v6h6"/>
                  </svg>
                  <div className="text-sm text-white/80">PDF Resume</div>
                  <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer" className="ml-auto bg-white/90 text-black text-xs px-3 py-1.5 rounded-full hover:bg-white">Open</a>
                </div>
              </div>
              <svg className="doodle-svg" width="140" height="140" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M135 35c0 10-16 18-36 18" stroke="#fff" strokeWidth="2"/>
                <text x="85" y="30" fill="#fff" fontSize="9">Do you really</text>
                <text x="85" y="42" fill="#fff" fontSize="9">want to see this?</text>
                <circle cx="120" cy="80" r="14" stroke="#fff"/>
                <circle cx="115" cy="76" r="2" fill="#fff"/>
                <circle cx="125" cy="76" r="2" fill="#fff"/>
              </svg>
            </div>

            <div className="glass p-0 rounded-2xl hover:-translate-y-0.5 hover:bg-white/10 transition-all card cursor-pointer h-full" onClick={() => setModal('research')}>
              <div className="relative">
                <img src="/research.jpg" alt="ResearchAI" className="w-full h-56 object-cover opacity-80" />
                <div className="absolute inset-0 bg-black/30" />
              </div>
              <div className="p-8">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-extrabold">P1</span>
                </div>
                <a href="#" target="_blank" rel="noopener noreferrer" className="text-xs text-green-400 bg-green-400/20 px-2 py-1 rounded hover:bg-green-400/30 transition-colors">LIVE</a>
              </div>
              <h3 className="text-xl font-light text-white mb-2">{resume?.projects[0]?.name || 'ResearchAI'}</h3>
              <p className="text-gray-400 text-sm mb-2">{resume?.projects[0]?.bullets[0] || ''}</p>
              <p className="text-gray-400 text-sm">{resume?.projects[0]?.bullets[1] || ''}</p>
              </div>
            </div>
            
            <div className="glass p-0 rounded-2xl hover:-translate-y-0.5 hover:bg-white/10 transition-all cursor-pointer card h-full" onClick={() => setModal('loan')}>
              <div className="relative">
                <img src="/loan.jpg" alt="LoanSaathi" className="w-full h-40 object-cover opacity-80" />
                <div className="absolute inset-0 bg-black/30" />
              </div>
              <div className="p-8">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-extrabold">P2</span>
                </div>
                <a href="#" target="_blank" rel="noopener noreferrer" className="text-xs text-green-400 bg-green-400/20 px-2 py-1 rounded hover:bg-green-400/30 transition-colors">LIVE</a>
              </div>
              <h3 className="text-xl font-light text-white mb-2">{resume?.projects[1]?.name || 'LoanSaathi'}</h3>
              <p className="text-gray-400 text-sm mb-2">{resume?.projects[1]?.bullets[0] || ''}</p>
              <p className="text-gray-400 text-sm">{resume?.projects[1]?.bullets[1] || ''}</p>
              </div>
            </div>
            
            <div className="glass p-0 rounded-2xl hover:-translate-y-0.5 hover:bg-white/10 transition-all cursor-pointer card h-full" onClick={() => setModal('nucleolink')}>
              <div className="relative">
                <img src="/nucleolink.jpg" alt="NucleoLink" className="w-full h-40 object-cover opacity-80" />
                <div className="absolute inset-0 bg-black/30" />
              </div>
              <div className="p-8">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-extrabold">P3</span>
                </div>
                <a href="#" target="_blank" rel="noopener noreferrer" className="text-xs text-green-400 bg-green-400/20 px-2 py-1 rounded hover:bg-green-400/30 transition-colors">LIVE</a>
              </div>
              <h3 className="text-xl font-light text-white mb-2">{resume?.projects[2]?.name || 'NucleoLink'}</h3>
              <p className="text-gray-400 text-sm mb-2">{resume?.projects[2]?.bullets[0] || ''}</p>
              <p className="text-gray-400 text-sm">{resume?.projects[2]?.bullets[1] || ''}</p>
              </div>
            </div>
            
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="mb-20">
          <div className="text-sm text-gray-400 mb-4 tracking-wider">CORE STACK & TOOLS</div>
          <h2 className="text-2xl font-light text-white mb-8">What I build with</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Web & Platform */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-3">⚛️</span>
                <h3 className="text-white text-lg font-semibold">Web & Platform</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <a href="https://nextjs.org/docs" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="Next.js Docs">
                  <span>⚡</span><span>Next.js (App Router)</span>
                </a>
                <a href="https://react.dev" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="React 19">
                  <span>⚛️</span><span>React 19</span>
                </a>
                <a href="https://www.typescriptlang.org/docs/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="TypeScript">
                  <span>🟦</span><span>TypeScript</span>
                </a>
                <a href="https://tailwindcss.com/docs" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="Tailwind CSS">
                  <span>🌬️</span><span>Tailwind CSS</span>
                </a>
                <a href="https://www.radix-ui.com/docs/primitives" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="Radix UI">
                  <span>🧩</span><span>Radix UI</span>
                </a>
                <a href="https://nodejs.org/en/docs" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="Node.js">
                  <span>🟨</span><span>Node.js</span>
                </a>
                <a href="https://www.prisma.io/docs" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="Prisma">
                  <span>🧭</span><span>Prisma</span>
                </a>
                <a href="https://www.postgresql.org/docs/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="PostgreSQL">
                  <span>🐘</span><span>PostgreSQL</span>
                </a>
                <a href="https://fastapi.tiangolo.com/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="FastAPI">
                  <span>⚡</span><span>FastAPI</span>
                </a>
                <a href="https://flask.palletsprojects.com/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="Flask">
                  <span>🍶</span><span>Flask</span>
                </a>
              </div>
              <div className="mt-4 text-xs text-gray-400">SSR/ISR, API Routes, component-driven UI, strong typing</div>
            </div>

            {/* Infra & Product */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-3">☁️</span>
                <h3 className="text-white text-lg font-semibold">Infra & Product</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <a href="https://aws.amazon.com/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="AWS">
                  <span>🧭</span><span>AWS</span>
                </a>
                <a href="https://vercel.com/docs" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="Vercel">
                  <span>▲</span><span>Vercel</span>
                </a>
                <a href="https://docs.github.com/en/actions" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="CI/CD">
                  <span>⚙️</span><span>CI/CD</span>
                </a>
                <a href="https://next-auth.js.org/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="NextAuth">
                  <span>🔐</span><span>Auth (NextAuth)</span>
                </a>
                <a href="https://stripe.com/docs" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="Stripe">
                  <span>💳</span><span>Stripe</span>
                </a>
                <span className="px-2 py-1 rounded bg-white/10 text-xs inline-flex items-center gap-1" title="Caching">
                  <span>🧊</span><span>Caching</span>
                </span>
              </div>
              <div className="mt-4 text-xs text-gray-400">Scalable deploys, observability, secure flows, subscriptions</div>
            </div>

            {/* Machine Learning */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-3">🧠</span>
                <h3 className="text-white text-lg font-semibold">Machine Learning</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <a href="https://www.python.org/doc/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="Python">
                  <span>🐍</span><span>Python</span>
                </a>
                <a href="https://pytorch.org/docs/stable/index.html" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="PyTorch">
                  <span>🔥</span><span>PyTorch</span>
                </a>
                <a href="https://www.tensorflow.org/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="TensorFlow">
                  <span>🟠</span><span>TensorFlow</span>
                </a>
                <a href="https://huggingface.co/transformers/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="Transformers (BERT)">
                  <span>🧠</span><span>Transformers (BERT)</span>
                </a>
                <span className="px-2 py-1 rounded bg-white/10 text-xs inline-flex items-center gap-1" title="NER">
                  <span>🔎</span><span>NER</span>
                </span>
                <span className="px-2 py-1 rounded bg-white/10 text-xs inline-flex items-center gap-1" title="Ranking (LSTM)">
                  <span>📈</span><span>Ranking (LSTM)</span>
                </span>
                <a href="https://developer.nvidia.com/nim" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="NVIDIA NIM">
                  <span>🧪</span><span>NVIDIA NIM</span>
                </a>
              </div>
              <div className="mt-4 text-xs text-gray-400">Semantic search, OCR pipelines, simulation workflows, MLOps basics</div>
            </div>

            {/* Tooling & Quality */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-3">🛠️</span>
                <h3 className="text-white text-lg font-semibold">Tooling & Quality</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <a href="https://docs.github.com/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="Git/GitHub">
                  <span>🐙</span><span>Git / GitHub</span>
                </a>
                <a href="https://eslint.org/docs/latest/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="ESLint">
                  <span>📏</span><span>ESLint</span>
                </a>
                <a href="https://prettier.io/docs/en/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-white/10 text-xs hover:bg-white/20 transition inline-flex items-center gap-1" title="Prettier">
                  <span>✨</span><span>Prettier</span>
                </a>
                <span className="px-2 py-1 rounded bg-white/10 text-xs inline-flex items-center gap-1" title="Testing">
                  <span>🧪</span><span>Testing</span>
                </span>
                <span className="px-2 py-1 rounded bg-white/10 text-xs inline-flex items-center gap-1" title="Accessibility">
                  <span>♿</span><span>Accessibility</span>
                </span>
                <span className="px-2 py-1 rounded bg-white/10 text-xs inline-flex items-center gap-1" title="Performance">
                  <span>🚀</span><span>Performance</span>
                </span>
              </div>
              <div className="mt-4 text-xs text-gray-400">Clean code, accessibility, perf budgets, DX</div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="mb-20">
          <div className="text-sm text-gray-400 mb-4 tracking-wider">CONTACT</div>
          <h2 className="text-2xl font-light text-white mb-8">Let&apos;s Connect</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-gray-300 mb-8 text-lg">
                I&apos;m always interested in new opportunities and exciting projects. 
                Whether you&apos;re looking for a developer to join your team or need 
                help with a specific project, I&apos;d love to hear from you.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-gray-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                  </svg>
                  <span className="text-gray-300">shresnik2004@gmail.com</span>
                </div>
                
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-gray-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-300">Chennai, TN</span>
                </div>
              </div>
            </div>
            
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-white text-black py-3 px-6 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
                
                {submitStatus === 'success' && (
                  <p className="text-green-400 text-sm">Thank you! Your message has been sent.</p>
                )}
                {submitStatus === 'error' && (
                  <p className="text-red-400 text-sm">Sorry, there was an error sending your message. Please try again.</p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-black">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-sm text-gray-400 mb-4 tracking-wider">OPEN SOURCE</div>
              <p className="text-gray-300 text-sm mb-4">
                This Portfolio is Open Source and powered by open source software. 
                The code is available on GitHub.
              </p>
              <div className="text-xs text-gray-500">Next 15 | Tailwind | TypeScript | Lottie | GSAP</div>
            </div>
            
            <div>
              <div className="text-sm text-gray-400 mb-4 tracking-wider">SOCIAL</div>
              <div className="space-y-2">
                <a href="https://github.com/Augnik03" className="block text-gray-300 hover:text-white transition-colors text-sm">GitHub</a>
                <a href="https://linkedin.com/in/augnik-banerjee" className="block text-gray-300 hover:text-white transition-colors text-sm">LinkedIn</a>
                <a href="https://twitter.com/AugnikBanerjee" className="block text-gray-300 hover:text-white transition-colors text-sm">Twitter</a>
              </div>
            </div>
            
            <div>
              <div className="text-sm text-gray-400 mb-4 tracking-wider">SUPPORT</div>
              <a
                href="https://buymeacoffee.com/shresnik20e"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-yellow-400 hover:text-yellow-300 transition-colors text-sm"
              >
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
                </svg>
                Buy me a coffee
              </a>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-500 text-sm">
              Cooked with love by <span className="text-white">Augnik Banerjee</span> with <span className="text-white"> NextJS</span>
            </p>
            <p className="text-gray-600 text-xs mt-2">© augnik banerjee - 2024</p>
          </div>
        </div>
      </footer>
      {/* Project Modals */}
      <ProjectModal
        open={modal === 'research'}
        onClose={() => setModal(null)}
        title="ResearchAI: Intelligent Research Paper Search Engine"
        problem="Enable semantic search across 160k+ papers with high precision."
        role="Full‑Stack + ML Engineer"
        rationale="BERT/Sentence Transformers for embeddings; LSTM ranking and NER for relevance and entity extraction."
        challenge="Achieved ~88% precision and +40% search relevance by combining neural embeddings with learned ranking and NER."
        links={{ live: '#', github: 'https://github.com/Augnik03/ResearchAI' }}
      />
      <ProjectModal
        open={modal === 'loan'}
        onClose={() => setModal(null)}
        title="LoanSaathi: AI‑Powered Digital Banking Platform"
        problem="Streamline loan processing with video interactions and automated verification."
        role="Sole Full‑Stack Developer"
        rationale="OCR with Tesseract.js and Google AI for document checks; workflows to minimize manual review."
        challenge="Processed 500+ applications at 95% success; cut verification time ~60% via OCR + AI automation."
        links={{ live: '#', github: 'https://github.com/Augnik03/LoanSaathi' }}
      />
      <ProjectModal
        open={modal === 'nucleolink'}
        onClose={() => setModal(null)}
        title="NucleoLink: AI‑Powered Drug Discovery"
        problem="Accelerate protein‑ligand discovery with accurate simulations."
        role="ML Engineer"
        rationale="NVIDIA NIM for molecular interaction sims; optimized folding algorithms for speed."
        challenge="Ran 1000+ simulations with ~85% accuracy; reduced compute time by ~40% with pipeline optimizations."
        links={{ live: '#', github: 'https://github.com/Augnik03/NucleoLink' }}
      />
    </div>
  );
}
