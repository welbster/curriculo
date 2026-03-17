/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  ExternalLink, 
  Code2, 
  Database, 
  Layout, 
  Cpu, 
  GraduationCap, 
  Award,
  Briefcase,
  ChevronRight,
  Download,
  ArrowUpRight,
  Terminal,
  Brain,
  Dog,
  Car,
  Rocket
} from "lucide-react";
import { Project, SkillCategory, Experience, Education, Certification } from "./types";

const skills: SkillCategory[] = [
  {
    category: "Linguagens",
    items: ["Java", "Python", "Dart", "TypeScript", "JavaScript", "SQL"]
  },
  {
    category: "Backend & Arquitetura",
    items: ["Spring Boot", "Spring Cloud", "Microsserviços", "RESTful APIs", "POO", "Design Patterns"]
  },
  {
    category: "Frontend & Mobile",
    items: ["React 19", "Tailwind CSS", "Vite", "Flutter"]
  },
  {
    category: "Dados & IA",
    items: ["Google Gemini API", "Machine Learning (Scikit-Learn)", "Pandas", "Plotly Dash", "Web Scraping"]
  },
  {
    category: "DevOps & DB",
    items: ["SQL", "SQLite", "Git", "GitHub"]
  }
];

const projects: (Project & { icon: any })[] = [
  {
    title: "LegisMaster",
    description: "Plataforma educacional gamificada com IA Generativa para geração dinâmica de quizzes adaptados ao usuário.",
    tech: ["React", "TypeScript", "Tailwind", "Gemini API"],
    link: "https://github.com/welbster/legismaster",
    icon: Brain
  },
  {
    title: "CensoPet SJC",
    description: "App mobile offline-first para agentes de saúde no recenseamento animal com armazenamento local e integração ViaCEP.",
    tech: ["Flutter", "Dart", "SQLite", "ViaCEP API"],
    link: "https://github.com/welbster/censopet",
    icon: Dog
  },
  {
    title: "Veicular App",
    description: "Sistema de gestão veicular focado em operações CRUD e regras de negócio automotivas.",
    tech: ["React", "Node.js", "SQL"],
    link: "https://github.com/welbster/veicular-app",
    icon: Car
  },
  {
    title: "Winning Space Race",
    description: "Projeto de Ciência de Dados para prever o sucesso de pousos de foguetes da SpaceX (IBM Capstone).",
    tech: ["Python", "Pandas", "Scikit-Learn", "Plotly"],
    link: "https://github.com/welbster/Applied-Data-Science-Capstone",
    icon: Rocket
  }
];

const experiences: Experience[] = [
  {
    company: "Município de São José dos Campos",
    role: "Agente de Combate às Endemias",
    period: "Jan/2020 – Atual",
    description: [
      "Atuação direta na saúde pública com trabalho de vistoria e consolidação de dados epidemiológicos.",
      "Impacto Tech: Desenvolvimento do app CensoPet SJC para converter processos de papel em software escalável."
    ]
  },
  {
    company: "Diversas Empresas (Atento, Blend, Tivit)",
    role: "Atendimento ao Cliente e Backoffice",
    period: "2008 – 2018",
    description: [
      "Mais de uma década de experiência em rotinas administrativas e telemarketing.",
      "Desenvolvimento de comunicação interpessoal e resolução de problemas sob pressão."
    ]
  }
];

const education: Education[] = [
  {
    institution: "Faculdade Anhanguera de São José dos Campos",
    degree: "Bacharelado em Engenharia Mecânica",
    period: "Set/2018"
  }
];

const certifications: Certification[] = [
  { name: "Java COMPLETO: POO + Projetos", issuer: "Udemy", date: "Março/2026", hours: "54h" },
  { name: "Microsserviços Java com Spring Boot", issuer: "Udemy", date: "Março/2026", hours: "8.5h" },
  { name: "IBM Data Science Professional Certificate", issuer: "Coursera", date: "Janeiro/2026" },
  { name: "Bootcamp Santander 2024: Backend Java", issuer: "DIO / Santander", date: "Junho/2024", hours: "87h" }
];

