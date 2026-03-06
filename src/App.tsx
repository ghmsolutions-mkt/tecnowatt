import React, { useState, useEffect } from 'react';
import { 
  Bolt, 
  History, 
  ShieldCheck, 
  Hammer, 
  Thermometer, 
  Leaf, 
  Check, 
  ArrowRight,
  Box,
  ArrowDown,
  Maximize,
  LayoutGrid,
  MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-48 flex items-center">
            <img
              src="https://composic.nyc3.cdn.digitaloceanspaces.com/2024/05/09/VFDIaNb9RP.png"
              alt="Tecnowatt"
              className="h-full w-full object-contain object-left"
            />
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#especificacoes" className="text-sm font-semibold text-slate-600 hover:text-[#1f5a91] transition-colors">Especificações</a>
          <a href="#galeria" className="text-sm font-semibold text-slate-600 hover:text-[#1f5a91] transition-colors">Galeria</a>
          <a href="#montagem" className="text-sm font-semibold text-slate-600 hover:text-[#1f5a91] transition-colors">Instalação</a>
          <a 
            href="#contato" 
            className="bg-[#1f5a91] hover:bg-[#16436d] text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg shadow-blue-900/10"
          >
            Solicitar Orçamento
          </a>
        </nav>
      </div>
    </header>
  );
};

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const images = ["image1.png", "image2.png", "image3.png", "image4.png"].map(
    (file) => `${import.meta.env.BASE_URL}${file}`
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="z-10"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-[#1f5a91] text-[10px] font-bold tracking-widest uppercase mb-6 border border-blue-100">
            Excelência Industrial
          </span>
          <h1 className="text-5xl lg:text-7xl font-extrabold leading-[1.1] mb-8 text-slate-900">
            Luminária TGVP: <span className="text-[#1f5a91]">Potência e Durabilidade</span> em Ambientes Extremos
          </h1>
          <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
            A solução definitiva em iluminação LED industrial. Eficiência de 171 lm/W e vida útil superior a 100.000h para operações críticas.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-10">
            <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100 min-w-[140px]">
              <Bolt className="text-[#1f5a91]" size={32} />
              <div>
                <p className="text-xl font-bold text-slate-900">171 lm/W</p>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Eficácia Real</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100 min-w-[140px]">
              <History className="text-[#1f5a91]" size={32} />
              <div>
                <p className="text-xl font-bold text-slate-900">100.000h</p>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Vida Útil L70</p>
              </div>
            </div>
          </div>

          <a 
            href="#contato" 
            className="inline-flex items-center justify-center px-8 py-4 bg-[#1f5a91] text-white rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-blue-900/20 transition-all group"
          >
            Solicitar Cotação
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -inset-10 bg-blue-500/5 rounded-full blur-3xl opacity-50"></div>
          <div className="relative bg-slate-50 rounded-[2.5rem] p-3 border border-slate-200 shadow-sm overflow-hidden aspect-square flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.img 
                key={currentImage}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                alt="Luminária Industrial TGVP" 
                className="rounded-[2rem] w-full h-full object-contain"
                src={images[currentImage]}
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(i)}
                  className={`size-2 rounded-full transition-all ${currentImage === i ? 'bg-[#1f5a91] w-4' : 'bg-slate-300'}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: <ShieldCheck size={32} />,
      title: "Proteção IP66",
      desc: "Total vedação contra poeira e jatos potentes de água de qualquer direção."
    },
    {
      icon: <Hammer size={32} />,
      title: "Impacto IK08",
      desc: "Corpo em alumínio injetado de alta densidade resistente a impactos mecânicos."
    },
    {
      icon: <Thermometer size={32} />,
      title: "-40°C a +40°C",
      desc: "Operação certificada para câmaras frias e ambientes de fundição industrial."
    },
    {
      icon: <Leaf size={32} />,
      title: "LED de Alta Eficiência",
      desc: "Eletrônica com fator de potência > 0,95 e THD inferior a 15%."
    }
  ];

  return (
    <section id="especificacoes" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-extrabold mb-4 text-slate-900">Engenharia de Alta Performance</h2>
          <div className="w-16 h-1 bg-[#1f5a91] mx-auto mb-6"></div>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Projetada com materiais nobres para suportar vibrações, variações térmicas e atmosferas quimicamente agressivas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-3xl border border-slate-200 hover:shadow-xl hover:shadow-blue-900/5 transition-all group"
            >
              <div className="size-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-[#1f5a91] group-hover:bg-[#1f5a91] group-hover:text-white transition-colors">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContentSection = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-slate-50 rounded-[2rem] border border-slate-100 p-8 lg:p-10">
            <div className="size-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
              <svg viewBox="0 0 24 24" className="size-7 text-[#1f5a91]" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 20h16" />
                <path d="M6 20V9l6-5 6 5v11" />
                <path d="M9 20v-6h6v6" />
              </svg>
            </div>
            <h2 className="text-4xl font-extrabold mb-6 text-slate-900 leading-tight">Construção em Alumínio Injetado</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              O chassi da TGVP é fabricado em liga de alumínio de baixa porosidade, fundido sob pressão. Isso garante uma dissipação térmica passiva eficiente, prolongando a vida útil dos componentes eletrônicos.
            </p>
            <ul className="space-y-4">
              {[
                "Pintura eletrostática a pó de alta resistência",
                "Vidro temperado borossilicato de 4mm",
                "Fixadores em aço inoxidável 304/316"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-800 font-semibold">
                  <div className="size-5 bg-blue-50 rounded-full flex items-center justify-center">
                    <Check size={14} className="text-[#1f5a91]" strokeWidth={3} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-50 rounded-[2rem] border border-slate-100 p-8 lg:p-10">
            <div className="size-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
              <svg viewBox="0 0 24 24" className="size-7 text-[#1f5a91]" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 3v18" />
                <path d="M7 8h10" />
                <path d="M6 12h12" />
                <path d="M8 16h8" />
                <circle cx="12" cy="12" r="9" />
              </svg>
            </div>
            <h2 className="text-4xl font-extrabold mb-6 text-slate-900 leading-tight">Drivers e LEDs de Classe Mundial</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Equipada com módulos LED de marcas líderes e certificação LM-80, a TGVP entrega luz sem oscilações (flicker-free) com altíssima fidelidade de cor para maior segurança no trabalho.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="block text-[#1f5a91] font-black text-3xl mb-1">&gt; 0.95</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Fator de Potência</span>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="block text-[#1f5a91] font-black text-3xl mb-1">5 Anos</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Garantia Fábrica</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TecnowattHistory = () => {
  const historyImages = ["image5.png", "image6.png"].map(
    (file) => `${import.meta.env.BASE_URL}${file}`
  );

  return (
    <section className="relative py-24 bg-[#1f5a91] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.08),transparent_40%)]" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-14 items-center">
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-blue-100 mb-5">
              Sobre A Tecnowatt
            </span>
            <h2 className="text-3xl lg:text-5xl font-extrabold mb-6 text-white leading-tight">
              Tecnowatt Iluminação, mais de 50 anos de história
            </h2>
            <p className="text-lg text-blue-100 leading-relaxed mb-5">
              Com 58 anos de atuação, a Tecnowatt construiu uma trajetória sólida no setor de iluminação industrial, unindo tradição, confiabilidade e evolução tecnológica para atender operações críticas em todo o Brasil.
            </p>
            <p className="text-lg text-blue-100/95 leading-relaxed mb-8">
              Cada luminária é desenvolvida por equipe própria de engenharia, validada em ensaios internos e externos, com processos certificados pela NBR ISO 9001:2015. O resultado é desempenho consistente, curvas fotométricas precisas e segurança técnica para projetos de alta exigência.
            </p>

            <div className="grid sm:grid-cols-3 gap-3">
              <div className="rounded-2xl border border-blue-300/30 bg-blue-900/25 p-4">
                <p className="text-white font-black text-2xl leading-none">58</p>
                <p className="text-blue-100 text-[11px] font-bold uppercase tracking-widest mt-2">Anos De Mercado</p>
              </div>
              <div className="rounded-2xl border border-blue-300/30 bg-blue-900/25 p-4">
                <p className="text-white font-black text-2xl leading-none">ISO 9001</p>
                <p className="text-blue-100 text-[11px] font-bold uppercase tracking-widest mt-2">Certificação</p>
              </div>
              <div className="rounded-2xl border border-blue-300/30 bg-blue-900/25 p-4">
                <p className="text-white font-black text-2xl leading-none">Brasil</p>
                <p className="text-blue-100 text-[11px] font-bold uppercase tracking-widest mt-2">Cobertura Nacional</p>
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            <div className="rounded-3xl overflow-hidden border border-blue-300/30 bg-blue-900/20 shadow-xl shadow-blue-950/30 rotate-[-1.5deg]">
              <img
                alt="História Tecnowatt 1"
                className="w-full h-[260px] md:h-[300px] object-cover"
                src={historyImages[0]}
              />
            </div>
            <div className="rounded-3xl overflow-hidden border border-blue-300/30 bg-blue-900/20 shadow-xl shadow-blue-950/30 rotate-[1.5deg] lg:ml-10">
              <img
                alt="História Tecnowatt 2"
                className="w-full h-[260px] md:h-[300px] object-cover"
                src={historyImages[1]}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const InstallationTypes = () => {
  const types = [
    { icon: <Box size={24} />, label: "Arandela" },
    { icon: <ArrowDown size={24} />, label: "Sobrepor" },
    { icon: <Maximize size={24} />, label: "Pendente" },
    { icon: <LayoutGrid size={24} />, label: "Highbay" },
    { icon: <MapPin size={24} />, label: "Topo de Poste" }
  ];

  return (
    <section id="montagem" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold mb-4 text-slate-900">Flexibilidade de Montagem</h2>
          <p className="text-slate-500 max-w-xl mx-auto">Desenvolvida para se adaptar a qualquer infraestrutura industrial existente.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {types.map((t, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col items-center hover:border-[#1f5a91] transition-all cursor-default group">
              <div className="size-12 bg-blue-50 rounded-full flex items-center justify-center mb-4 text-[#1f5a91] group-hover:bg-[#1f5a91] group-hover:text-white transition-colors">
                {t.icon}
              </div>
              <p className="font-bold text-slate-700 text-xs uppercase tracking-wider">{t.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = ["Frame1.png", "Frame2.png", "Frame3.png", "Frame4.png"].map(
    (file) => `${import.meta.env.BASE_URL}${file}`
  );

  return (
    <section id="galeria" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold mb-12 text-center text-slate-900">Visão do Produto</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-slate-100 group">
              <img 
                alt={`Gallery image ${i}`} 
                className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700" 
                src={img}
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    nome: '',
    empresa: '',
    email: '',
    mensagem: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Solicitação enviada com sucesso! Nossa equipe entrará em contato em breve.');
  };

  return (
    <section id="contato" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-5xl font-extrabold mb-8 text-slate-900 leading-tight">
            Pronto para<br /><span className="text-[#1f5a91]">Reduzir Custos?</span>
          </h2>
          <p className="text-xl text-slate-500 mb-10 leading-relaxed">
            Nossa equipe técnica está disponível para desenvolver um estudo luminotécnico personalizado para sua planta industrial sem custos.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white p-8 lg:p-10 rounded-[2.5rem] shadow-xl border border-slate-100"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nome Completo</label>
                <input 
                  required
                  className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-[#1f5a91] focus:border-transparent outline-none transition-all placeholder:text-slate-300" 
                  placeholder="Ex: João Silva" 
                  type="text" 
                  value={formData.nome}
                  onChange={e => setFormData({...formData, nome: e.target.value})}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Empresa</label>
                <input 
                  required
                  className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-[#1f5a91] focus:border-transparent outline-none transition-all placeholder:text-slate-300" 
                  placeholder="Nome corporativo" 
                  type="text" 
                  value={formData.empresa}
                  onChange={e => setFormData({...formData, empresa: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">E-mail Corporativo</label>
              <input 
                required
                className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-[#1f5a91] focus:border-transparent outline-none transition-all placeholder:text-slate-300" 
                placeholder="email@suaempresa.com.br" 
                type="email" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mensagem</label>
              <textarea 
                className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-[#1f5a91] focus:border-transparent outline-none transition-all placeholder:text-slate-300 min-h-[100px]" 
                placeholder="Como podemos ajudar no seu projeto?" 
                value={formData.mensagem}
                onChange={e => setFormData({...formData, mensagem: e.target.value})}
              ></textarea>
            </div>
            <button 
              className="w-full py-4 bg-[#1f5a91] hover:bg-[#16436d] text-white font-black rounded-full shadow-xl shadow-blue-900/20 transition-all uppercase tracking-[0.15em] text-xs" 
              type="submit"
            >
              Enviar Solicitação
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-4">
          <div className="h-10 w-40 flex items-center">
            <img
              src="https://composic.nyc3.cdn.digitaloceanspaces.com/2024/05/09/VFDIaNb9RP.png"
              alt="Tecnowatt"
              className="h-full w-full object-contain object-left"
            />
          </div>
        </div>
        <p className="text-[9px] font-bold text-slate-300 uppercase tracking-[0.2em]">
          © 2024 Tecnowatt Iluminação Industrial.
        </p>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-blue-100 selection:text-[#1f5a91]">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <ContentSection />
        <InstallationTypes />
        <Gallery />
        <Contact />
        <TecnowattHistory />
      </main>
      <Footer />
    </div>
  );
}
