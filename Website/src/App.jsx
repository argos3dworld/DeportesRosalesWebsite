import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  MessageCircle, 
  MapPin, 
  Calendar, 
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

const Instagram = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const Facebook = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const WHATSAPP_NUMBER = "+56981745631";
const WHATSAPP_MESSAGE = "Hola! Vengo desde la página web de Deportes Rosales y me gustaría más información.";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
const INSTAGRAM_LINK = "https://www.instagram.com/deportes_.rosales";

// --- Fade In Component ---
const FadeIn = ({ children, delay = 0, direction = 'up', className = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
    none: { x: 0, y: 0 }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...directions[direction] }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// --- Header ---
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Productos', href: '#productos' },
    { name: 'Ubicación', href: '#ubicacion' },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className={`text-2xl font-black tracking-tight ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
          DEPORTES <span className="text-red-600">ROSALES</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`font-medium transition-colors hover:text-red-600 ${isScrolled ? 'text-slate-700' : 'text-slate-200'}`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20 flex items-center gap-2"
          >
            Hablar por WhatsApp
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className={`md:hidden ${isScrolled ? 'text-slate-900' : 'text-white'}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-6 px-6 flex flex-col space-y-4"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-slate-800 font-medium text-lg border-b border-slate-100 pb-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-red-700 transition-colors flex items-center justify-center gap-2 mt-4"
          >
            Hablar por WhatsApp
          </a>
        </motion.div>
      )}
    </header>
  );
};

