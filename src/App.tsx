/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ArrowRight, 
  BrainCircuit, 
  TrendingUp, 
  ShieldCheck, 
  Users, 
  ChevronRight,
  Sparkles,
  Zap,
  Phone,
  Layout,
  MessageCircle,
  Stethoscope
} from "lucide-react";
import { useState, ReactNode, useEffect } from "react";

// --- Components ---

const Navbar = () => (
  <nav className="relative z-50 flex items-center justify-between px-8 py-10 max-w-7xl mx-auto">
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(9,127,255,0.4)]">
        <Stethoscope className="text-white w-6 h-6" />
      </div>
      <span className="font-black text-2xl tracking-tighter">Denti<span className="text-brand-blue">Scale</span></span>
    </div>
    <div className="hidden lg:flex items-center gap-8 text-sm font-bold uppercase tracking-wide text-gray-500">
      <motion.a whileHover={{ color: "#000", x: 2 }} href="#solutions" className="transition-colors">Lösungen</motion.a>
      <motion.a whileHover={{ color: "#000", x: 2 }} href="#work" className="transition-colors">Referenzen</motion.a>
      <motion.a whileHover={{ color: "#000", x: 2 }} href="#pricing" className="transition-colors">Preise</motion.a>
      <motion.a whileHover={{ color: "#000", x: 2 }} href="#faq" className="transition-colors">FAQ</motion.a>
    </div>
    <div className="flex items-center gap-4">
      <motion.a 
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        href="#book" 
        className="hidden sm:flex button-outline py-2 px-5 text-sm gap-2"
      >
        <Phone className="w-4 h-4" /> Rückruf buchen
      </motion.a>
      <motion.button 
        whileHover={{ scale: 1.05, brightness: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="button-filled py-2 px-6 text-sm"
      >
        Jetzt starten
      </motion.button>
    </div>
  </nav>
);

const ServicePill = ({ text }: { text: string }) => (
  <div className="px-5 py-2 rounded-full border border-black/10 bg-white text-sm font-bold text-black whitespace-nowrap shadow-sm">
    {text}
  </div>
);

const HIWCard = ({ header, description, children, delay = 0 }: { header: string, description: string, children?: ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.05)" }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
    className="relative p-10 rounded-2xl bg-gray-50 overflow-hidden min-h-[400px] flex flex-col justify-between transition-shadow duration-300"
  >
    <div className="relative z-10">
      <h3 className="text-3xl font-black mb-4">{header}</h3>
      <p className="text-gray-500 text-lg leading-relaxed max-w-[280px]">{description}</p>
    </div>
    <div className="mt-8">
      {children}
    </div>
  </motion.div>
);

const TestimonialCard = ({ quote, author, role, delay = 0 }: { quote: string, author: string, role: string, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
    className="p-10 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col justify-between transition-all duration-300"
  >
    <div className="mb-8">
      <div className="flex gap-1 mb-6 text-brand-blue">
        {[...Array(5)].map((_, i) => (
          <Sparkles key={i} className="w-4 h-4 fill-current" />
        ))}
      </div>
      <p className="text-xl font-bold leading-relaxed">"{quote}"</p>
    </div>
    <div>
      <div className="font-black text-lg">{author}</div>
      <div className="text-gray-500 font-bold text-sm uppercase tracking-widest mt-1">{role}</div>
    </div>
  </motion.div>
);

export default function App() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    // Check if the custom element is already defined to prevent errors
    if (customElements.get("elevenlabs-convai")) {
      return;
    }

    // Check if the script is already in the document
    const existingScript = document.querySelector('script[src="https://unpkg.com/@elevenlabs/convai-widget-embed"]');
    if (existingScript) return;

    const script = document.createElement("script");
    script.src = "https://unpkg.com/@elevenlabs/convai-widget-embed";
    script.async = true;
    script.type = "text/javascript";
    script.crossOrigin = "anonymous";
    document.body.appendChild(script);
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative px-4 pt-12 pb-24 md:pb-40 border-b border-gray-100 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-brand-blue/5 blur-[120px] rounded-full -z-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            {/* Hero Left */}
            <div className="flex-1">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="mb-8"
              >
                <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8">
                  KI-gestütztes Wachstum <br />
                  für <span className="text-italics text-brand-blue">jeden</span> Zahnarzt
                </h1>
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                  className="text-xl md:text-2xl text-gray-400 font-bold max-w-xl"
                >
                  Ein klinisches Abonnement zur Automatisierung Ihres Wachstums. 
                  <span className="text-black ml-2 underline decoration-brand-blue underline-offset-4">Jederzeit pausieren oder kündigen.</span>
                </motion.p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex flex-wrap gap-4"
              >
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="button-filled text-lg px-10 py-5"
                >
                  Preise ansehen
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="button-outline text-lg px-8 py-5 gap-3"
                >
                  <Phone className="w-5 h-5" /> Rückruf buchen
                </motion.button>
              </motion.div>

              <div className="mt-20 flex items-center gap-12 opacity-40 grayscale pointer-events-none overflow-hidden footer-logos">
                <span className="text-xl font-black italic">DentiCenter</span>
                <span className="text-xl font-black italic">OralCare</span>
                <span className="text-xl font-black italic">SmileGenie</span>
                <span className="text-xl font-black italic">BrightPath</span>
              </div>
            </div>

            {/* Hero Right / Member Card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="w-full lg:w-[450px]"
            >
              <div className="relative p-12 bg-black rounded-[40px] text-white overflow-hidden group shadow-2xl">
                <div className="absolute top-0 right-0 p-6">
                  <div className="bg-white/10 backdrop-blur-md rounded-full px-4 py-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                    <Sparkles className="w-3 h-3 text-brand-blue fill-brand-blue" />
                    Heute starten
                  </div>
                </div>
                
                <h2 className="text-5xl font-black mb-2 mt-8">Werden Sie</h2>
                <h2 className="text-5xl font-black mb-6 text-brand-blue">DentiScale-Mitglied</h2>
                <p className="text-gray-400 text-lg font-bold mb-10 leading-snug">
                  Ein klinisches Abo, um <span className="text-white">Ihren Markt zu dominieren</span>.
                </p>
                
                <button className="w-full py-5 bg-brand-blue text-white font-black text-xl rounded-xl hover:brightness-110 shadow-[0_0_20px_rgba(9,127,255,0.3)] transition-all mb-4">
                  Preise ansehen
                </button>
                
                <div className="mt-10 flex items-center justify-between group/call cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                      <Phone className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">15-minütiges Kennenlernen</div>
                      <div className="text-brand-blue text-xs font-black uppercase tracking-widest mt-1">Jetzt planen</div>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-500 group-hover/call:translate-x-1 transition-transform" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-brand-blue/20 to-transparent pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative py-24 md:py-40 bg-white border-b border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mb-24"
          >
            <h2 className="text-5xl md:text-6xl font-black leading-[0.95] tracking-tighter">
              So hätte Praxiswachstum <br />
              <span className="text-italics text-brand-blue">schon immer</span> laufen sollen <br />
              – von <span className="text-italics text-brand-blue">Anfang</span> an.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <HIWCard 
              header="Abonnieren" 
              description="Wählen Sie einen Plan & fordern Sie beliebig viele Skalierungssysteme an."
              delay={0}
            >
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl" />
              <Zap className="w-20 h-20 text-brand-blue drop-shadow-[0_0_15px_rgba(9,127,255,0.4)]" />
            </HIWCard>

            <HIWCard 
              header="Automatisieren" 
              description="Nutzen Sie alles – von KI-Qualifier-Bots bis hin zur 24/7 Web-Terminplanung."
              delay={0.1}
            >
               <div className="flex flex-wrap gap-2 py-4">
                <ServicePill text="Mobile Apps" />
                <ServicePill text="Termin-Bots" />
                <ServicePill text="SEO-Engine" />
                <ServicePill text="Social Media" />
                <ServicePill text="Abrechnungs-KI" />
               </div>
            </HIWCard>

            <HIWCard 
              header="Beschleunigen" 
              description="Erhalten Sie Ihre System-Implementierungen im Durchschnitt innerhalb von zwei Werktagen."
              delay={0.2}
            >
              <motion.div 
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-32 bg-white border-2 border-black rounded-xl shadow-xl flex items-center justify-center"
              >
                <div className="text-2xl font-black">Klinischer Erfolg</div>
              </motion.div>
            </HIWCard>
          </div>
        </div>
      </section>

      {/* Services Context */}
      <section id="solutions" className="relative py-24 md:py-40 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto mb-32">
            <p className="text-2xl md:text-3xl font-bold leading-relaxed">
              DentiScale startete 2023 und <span className="text-italics">revolutionierte</span> die Branche. 
              Wir stellen keine externen Designer ein – wir entwickeln <span className="text-brand-blue">eigenen KI-Engines</span>, 
              die einem exklusiven Kreis von Zahnärzten Spitzenqualität liefern.
            </p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="mb-20"
          >
            <div className="text-sm font-black uppercase tracking-widest text-gray-400 mb-6 font-sans">Ihre Vorteile</div>
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.85]">
              Es ist <span className="text-italics">“nie wieder zurück”</span> <br /> besser.
            </h2>
            <p className="text-xl md:text-2xl text-gray-500 mt-12 max-w-2xl mx-auto font-bold">
              DentiScale ersetzt unzuverlässige Freelancer und teure Agenturen durch eine feste monatliche Gebühr.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              { icon: Layout, title: "Design Board", desc: "Verwalten Sie Ihre Pipeline via Trello." },
              { icon: Zap, title: "Monatlicher Fixpreis", desc: "Keine Überraschungen, feste Gebühr." },
              { icon: TrendingUp, title: "Schnelle Lieferung", desc: "48 Stunden durchschnittliche Bearbeitungszeit." },
              { icon: Sparkles, title: "Top Qualität", desc: "Senior Clinical Engineering." },
              { icon: ShieldCheck, title: "Flexibel & Skalierbar", desc: "Jederzeit pausieren oder kündigen." },
              { icon: BrainCircuit, title: "Einzigartig", desc: "100% maßgeschneiderte KI-Systeme." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-left p-2 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <motion.div 
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className="w-12 h-12 bg-brand-blue/10 rounded-xl flex items-center justify-center mb-6"
                >
                  <item.icon className="w-6 h-6 text-brand-blue" />
                </motion.div>
                <h4 className="font-black text-lg mb-2">{item.title}</h4>
                <p className="text-sm text-gray-500 font-bold">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="work" className="relative py-24 md:py-40 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-8">
              Was unsere <span className="text-italics text-brand-blue">Partner</span> sagen.
            </h2>
            <p className="text-xl text-gray-500 font-bold max-w-2xl mx-auto">
              Echte Ergebnisse von echten Praxen, die den Schritt in die digitale Zukunft gewagt haben.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard 
              quote="DentiScale hat unsere Praxis komplett verändert. Wir haben jetzt 30% mehr Patienten ohne zusätzliche Werbung."
              author="Dr. Michael Bauer"
              role="Inhaber, Zahnzentrum Süd"
              delay={0}
            />
            <TestimonialCard 
              quote="Die KI-Bots übernehmen die komplette Terminplanung. Mein Team kann sich endlich wieder auf die Patienten konzentrieren."
              author="Dr. Julia Schmidt"
              role="Kieferorthopädin, Smile Design"
              delay={0.1}
            />
            <TestimonialCard 
              quote="Endlich eine Agentur, die versteht, wie Zahnärzte ticken. Die Ergebnisse sprechen für sich – messbares Wachstum ab Monat 1."
              author="Dr. Thomas Weber"
              role="Implantologe, WebDent"
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative py-24 md:py-40 bg-white border-gray-100 border-b">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9]">
              <span className="text-italics">Häufig</span> <br /> gestellte Fragen.
            </h2>
          </motion.div>
          <div className="flex-[1.5]">
            <div className="space-y-4">
              {[
                { q: "Wie schnell erhalte ich meine Systeme?", a: "Im Durchschnitt werden die meisten Anfragen in nur zwei Werktagen oder weniger abgeschlossen. Komplexe KI-Integrationen können etwas länger dauern." },
                { q: "Wer sind die Ingenieure?", a: "DentiScale ist eine exklusive Boutique. Sie arbeiten direkt mit erfahrenen KI-Ingenieuren und klinischen Wachstumsstrategen zusammen." },
                { q: "Wie funktioniert die Pausenfunktion?", a: "Die Abrechnungszyklen basieren auf einem Zeitraum von 31 Tagen. Wenn Sie den Service 20 Tage lang nutzen und dann pausieren, verbleiben Ihnen 11 Servicetage, die Sie jederzeit in der Zukunft nutzen können." },
                { q: "Was, wenn ich nur eine einzige Anfrage habe?", a: "Das ist kein Problem. Sie können Ihr Abonnement pausieren, sobald Ihre Anfrage erfüllt ist, und zurückkehren, wenn Sie weiteren Bedarf haben." }
              ].map((faq, i) => (
                <div 
                  key={i} 
                  className="border-b border-gray-100 py-8 cursor-pointer group"
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h4 className="text-2xl font-black group-hover:text-brand-blue transition-colors leading-tight">
                      {faq.q}
                    </h4>
                    <ChevronRight className={`w-6 h-6 transition-transform ${activeFaq === i ? 'rotate-90' : ''}`} />
                  </div>
                  {activeFaq === i && (
                    <motion.p 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-6 text-gray-500 text-lg font-bold leading-relaxed"
                    >
                      {faq.a}
                    </motion.p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer / CTA */}
      <footer id="book" className="relative py-40 bg-black text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-blue/10 blur-[150px] rounded-full -mr-32 -mt-32" />
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-20 items-start">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex-1"
            >
              <div className="flex items-center gap-2 mb-12">
                <div className="w-8 h-8 bg-brand-blue rounded flex items-center justify-center shadow-[0_0_10px_rgba(9,127,255,0.4)]">
                  <Stethoscope className="text-white w-5 h-5" />
                </div>
                <span className="font-black text-xl tracking-tighter">Denti<span className="text-brand-blue">Scale</span></span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-8">
                Finden Sie heraus, ob DentiScale <br /> zu Ihnen passt <br />
                <span className="text-italics text-brand-blue">(Spoiler: Ja, tut es).</span>
              </h2>
              <p className="text-xl text-gray-400 font-bold max-w-lg mb-12">
                Planen Sie ein kurzes, 15-minütiges Gespräch durch DentiScale.
              </p>
              
              <div className="flex flex-wrap gap-8 text-xs font-black uppercase tracking-widest text-gray-500">
                <a href="#" className="hover:text-white transition-colors">Nutzungsbedingungen</a>
                <a href="#" className="hover:text-white transition-colors">Datenschutz</a>
              </div>
            </motion.div>

            <div className="w-full lg:w-[500px] bg-white text-black p-12 rounded-[40px] shadow-2xl relative">
              <div className="text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Phone className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-black mb-4">15-minütiges Kennenlernen</h3>
                <p className="text-gray-500 font-bold mb-10">Lieber per E-Mail? <span className="text-black">hello@dentiscale.ai</span></p>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="button-filled w-full py-5 text-xl font-black rounded-2xl flex items-center justify-center gap-3 active:scale-95"
                >
                  Jetzt planen <ArrowRight className="w-6 h-6" />
                </motion.button>
              </div>
            </div>
          </div>
          
          <div className="mt-40 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs font-bold text-gray-500 uppercase tracking-widest">
            <div>Hauptsitz in Phoenix, Arizona</div>
            <div className="mt-4 md:mt-0">© {new Date().getFullYear()} DentiScale AI.</div>
          </div>
        </div>
      </footer>

      {/* ElevenLabs Chatbot */}
      {/* @ts-ignore */}
      <elevenlabs-convai agent-id="agent_4801kq03mz8aerzrhyr0skcgkr7s"></elevenlabs-convai>
    </div>
  );
}
