import { useRef, useEffect, useState } from 'react';
import { Users, GitMerge, TrendingUp, ShieldCheck, Globe, Database, FileSpreadsheet } from 'lucide-react';

function useVisible() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

const leadershipPillars = [
  {
    icon: Users,
    label: 'Operación y Dotación',
    desc: 'Control de asistencia, licencias, ART y dotación para +730 personas',
  },
  {
    icon: GitMerge,
    label: 'Articulación Interáreas',
    desc: 'Trabajo conjunto con TIC en pruebas, datos y transición digital',
  },
  {
    icon: TrendingUp,
    label: 'Mejora de Procesos',
    desc: 'Orden operativo, trazabilidad documental y toma de decisiones',
  },
  {
    icon: ShieldCheck,
    label: 'Normativa y Criterio',
    desc: 'Gestión de legajos, regímenes laborales y soporte al cliente interno',
  },
];

const systemsAndTools = [
  { icon: Database, label: 'SIU-Mapuche', desc: 'Gestión y consulta de información de personal' },
  { icon: FileSpreadsheet, label: 'GEDO / SEE & Office', desc: 'Expediente electrónico, planillas y reportes' },
];

const techAndAnalysis = ['SQL (Métricas)', 'Jira', 'Windows', 'macOS', 'Comunidades Tech'];

const languages = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Portugués', level: 'Competencia profesional' },
  { name: 'Inglés', level: 'Básico (A2)' },
];

export default function About() {
  const { ref, visible } = useVisible();

  return (
    <section id="about" ref={ref as React.RefObject<HTMLElement>} className="py-24 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Encabezado */}
        <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-px bg-fuchsia-500" />
            <span className="text-fuchsia-400 text-sm font-mono tracking-widest uppercase">Perfil</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Sobre mí & Enfoque</h2>
          <p className="text-gray-300 w-full max-w-none leading-relaxed">
            Licenciada en Administración y Gestión Empresarial (UNSAM) y cursando Contador Público (64% aprobado por
            equivalencias), con más de 14 años de experiencia en administración de personal y coordinación operativa en
            entornos de gran escala. Orientada a roles de Jefatura o Gerencia en RRHH y Operaciones, combinando orden
            normativo, digitalización de procesos junto a TIC y liderazgo en comunidades tecnológicas.
          </p>
        </div>

        {/* 1. GESTIÓN Y LIDERAZGO */}
        <div className={`transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
            <h3 className="text-sm font-mono text-gray-400 uppercase tracking-wider mb-5">
              Gestión, Liderazgo y Operación
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {leadershipPillars.map((item, i) => (
                <div
                  key={item.label}
                  className="flex gap-4 p-4 rounded-xl bg-gray-800/40 border border-gray-700/50 hover:border-fuchsia-500/30 transition-all duration-300 group"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <div className="w-10 h-10 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-fuchsia-500/15 transition-colors">
                    <item.icon size={18} className="text-fuchsia-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">{item.label}</p>
                    <p className="text-gray-400 text-xs mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2. SISTEMAS, PROCESOS Y HERRAMIENTAS */}
        <div className={`transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="bg-gradient-to-br from-fuchsia-950/30 to-gray-900/50 border border-fuchsia-500/20 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-fuchsia-500/15 border border-fuchsia-500/30 flex items-center justify-center">
                <Database size={16} className="text-fuchsia-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-base">Sistemas, Datos y Entorno Operativo</h3>
                <p className="text-gray-400 text-xs">
                  Gestión documental, soporte a procesos y articulación con tecnología y comunidades
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              {systemsAndTools.map((t) => (
                <div
                  key={t.label}
                  className="flex items-center gap-3 p-4 rounded-xl bg-gray-900/60 border border-gray-800 hover:border-fuchsia-500/30 transition-all duration-300"
                >
                  <t.icon size={18} className="text-fuchsia-400 flex-shrink-0" />
                  <div>
                    <p className="text-white text-sm font-medium">{t.label}</p>
                    <p className="text-gray-400 text-xs">{t.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-gray-900/70 border border-gray-800">
              <div className="flex flex-wrap gap-2">
                {techAndAnalysis.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs rounded-md bg-gray-800 border border-gray-700 text-gray-300 font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. IDIOMAS */}
        <div className={`transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
            <h3 className="text-sm font-mono text-gray-400 uppercase tracking-wider mb-5 flex items-center gap-2">
              <Globe size={16} className="text-fuchsia-400" />
              Idiomas
            </h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {languages.map((l) => (
                <div
                  key={l.name}
                  className="flex items-center justify-between p-4 rounded-xl bg-gray-800/40 border border-gray-700/50 hover:border-fuchsia-500/30 transition-colors"
                >
                  <span className="text-white text-sm font-medium">{l.name}</span>
                  <span className="px-2.5 py-1 text-xs rounded-md bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-400 font-mono">
                    {l.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