export default function App() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-400 font-sans selection:bg-emerald-500/30 selection:text-emerald-400 overflow-x-hidden">
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/5 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/50 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-display text-white text-2xl tracking-tighter"
          >
            W. LABAT UCHÔAS<span className="text-emerald-500">.</span>
          </motion.span>
          
          <div className="hidden md:flex gap-10">
            <a href="#about" className="nav-link">Sobre</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#projects" className="nav-link">Projetos</a>
            <a href="#experience" className="nav-link">Experiência</a>
          </div>

          <button 
            onClick={() => window.print()}
            className="group relative px-6 py-2 bg-white text-slate-950 text-xs font-bold uppercase tracking-widest rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Download size={14} /> Currículo
            </span>
            <div className="absolute inset-0 bg-emerald-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Hero Section */}
        <section id="about" className="min-h-screen flex flex-col justify-center px-6 max-w-7xl mx-auto pt-20">
          <motion.div 
            style={{ opacity, scale }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4 text-emerald-500 font-mono text-sm tracking-widest uppercase">
              <Terminal size={16} />
              <span>Desenvolvedor Full Stack & Cientista de Dados</span>
            </div>

            <h1 className="text-[12vw] md:text-[8vw] font-display leading-[0.85] text-white tracking-tighter uppercase">
              Wélbster<br />
              <span className="text-gradient">Florentino</span><br />
              <span className="flex items-center gap-4">
                Labat Uchôas<span className="h-[0.1em] flex-1 bg-white/10 mt-[0.4em]" />
              </span>
            </h1>

            <div className="grid md:grid-cols-2 gap-12 pt-12">
              <p className="text-xl md:text-2xl font-light leading-relaxed text-slate-400">
                Engenheiro Mecânico em transição para tecnologia. 
                Construindo o futuro com <span className="text-white font-medium italic">IA Generativa</span> e arquiteturas escaláveis.
              </p>
              
              <div className="flex flex-col justify-end gap-6">
                <div className="flex gap-8">
                  <a href="https://github.com/welbster" target="_blank" className="text-slate-500 hover:text-emerald-500 transition-colors flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
                    <Github size={18} /> GitHub
                  </a>
                  <a href="https://linkedin.com/in/welbster-uchoas" target="_blank" className="text-slate-500 hover:text-emerald-500 transition-colors flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
                    <Linkedin size={18} /> LinkedIn
                  </a>
                </div>
                <div className="flex items-center gap-3 text-slate-600 text-xs font-bold uppercase tracking-widest">
                  <MapPin size={14} className="text-emerald-500" />
                  São José dos Campos, SP • Brasil
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Stats / Summary Bento */}
        <section className="px-6 max-w-7xl mx-auto py-32">
          <div className="glass-card p-12 flex flex-col justify-between group">
            <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-500 mb-8">Resumo Profissional</h2>
            <p className="text-3xl md:text-5xl font-heading font-light leading-tight text-white max-w-4xl">
              Perfil pragmático e analítico focado em <span className="text-emerald-500 italic">impacto real</span>. 
              Especialista em transição de processos físicos para ecossistemas digitais inteligentes.
            </p>
            <div className="mt-12 flex flex-wrap gap-4">
              <span className="px-4 py-2 rounded-full border border-white/10 text-[10px] uppercase tracking-widest font-bold">Backend</span>
              <span className="px-4 py-2 rounded-full border border-white/10 text-[10px] uppercase tracking-widest font-bold">Frontend</span>
              <span className="px-4 py-2 rounded-full border border-white/10 text-[10px] uppercase tracking-widest font-bold">Data Science</span>
              <span className="px-4 py-2 rounded-full border border-white/10 text-[10px] uppercase tracking-widest font-bold">Engenharia Mecânica</span>
            </div>
          </div>
        </section>

        {/* Skills - Horizontal Scroll Style */}
        <section id="skills" className="py-32 border-y border-white/5 bg-slate-900/20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500 mb-16">Arsenal Técnico</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
              {skills.map((skill, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-4xl font-display text-emerald-500/20">0{idx + 1}</span>
                    <h3 className="text-xl font-heading font-bold text-white uppercase tracking-tighter">{skill.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {skill.items.map((item, i) => (
                      <span key={i} className="text-xs font-mono text-slate-500 border-b border-white/5 pb-1 hover:text-emerald-400 hover:border-emerald-400 transition-all cursor-default">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects - Large Cards */}
        <section id="projects" className="py-32 max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
            <h2 className="text-[8vw] md:text-[5vw] font-display text-white leading-none uppercase tracking-tighter">
              Projetos<br />
              <span className="text-emerald-500">Destaque</span>
            </h2>
            <p className="max-w-xs text-sm text-slate-500 font-medium leading-relaxed">
              Uma seleção de projetos que demonstram minha capacidade de integrar IA, dados e interfaces modernas.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-32">
            {projects.map((project, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="group grid md:grid-cols-2 gap-12 items-center"
              >
                <div className={`space-y-8 ${idx % 2 === 1 ? 'md:order-2' : ''}`}>
                  <div className="space-y-2">
                    <span className="text-xs font-mono text-emerald-500 uppercase tracking-widest">Projeto 0{idx + 1}</span>
                    <h3 className="text-5xl font-display text-white uppercase tracking-tighter group-hover:text-emerald-500 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-xl font-light text-slate-400 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-[10px] font-bold uppercase tracking-widest text-slate-600">
                        {t}
                      </span>
                    ))}
                  </div>
                  <a 
                    href={project.link} 
                    target="_blank"
                    className="inline-flex items-center gap-3 text-white font-bold uppercase tracking-widest text-xs group/link"
                  >
                    Ver Projeto <ArrowUpRight size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                  </a>
                </div>
                <div className="aspect-video glass-card overflow-hidden relative group/img bg-slate-900 flex items-center justify-center">
                  {/* Technical Drawing Background Pattern */}
                  <div className="absolute inset-0 opacity-10 pointer-events-none" 
                       style={{ 
                         backgroundImage: `radial-gradient(circle at 2px 2px, rgba(16, 185, 129, 0.4) 1px, transparent 0)`,
                         backgroundSize: '24px 24px' 
                       }} 
                  />
                  <div className="absolute inset-0 opacity-5 pointer-events-none"
                       style={{
                         backgroundImage: `linear-gradient(rgba(16, 185, 129, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 185, 129, 0.2) 1px, transparent 1px)`,
                         backgroundSize: '100px 100px'
                       }}
                  />
                  
                  {/* Illustrative Icon */}
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0.5 }}
                    whileHover={{ scale: 1.1, opacity: 1 }}
                    className="relative z-10 text-emerald-500/40 group-hover:text-emerald-500 transition-all duration-500"
                  >
                    <project.icon size={120} strokeWidth={1} />
                    <div className="absolute inset-0 blur-3xl bg-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>

                  {/* Decorative Technical Labels */}
                  <div className="absolute top-4 left-4 font-mono text-[8px] text-emerald-500/20 uppercase tracking-widest">
                    Ref_ID: {project.title.substring(0, 3).toUpperCase()}_{idx + 1}
                  </div>
                  <div className="absolute bottom-4 right-4 font-mono text-[8px] text-emerald-500/20 uppercase tracking-widest">
                    Scale: 1:1.00_DEV
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience & Education - Split Layout */}
        <section id="experience" className="py-32 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-24">
            <div className="space-y-20">
              <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500">Experiência</h2>
              <div className="space-y-16">
                {experiences.map((exp, idx) => (
                  <div key={idx} className="space-y-4 group">
                    <div className="flex justify-between items-start">
                      <h3 className="text-2xl font-heading font-bold text-white group-hover:text-emerald-500 transition-colors">{exp.role}</h3>
                      <span className="text-xs font-mono text-slate-600">{exp.period}</span>
                    </div>
                    <p className="text-emerald-500 font-bold uppercase tracking-widest text-[10px]">{exp.company}</p>
                    <ul className="space-y-3 pt-4">
                      {exp.description.map((desc, i) => (
                        <li key={i} className="text-sm text-slate-500 leading-relaxed flex gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/30 mt-1.5 shrink-0" />
                          {desc}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-20">
              <div className="space-y-12">
                <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500">Educação</h2>
                {education.map((edu, idx) => (
                  <div key={idx} className="glass-card p-8 space-y-2">
                    <h3 className="text-xl font-heading font-bold text-white">{edu.degree}</h3>
                    <p className="text-slate-500 text-sm">{edu.institution}</p>
                    <span className="text-xs font-mono text-emerald-500/50">{edu.period}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-12">
                <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500">Certificações</h2>
                <div className="grid grid-cols-1 gap-4">
                  {certifications.map((cert, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 border-b border-white/5 hover:bg-white/5 transition-colors">
                      <div>
                        <h3 className="text-sm font-bold text-zinc-200">{cert.name}</h3>
                        <p className="text-[10px] text-slate-600 uppercase tracking-widest">{cert.issuer}</p>
                      </div>
                      <span className="text-[10px] font-mono text-slate-700">{cert.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-64 text-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <h2 className="text-[10vw] font-display text-white leading-none uppercase tracking-tighter">
              Vamos construir<br />
              <span className="text-gradient">Algo Incrível</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-8">
              <a 
                href="mailto:welbsteruchoas@gmail.com" 
                className="px-12 py-6 bg-emerald-500 text-slate-950 font-bold uppercase tracking-[0.2em] text-sm rounded-full hover:scale-105 transition-transform"
              >
                Entrar em Contato
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="space-y-4 text-center md:text-left">
            <span className="font-display text-white text-2xl tracking-tighter">W. LABAT UCHÔAS<span className="text-emerald-500">.</span></span>
            <p className="text-xs text-slate-600 uppercase tracking-widest font-bold">
              © 2026 • Criado com React 19, Tailwind CSS & Motion
            </p>
          </div>
          <div className="flex gap-12">
            <a href="#about" className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Início</a>
            <a href="https://github.com/welbster" className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">GitHub</a>
            <a href="https://linkedin.com/in/welbster-uchoas" className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
