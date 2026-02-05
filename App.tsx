
import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUpRight, 
  Download,
  Menu,
  X,
  ShieldCheck,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  SERVICES, 
  EDUCATION, 
  WORK_HISTORY, 
  SKILLS, 
  SEO_KEYWORDS 
} from './constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass py-4 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-xl font-bold tracking-tighter flex items-center gap-2">
          <span className="bg-blue-600 text-white w-8 h-8 rounded flex items-center justify-center">W</span>
          <span className="hidden sm:inline">WAQAS RIAZ</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-blue-400 transition-colors uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-900/20"
          >
            Hire SEO Expert
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/5 overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                className="bg-blue-600 text-center text-white py-3 rounded-xl mt-4 font-bold"
                onClick={() => setIsOpen(false)}
              >
                Hire SEO Expert
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden px-6">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
            <ShieldCheck size={14} /> Expert SEO Solutions
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 tracking-tight">
            Elevate Your Rankings with a <span className="gradient-text">Professional SEO Expert</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-xl leading-relaxed">
            I am Engineer Waqas Riaz Arain. I combine an engineering mindset with advanced 
            search strategies to deliver <span className="text-white font-medium italic">SEO Services in Pakistan</span> that drive organic growth and revenue.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#contact" 
              className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg inline-flex items-center justify-center gap-2 transition-all hover:bg-blue-50 hover:scale-105 active:scale-95 group"
            >
              Hire SEO Expert <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
            <a 
              href="#services" 
              className="border border-white/10 hover:border-white/20 glass px-8 py-4 rounded-full font-bold text-lg inline-flex items-center justify-center gap-2 transition-all hover:bg-white/5"
            >
              View SEO Portfolio
            </a>
          </div>
          
          <div className="mt-12 flex flex-wrap gap-8 items-center border-t border-white/5 pt-10">
            <div>
              <p className="text-3xl font-bold text-white">7+</p>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mt-1">Years Experience</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">200+</p>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mt-1">Audits Done</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">500+</p>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mt-1">Students Trained</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative lg:block hidden"
        >
          <div className="relative z-10 p-4">
             <div className="glass rounded-[40px] p-2 aspect-square max-w-[500px] mx-auto overflow-hidden relative border border-white/10">
                <img 
                  src="https://picsum.photos/id/64/800/800" 
                  alt="Waqas Riaz Arain SEO Professional" 
                  className="w-full h-full object-cover rounded-[34px] grayscale-[20%] hover:grayscale-0 transition-all duration-700 hover:scale-105"
                />
             </div>
             {/* Floating Info Cards */}
             <div className="absolute top-10 -right-10 glass p-4 rounded-2xl border border-white/10 shadow-2xl animate-bounce-slow">
               <div className="flex items-center gap-3">
                 <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-400">
                    <TrendingUp size={20} />
                 </div>
                 <div>
                   <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Growth</p>
                   <p className="text-sm font-bold text-white">+340% Traffic</p>
                 </div>
               </div>
             </div>
             <div className="absolute bottom-20 -left-10 glass p-4 rounded-2xl border border-white/10 shadow-2xl animate-bounce-slow-delayed">
               <div className="flex items-center gap-3">
                 <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                    <Cpu size={20} />
                 </div>
                 <div>
                   <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Tech Stack</p>
                   <p className="text-sm font-bold text-white">Technical SEO</p>
                 </div>
               </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SectionHeader: React.FC<{title: string, subtitle: string, centered?: boolean}> = ({title, subtitle, centered}) => (
  <div className={`mb-16 ${centered ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'}`}>
    <p className="text-blue-500 font-bold uppercase tracking-[0.2em] text-xs mb-4">{subtitle}</p>
    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">{title}</h2>
    <div className={`h-1 w-20 bg-blue-600 rounded-full ${centered ? 'mx-auto' : ''}`} />
  </div>
);