// --- Hero Section ---
const Hero = () => {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=2000" 
          alt="Deportes Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="max-w-2xl">
          <FadeIn>
            <span className="text-red-500 font-bold tracking-wider uppercase text-sm mb-4 block">
              Tienda Oficial de Deportes
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
              Tu rendimiento al <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">siguiente nivel</span>.
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed font-light">
              Equipamiento deportivo premium para atletas y entusiastas. Calidad asegurada, atención personalizada y todo lo que necesitas para alcanzar tus metas.
            </p>
          </FadeIn>

          <FadeIn delay={0.4} className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#productos"
              className="bg-red-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-red-700 transition-all shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 text-lg group"
            >
              Ver Catálogo
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all flex items-center justify-center text-lg"
            >
              Contáctanos
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

// --- About / Schedule Section ---
const About = () => {
  return (
    <section id="nosotros" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <FadeIn direction="right">
            <h2 className="text-4xl font-black text-slate-900 mb-6">
              Comprometidos con el deporte.
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              En Deportes Rosales nos apasiona entregar los mejores artículos deportivos para que tu única preocupación sea romper tus propios récords. Contamos con una cuidada selección de productos que garantizan durabilidad y rendimiento.
            </p>

            <div className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-600 transform origin-bottom scale-y-100"></div>
              
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-red-50 text-red-600 p-3 rounded-2xl">
                  <Calendar size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">Horario de Atención</h3>
                  <p className="text-slate-600 font-medium leading-relaxed">
                    Atendemos todos los <span className="text-red-600 font-bold">Sábados, Domingos y Festivos</span> en el Persa Los Morros, Comuna de El Bosque.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 mt-6">
                <div className="bg-slate-50 text-slate-700 p-3 rounded-2xl">
                  <MapPin size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">Visítanos</h3>
                  <p className="text-slate-600">Encuentra los mejores productos en persona y recibe asesoría directa.</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.2} className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=1000" 
                alt="Equipamiento Deportivo" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-white text-xl font-medium">Equipamiento oficial para tu entrenamiento diario.</p>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-red-600 rounded-full blur-[80px] opacity-50 z-[-1]"></div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};

// --- Catalog Section ---
const Catalog = () => {
  const products = [
    { id: 1, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800" },
    { id: 2, image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&q=80&w=800" },
    { id: 3, image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800" },
    { id: 4, image: "https://images.unsplash.com/photo-1515523110800-9415d13b84a8?auto=format&fit=crop&q=80&w=800" },
    { id: 5, image: "https://images.unsplash.com/photo-1518605368461-1e1e38ce713a?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <section id="productos" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-end">
        <FadeIn>
          <span className="text-red-600 font-bold tracking-wider uppercase text-sm mb-2 block">
            Colección Premium
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900">
            Nuestros Productos
          </h2>
        </FadeIn>
        <FadeIn delay={0.2} className="hidden md:block">
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-red-600 font-medium flex items-center gap-1 transition-colors">
            Consultar catálogo completo <ChevronRight size={18} />
          </a>
        </FadeIn>
      </div>

      {/* Horizontal Scroll / Carousel */}
      <div className="pl-6 md:pl-[max(1.5rem,calc((100vw-80rem)/2))]">
        <div className="flex gap-6 overflow-x-auto pb-12 pr-6 scrollbar-hide snap-x">
          {products.map((item, index) => (
            <FadeIn 
              key={item.id} 
              delay={index * 0.1} 
              direction="left"
              className="min-w-[280px] md:min-w-[400px] aspect-[4/5] rounded-3xl overflow-hidden relative group snap-center cursor-pointer shadow-lg shadow-slate-200/50"
            >
              <img 
                src={item.image} 
                alt="Producto Deportivo" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/40 transition-colors duration-500"></div>
              
              {/* Premium Hover Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <a 
                  href={WHATSAPP_LINK} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white/90 backdrop-blur-sm text-slate-900 px-8 py-3 rounded-full font-semibold translate-y-4 group-hover:translate-y-0 transition-all duration-500"
                >
                  Consultar Disponibilidad
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Social & Location Section ---
const SocialLocation = () => {
  return (
    <section id="ubicacion" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Encuéntranos
            </h2>
            <p className="text-slate-400 text-lg mb-10 max-w-md">
              Forma parte de nuestra comunidad. Síguenos en nuestras redes sociales para enterarte de las últimas novedades y visítanos en nuestro punto de venta.
            </p>
            
            <div className="flex gap-4 mb-12">
              <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-red-600 hover:border-red-600 transition-all group">
                <Instagram size={24} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-3xl inline-flex items-start gap-4">
              <MapPin className="text-red-500 flex-shrink-0" size={28} />
              <div>
                <h4 className="font-bold text-lg mb-1">Av. Padre Hurtado 9629-9671</h4>
                <p className="text-slate-400 text-sm">El Bosque<br/>Región Metropolitana</p>
                <p className="text-slate-500 text-xs mt-2 font-mono">-33.548535, -70.667351</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            {/* Map Placeholder or Beautiful abstract graphic representing map */}
            <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden relative bg-slate-800 border border-white/10 group">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000" 
                alt="Mapa Ubicación" 
                className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <a 
                  href="https://maps.app.goo.gl/yGjhrBkY3MYsfoDk6" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white text-slate-900 px-6 py-3 rounded-full font-bold shadow-2xl hover:scale-105 transition-transform flex items-center gap-2"
                >
                  <MapPin size={20} className="text-red-600" />
                  Abrir en Google Maps
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

// --- Footer ---
const Footer = () => {
  return (
    <footer className="bg-slate-950 py-12 border-t border-white/5 text-center">
      <div className="max-w-7xl mx-auto px-6">
        <a href="#" className="text-2xl font-black tracking-tight text-white inline-block mb-6">
          DEPORTES <span className="text-red-600">ROSALES</span>
        </a>
        <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Deportes Rosales. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

// --- Floating WhatsApp Button ---
const FloatingWhatsApp = () => {
  return (
    <motion.a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200, damping: 20 }}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_8px_30px_rgba(37,211,102,0.4)] hover:scale-110 hover:shadow-[0_8px_30px_rgba(37,211,102,0.6)] transition-all group flex items-center justify-center"
      aria-label="Chat en WhatsApp"
    >
      <MessageCircle size={32} />
      {/* Pulse effect */}
      <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-75"></span>
    </motion.a>
  );
};

// --- Main App Component ---
function App() {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-red-600 selection:text-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Catalog />
        <SocialLocation />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