const App: React.FC = () => {
  return (
    <div className="selection:bg-blue-500/30 selection:text-white">
      <Navbar />
      
      <main>
        <Hero />

        {/* SEO Introduction */}
        <section id="services" className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <SectionHeader 
              subtitle="The Science of Growth" 
              title="What is Professional SEO?" 
              centered
            />
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="glass p-8 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all group"
                >
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600/10 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-white group-hover:text-blue-400 transition-colors">{service.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-16 glass p-10 rounded-[40px] border border-white/5 flex flex-col md:flex-row items-center gap-10">
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-4">Why Professional SEO Matters?</h3>
                <p className="text-slate-400 leading-relaxed">
                  SEO isn't just about ranking; it's about building trust with your audience and search engines. 
                  My approach focuses on data-backed strategies that ensure your business is visible to the 
                  right people at the right time, converting cold searchers into loyal customers.
                </p>
              </div>
              <div className="flex-shrink-0">
                <a href="#contact" className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all flex items-center gap-2">
                  Get Free Audit <ChevronRight size={20} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6 bg-white/5">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <SectionHeader 
                subtitle="The Journey" 
                title="Engineering Better Search Experiences"
              />
              <div className="space-y-6 text-slate-400 leading-relaxed text-lg">
                <p>
                  As a qualified <span className="text-white font-medium">Electrical Engineer</span>, my journey into the world of Digital Marketing began with a fascination for algorithms and data structures. I realized that SEO is essentially a technical challenge that requires an engineering mindset to solve.
                </p>
                <p>
                  With years of experience at agencies like <span className="text-white font-medium">Gexton</span> and now serving as a lead trainer at <span className="text-white font-medium">PITB</span>, I have mastered the art of Search Engine Optimization. I don't just 'do' SEO; I engineer it.
                </p>
                <p>
                  From handling complex technical migrations to recovering sites from algorithmic penalties, my focus is always on delivering measurable ROI for businesses.
                </p>
              </div>
              
              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="mt-1 text-blue-500"><ChevronRight size={18} /></div>
                  <div>
                    <h4 className="font-bold text-white">Trust Focused</h4>
                    <p className="text-sm text-slate-500 italic">White-hat ethical strategies.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 text-blue-500"><ChevronRight size={18} /></div>
                  <div>
                    <h4 className="font-bold text-white">Global Reach</h4>
                    <p className="text-sm text-slate-500 italic">Managed international campaigns.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
               <div className="relative">
                  <div className="absolute inset-0 bg-blue-600/20 blur-[100px] rounded-full pointer-events-none" />
                  <div className="glass border border-white/10 rounded-[40px] p-8 relative z-10">
                     <div className="space-y-8">
                        <div>
                          <p className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-2">Core Tools</p>
                          <div className="flex flex-wrap gap-3">
                            {['Ahrefs', 'SEMrush', 'Screaming Frog', 'GSC', 'GA4', 'RankMath'].map(tool => (
                              <span key={tool} className="px-3 py-1 bg-white/5 rounded-lg border border-white/5 text-xs text-white font-medium">{tool}</span>
                            ))}
                          </div>
                        </div>
                        
                        <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                           <p className="text-sm italic text-slate-300 mb-4">
                             "Waqas brings an analytical depth to SEO that we rarely see. His engineering background means he understands the 'why' behind the algorithm."
                           </p>
                           <p className="text-xs font-bold text-white uppercase tracking-widest">Industry Specialist</p>
                        </div>

                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">WR</div>
                           <div>
                              <p className="font-bold text-white">Engineer Waqas Riaz Arain</p>
                              <p className="text-xs text-slate-500 uppercase tracking-tighter">SEO Specialist & Trainer</p>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Work Experience */}
              <div>
                <SectionHeader subtitle="Career Path" title="Work Experience" />
                <div className="space-y-12">
                  {WORK_HISTORY.map((job, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="relative pl-10 before:absolute before:left-0 before:top-2 before:w-px before:h-full before:bg-white/5"
                    >
                      <div className="absolute left-[-5px] top-2 w-2.5 h-2.5 rounded-full bg-blue-600" />
                      <p className="text-blue-500 font-bold text-xs uppercase tracking-widest mb-1">{job.period}</p>
                      <h4 className="text-xl font-bold text-white mb-1">{job.role}</h4>
                      <p className="text-slate-500 mb-4 font-medium">{job.company}</p>
                      <ul className="space-y-3">
                        {job.highlights.map((h, i) => (
                          <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                             <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white/20 shrink-0" />
                             {h}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <SectionHeader subtitle="Knowledge Base" title="Academic History" />
                <div className="space-y-12">
                  {EDUCATION.map((edu, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="glass p-8 rounded-3xl border border-white/5 hover:bg-white/[0.07] transition-all group"
                    >
                      <p className="text-blue-500 font-bold text-xs uppercase tracking-widest mb-2">{edu.year}</p>
                      <h4 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{edu.degree}</h4>
                      <p className="text-slate-500 text-sm mb-4 uppercase tracking-tighter">{edu.institution}</p>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {edu.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-6 bg-white/5 overflow-hidden relative">
          <div className="max-w-7xl mx-auto">
            <SectionHeader subtitle="Expertise" title="SEO Mastery" centered />
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SKILLS.map((skill, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass p-6 rounded-2xl border border-white/5"
                >
                  <div className="flex justify-between items-end mb-4">
                    <h4 className="font-bold text-white text-sm uppercase tracking-wider">{skill.name}</h4>
                    <span className="text-blue-500 font-bold text-xs">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      className="h-full bg-blue-600 rounded-full"
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-4 font-bold">
                    {skill.category}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-20 flex flex-wrap justify-center gap-4">
               {SEO_KEYWORDS.map((kw, idx) => (
                 <span key={idx} className="px-4 py-2 glass rounded-full text-xs text-slate-500 border border-white/5 hover:border-blue-500/50 hover:text-white transition-all cursor-default">
                    {kw}
                 </span>
               ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-20">
              <div>
                <SectionHeader subtitle="Get In Touch" title="Ready to Scale Your Business?" />
                <p className="text-slate-400 text-lg mb-12 leading-relaxed">
                  Looking for professional <span className="text-white font-medium">SEO Services in Pakistan</span> or need a one-on-one consultation? Let's talk about how we can outrank your competitors and dominate the search results.
                </p>

                <div className="space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-500 border border-blue-500/20">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-1">Email Me</p>
                      <a href="mailto:contact@waqasriaz.com" className="text-xl font-bold text-white hover:text-blue-400 transition-colors">waqas.arain@example.com</a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-emerald-600/10 rounded-2xl flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-1">Call / WhatsApp</p>
                      <a href="tel:+923000000000" className="text-xl font-bold text-white hover:text-emerald-400 transition-colors">+92 300 000 0000</a>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-purple-600/10 rounded-2xl flex items-center justify-center text-purple-500 border border-purple-500/20">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-1">Base Location</p>
                      <p className="text-xl font-bold text-white">Karachi, Pakistan</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass p-10 rounded-[40px] border border-white/5">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                      <input 
                        type="text" 
                        placeholder="John Doe" 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-600 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="john@example.com" 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-600 transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Website URL (Optional)</label>
                    <input 
                      type="url" 
                      placeholder="https://yourwebsite.com" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-600 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Message</label>
                    <textarea 
                      rows={4} 
                      placeholder="How can I help your SEO?" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-600 transition-all resize-none"
                    />
                  </div>
                  <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/20 active:scale-[0.98]">
                    Send SEO Consultation Request
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-blue-600 text-white w-8 h-8 rounded flex items-center justify-center font-bold">W</span>
              <span className="text-lg font-bold tracking-tight text-white uppercase">Waqas Riaz Arain</span>
            </div>
            <p className="text-slate-500 text-sm">Professional SEO Expert & Trainer in Pakistan.</p>
          </div>
          
          <div className="flex gap-8 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>

          <div className="text-slate-500 text-sm">
            © {new Date().getFullYear()} All Rights Reserved.
          </div>
        </div>
      </footer>

      {/* Structured Data for SEO */}
      {/* Fix: Using dangerouslySetInnerHTML to ensure correct rendering of JSON-LD data in React */}
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Waqas Riaz Arain",
            "jobTitle": "SEO Expert",
            "description": "Professional SEO Expert in Pakistan specializing in Technical SEO, On-page, and Off-page optimization.",
            "url": "https://waqasriaz.com",
            "knowsAbout": ["SEO", "Search Engine Optimization", "Digital Marketing", "Technical SEO Audit"],
            "alumniOf": {
              "@type": "CollegeOrUniversity",
              "name": "Hamdard University Karachi"
            }
          })
        }}
      />
    </div>
  );
};

export default App;
