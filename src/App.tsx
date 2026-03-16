import React, { useState, useEffect, useRef } from 'react';
import { motion, useAnimation, useMotionValue, useTransform, AnimatePresence } from 'motion/react';
import { Settings, Lightbulb, ScanLine, Eye, Power, ArrowRight, RotateCcw, Book, Library, Building2, Compass, Map as MapIcon, Sparkles, User, FlaskConical, Home } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'home' | 'experiments'>('home');

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 font-sans selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-serif text-lg text-zinc-100 tracking-wide">
            Religions<span className="text-amber-400">philosophie</span>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setCurrentTab('home')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${currentTab === 'home' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'}`}
            >
              <Home size={16} /> Home
            </button>
            <button 
              onClick={() => setCurrentTab('experiments')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${currentTab === 'experiments' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'}`}
            >
              <FlaskConical size={16} /> Übungen
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {currentTab === 'home' ? <HomeView /> : <ExperimentsView />}
      </main>

      <footer className="py-8 text-center text-zinc-600 text-sm border-t border-zinc-800/50">
        <p>Minimalistisches Physik-Labor &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

function HomeView() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-24"
    >
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12">
        <h2 className="text-5xl md:text-6xl font-light tracking-tight text-zinc-100">
          Vernunft & Glaube:<br/>
          <span className="font-medium text-amber-400">Die Architektur der Gottesbeweise</span>
        </h2>
        <p className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
          Ein interaktives Labor an der Schnittstelle von Philosophie und Physik. 
          Erforsche das Spannungsfeld zwischen zwingendem Beweis und tiefer Erkenntnis.
        </p>
      </section>

      {/* Modul 1: Das Labor der Begriffe */}
      <section className="space-y-8">
        <div className="space-y-2">
          <h3 className="text-sm font-mono text-blue-400 tracking-widest uppercase">Modul 1</h3>
          <h4 className="text-3xl font-medium text-zinc-100">Das Labor der Begriffe</h4>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 space-y-4">
            <div className="flex items-center gap-3 text-blue-400 mb-6">
              <Settings size={24} />
              <h5 className="text-xl font-medium text-zinc-100">Der Beweis</h5>
            </div>
            <ul className="space-y-3 text-zinc-400">
              <li className="flex items-start gap-2"><ArrowRight size={16} className="mt-1 text-blue-500 shrink-0"/> Domäne: Mathematik, Naturwissenschaften</li>
              <li className="flex items-start gap-2"><ArrowRight size={16} className="mt-1 text-blue-500 shrink-0"/> Charakter: Zwingend, objektiv, messbar</li>
              <li className="flex items-start gap-2"><ArrowRight size={16} className="mt-1 text-blue-500 shrink-0"/> Ziel: Unwiderlegbare Fakten schaffen</li>
            </ul>
            <p className="text-sm text-zinc-500 mt-4 pt-4 border-t border-zinc-800">
              Ein Beweis zwingt den Verstand zur Zustimmung, lässt aber oft das "Warum" offen.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 space-y-4">
            <div className="flex items-center gap-3 text-amber-400 mb-6">
              <Eye size={24} />
              <h5 className="text-xl font-medium text-zinc-100">Die Erkenntnis</h5>
            </div>
            <ul className="space-y-3 text-zinc-400">
              <li className="flex items-start gap-2"><ArrowRight size={16} className="mt-1 text-amber-500 shrink-0"/> Domäne: Philosophie, Beziehungen, Theologie</li>
              <li className="flex items-start gap-2"><ArrowRight size={16} className="mt-1 text-amber-500 shrink-0"/> Charakter: Erschließend, subjektiv verankert, vertrauensbasiert</li>
              <li className="flex items-start gap-2"><ArrowRight size={16} className="mt-1 text-amber-500 shrink-0"/> Ziel: Sinn und Bedeutung verstehen</li>
            </ul>
            <p className="text-sm text-zinc-500 mt-4 pt-4 border-t border-zinc-800">
              Erkenntnis geht über Daten hinaus. Sie erfordert einen Standpunkt und oft auch Vertrauen.
            </p>
          </div>
        </div>
      </section>

      {/* Modul 2: Die Denker-Biografien */}
      <section className="space-y-8">
        <div className="space-y-2">
          <h3 className="text-sm font-mono text-amber-400 tracking-widest uppercase">Modul 2</h3>
          <h4 className="text-3xl font-medium text-zinc-100">Die Architekten</h4>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="relative p-8 rounded-3xl border-2 border-zinc-800 bg-zinc-900/50 overflow-hidden group hover:border-amber-500/50 transition-colors">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Book size={120} />
            </div>
            <div className="relative z-10 space-y-4">
              <h5 className="text-2xl font-serif text-zinc-100">Anselm von Canterbury</h5>
              <p className="text-sm font-mono text-amber-400">1033 – 1109 | Frühscholastik</p>
              <p className="text-zinc-400 leading-relaxed">
                <strong className="text-zinc-300">"Fides quaerens intellectum"</strong> (Glaube, der Einsicht sucht). 
                Anselm lebte in einer klösterlichen Welt. Für ihn war der Glaube der Ausgangspunkt. Er suchte nicht nach Beweisen, um Ungläubige zu überzeugen, sondern um die innere Logik Gottes geistig zu durchdringen.
              </p>
            </div>
          </div>
          <div className="relative p-8 rounded-3xl border-2 border-zinc-800 bg-zinc-900/50 overflow-hidden group hover:border-blue-500/50 transition-colors">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Building2 size={120} />
            </div>
            <div className="relative z-10 space-y-4">
              <h5 className="text-2xl font-serif text-zinc-100">Thomas von Aquin</h5>
              <p className="text-sm font-mono text-blue-400">1225 – 1274 | Hochscholastik</p>
              <p className="text-zinc-400 leading-relaxed">
                <strong className="text-zinc-300">Synthese von Glaube und Vernunft.</strong> 
                Thomas lehrte an den neu gegründeten Universitäten. Konfrontiert mit den wiederentdeckten Schriften des Aristoteles, nutzte er empirische Beobachtungen der Natur, um auf einen Schöpfer rückzuschließen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Modul 3: Die Logik-Maschine */}
      <section className="space-y-8">
        <div className="space-y-2">
          <h3 className="text-sm font-mono text-blue-400 tracking-widest uppercase">Modul 3</h3>
          <h4 className="text-3xl font-medium text-zinc-100">Die Logik-Maschine</h4>
          <p className="text-zinc-400">Wissenschaftliche Analogien für klassische Beweise.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
            <h5 className="text-lg font-medium text-amber-400 mb-2">Die Schwerkraft des Denkens (Anselm)</h5>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Anselms ontologischer Beweis funktioniert wie die Schwerkraft. So wie Schwerkraft eine unsichtbare, aber zwingende Notwendigkeit von Masse ist, ist "Existenz" eine notwendige Eigenschaft des "größtmöglichen gedachten Wesens". Wenn es nur im Kopf existiert, könnte man ein noch größeres denken (eines, das auch real existiert).
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
            <h5 className="text-lg font-medium text-blue-400 mb-2">Der Kausale Stromkreis (Thomas)</h5>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Thomas' Kausalitätsbeweis gleicht einem Stromkreis. Ohne eine Primärquelle (das Kraftwerk / die Erste Ursache) fließt kein Strom durch die Kabel (die mittleren Ursachen) bis zur Lampe (die Wirkung heute). Eine unendliche Kette von Verlängerungskabeln ohne Steckdose bringt kein Licht.
            </p>
          </div>
        </div>
      </section>

      {/* Modul 4: Stimmen der Gegenwart */}
      <section className="space-y-8">
        <div className="space-y-2">
          <h3 className="text-sm font-mono text-amber-400 tracking-widest uppercase">Modul 4</h3>
          <h4 className="text-3xl font-medium text-zinc-100">Stimmen der Gegenwart</h4>
        </div>
        <div className="p-8 rounded-3xl bg-zinc-900/80 border border-zinc-800 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-amber-500 to-blue-500" />
          <div className="space-y-6 pl-4">
            <blockquote className="space-y-2">
              <p className="text-xl text-zinc-300 italic font-serif leading-relaxed">
                "Wir suchen heute nicht mehr nach dem einen mathematisch zwingenden Gottesbeweis. Vielmehr sammeln wir Indizien – wie die Feinabstimmung des Universums oder unsere Sehnsucht nach Sinn. Glaube ist heute weniger das Akzeptieren einer Formel, sondern ein begründetes Vertrauen auf Basis dieser Indizien."
              </p>
              <footer className="text-sm text-zinc-500 font-mono">— Prof. Dr. fikt. Theologe, 2026</footer>
            </blockquote>
          </div>
        </div>
      </section>

    </motion.div>
  );
}

function ExperimentsView() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-32"
    >
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-light text-zinc-100">Interaktive Übungen</h2>
        <p className="text-zinc-400">Wende die Konzepte aus der Theorie praktisch an.</p>
      </div>
      <Game1_Anselm />
      <Game2_Thomas />
      <Game3_Erkenntnis />
      <Game4_Oekosystem />
      <Game5_Kompass />
    </motion.div>
  );
}

// --- GAME 1: Anselm von Canterbury (Die Waage) ---
function Game1_Anselm() {
  const [placedItems, setPlacedItems] = useState<string[]>([]);
  
  const items = [
    { id: 'weisheit', label: 'Weisheit', weight: 2, type: 'thought' },
    { id: 'macht', label: 'Macht', weight: 2, type: 'thought' },
    { id: 'guete', label: 'Güte', weight: 2, type: 'thought' },
    { id: 'existenz', label: 'Existenz in der Wirklichkeit', weight: 25, type: 'reality' },
  ];

  const leftWeight = placedItems.filter(id => items.find(i => i.id === id)?.type === 'thought')
    .reduce((sum, id) => sum + (items.find(i => i.id === id)?.weight || 0), 0);
  
  const rightWeight = placedItems.filter(id => items.find(i => i.id === id)?.type === 'reality')
    .reduce((sum, id) => sum + (items.find(i => i.id === id)?.weight || 0), 0);

  // Calculate rotation (- for left, + for right)
  const rotation = Math.max(-15, Math.min(25, rightWeight - leftWeight));

  const handlePlace = (id: string) => {
    if (!placedItems.includes(id)) {
      setPlacedItems([...placedItems, id]);
    }
  };

  const reset = () => setPlacedItems([]);

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-sm font-mono text-emerald-500 tracking-widest uppercase">Experiment 01</h2>
        <h3 className="text-3xl font-medium text-zinc-100">Das Gewicht der Realität</h3>
        <p className="text-zinc-400 max-w-2xl">
          Anselm von Canterbury: Ein Wesen, das nur im Verstand existiert, ist "leichter" als eines, das auch in der Wirklichkeit existiert. Füge die Eigenschaften hinzu.
        </p>
      </div>

      <div className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex flex-col items-center">
        {/* The Scale */}
        <div className="relative w-full max-w-2xl h-64 flex flex-col items-center justify-end pb-8 mt-12">
          {/* Beam */}
          <motion.div 
            className="w-full h-2 bg-zinc-700 rounded-full relative z-10"
            animate={{ rotate: rotation }}
            transition={{ type: "spring", stiffness: 50, damping: 10 }}
            style={{ originY: 0.5, originX: 0.5 }}
          >
            {/* Left Pan (Thought) */}
            <div className="absolute left-4 top-2 w-32 h-32 border-2 border-dashed border-zinc-600 rounded-xl flex flex-col items-center justify-end p-2 -translate-x-1/2" style={{ transform: `translateX(0) rotate(${-rotation}deg)` }}>
              <span className="absolute -top-8 text-xs font-mono text-zinc-500">Gedanken-Wolke</span>
              <div className="flex flex-wrap gap-1 justify-center">
                {placedItems.filter(id => items.find(i => i.id === id)?.type === 'thought').map(id => (
                  <div key={id} className="px-2 py-1 bg-zinc-800 text-xs rounded text-zinc-300 border border-zinc-700">
                    {items.find(i => i.id === id)?.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Pan (Reality) */}
            <div className="absolute right-4 top-2 w-32 h-32 border-2 border-dashed border-emerald-900/50 bg-emerald-950/20 rounded-xl flex flex-col items-center justify-end p-2" style={{ transform: `translateX(0) rotate(${-rotation}deg)` }}>
              <span className="absolute -top-8 text-xs font-mono text-emerald-600/50">Wirklichkeit</span>
              <div className="flex flex-wrap gap-1 justify-center">
                {placedItems.includes('existenz') && (
                  <div className="px-2 py-3 bg-emerald-600 text-xs font-bold rounded text-zinc-950 shadow-[0_0_15px_rgba(5,150,105,0.5)]">
                    Existenz
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Pivot */}
          <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[40px] border-b-zinc-600 relative -mt-2 z-0" />
          <div className="w-32 h-2 bg-zinc-800 rounded-full mt-1" />
        </div>

        {/* Controls */}
        <div className="w-full max-w-2xl mt-12 grid grid-cols-2 gap-8">
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-zinc-500 uppercase">Ideen (Klicken zum Hinzufügen)</h4>
            <div className="flex flex-wrap gap-2">
              {items.filter(i => i.type === 'thought').map(item => (
                <button
                  key={item.id}
                  onClick={() => handlePlace(item.id)}
                  disabled={placedItems.includes(item.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    placedItems.includes(item.id) 
                      ? 'bg-zinc-800/50 text-zinc-600 cursor-not-allowed border border-zinc-800' 
                      : 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700 border border-zinc-700 hover:border-zinc-500'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-emerald-500 uppercase">Der finale Stein</h4>
            <button
              onClick={() => handlePlace('existenz')}
              disabled={placedItems.includes('existenz')}
              className={`w-full px-4 py-4 rounded-lg text-sm font-bold transition-all ${
                placedItems.includes('existenz')
                  ? 'bg-emerald-900/20 text-emerald-800 cursor-not-allowed border border-emerald-900/30'
                  : 'bg-emerald-500 text-zinc-950 hover:bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)]'
              }`}
            >
              Existenz in der Wirklichkeit
            </button>
          </div>
        </div>

        {placedItems.length > 0 && (
          <button onClick={reset} className="mt-8 flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-300 transition-colors">
            <RotateCcw size={14} /> Experiment zurücksetzen
          </button>
        )}
      </div>
    </section>
  );
}

// --- GAME 2: Thomas von Aquin (Der Erste Impuls) ---
function Game2_Thomas() {
  const [isPowered, setIsPowered] = useState(false);
  const [attemptedSpin, setAttemptedSpin] = useState(false);

  const handleManualSpin = () => {
    if (!isPowered) {
      setAttemptedSpin(true);
      setTimeout(() => setAttemptedSpin(false), 500);
    }
  };

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-sm font-mono text-amber-500 tracking-widest uppercase">Experiment 02</h2>
        <h3 className="text-3xl font-medium text-zinc-100">Der Erste Impuls</h3>
        <p className="text-zinc-400 max-w-2xl">
          Thomas von Aquin: Die Kausalitätskette. Nichts bewegt sich von selbst. Versuche die Zahnräder zu drehen. Finde dann die "Erste Ursache", die selbst unbewegt bleibt.
        </p>
      </div>

      <div className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 overflow-hidden relative">
        <div className="flex items-center justify-between max-w-4xl mx-auto py-12 relative">
          
          {/* The Golden Lever (First Cause) */}
          <div className="relative z-20 flex flex-col items-center gap-4">
            <div className="text-xs font-mono text-amber-500 mb-2">Erste Ursache</div>
            <button 
              onClick={() => setIsPowered(!isPowered)}
              className="relative w-16 h-32 bg-zinc-950 border border-zinc-800 rounded-xl flex justify-center p-2 shadow-inner"
            >
              <motion.div 
                className="w-8 h-20 bg-gradient-to-b from-amber-300 to-amber-600 rounded-lg shadow-[0_0_15px_rgba(245,158,11,0.5)] cursor-pointer origin-bottom"
                animate={{ rotateX: isPowered ? 180 : 0, y: isPowered ? 10 : 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
              />
            </button>
          </div>

          {/* Connection Line */}
          <div className="absolute left-24 right-24 h-1 bg-zinc-800 top-1/2 -translate-y-1/2 z-0" />

          {/* The Gears (Middle Causes) */}
          <div className="flex gap-2 z-10" onClick={handleManualSpin}>
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={i}
                animate={
                  isPowered 
                    ? { rotate: i % 2 === 0 ? 360 : -360 } 
                    : attemptedSpin 
                      ? { rotate: i % 2 === 0 ? [0, 15, 0] : [0, -15, 0] } 
                      : { rotate: 0 }
                }
                transition={
                  isPowered 
                    ? { duration: 4, repeat: Infinity, ease: "linear" }
                    : { duration: 0.5, type: "spring" }
                }
                className={`text-zinc-700 ${attemptedSpin && !isPowered ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                style={{ marginLeft: i > 0 ? '-12px' : '0' }}
              >
                <Settings size={80} strokeWidth={1} className={isPowered ? 'text-zinc-500' : ''} />
              </motion.div>
            ))}
          </div>

          {/* The Lightbulb (Effect) */}
          <div className="relative z-20 flex flex-col items-center gap-4">
            <div className="text-xs font-mono text-zinc-500 mb-2">Wirkung (Die Welt)</div>
            <motion.div
              animate={{ 
                color: isPowered ? '#fcd34d' : '#3f3f46',
                filter: isPowered ? 'drop-shadow(0 0 20px rgba(252, 211, 77, 0.8))' : 'drop-shadow(0 0 0px rgba(0,0,0,0))'
              }}
              transition={{ duration: 0.5, delay: isPowered ? 0.5 : 0 }}
            >
              <Lightbulb size={64} strokeWidth={1.5} />
            </motion.div>
          </div>
        </div>

        {/* Feedback Message */}
        <div className="text-center h-8 mt-4">
          <AnimatePresence mode="wait">
            {attemptedSpin && !isPowered && (
              <motion.p 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-sm text-red-400 font-mono"
              >
                Fehler: Ein Rad kann sich nicht selbst bewegen. Es braucht einen ersten Impuls.
              </motion.p>
            )}
            {isPowered && (
              <motion.p 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-amber-400 font-mono"
              >
                Der Strom fließt. Die erste Ursache bewegt alles andere.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

// --- GAME 3: Beweis vs. Erkenntnis (Scanner vs Linse) ---
function Game3_Erkenntnis() {
  const [clarity, setClarity] = useState(0);
  const [isScanning, setIsScanning] = useState(false);

  // Generate random hex codes for the scanner
  const generateData = () => Array.from({length: 12}).map(() => Math.floor(Math.random()*16777215).toString(16).padStart(6, '0').toUpperCase());
  const [scanData, setScanData] = useState(generateData());

  useEffect(() => {
    if (isScanning) {
      const interval = setInterval(() => setScanData(generateData()), 200);
      return () => clearInterval(interval);
    }
  }, [isScanning]);

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-sm font-mono text-blue-500 tracking-widest uppercase">Experiment 03</h2>
        <h3 className="text-3xl font-medium text-zinc-100">Scanner vs. Erkenntnis-Linse</h3>
        <p className="text-zinc-400 max-w-2xl">
          Der Unterschied zwischen Daten (Beweis) und Verstehen (Erkenntnis/Glaube). Nutze den Scanner für Rohdaten oder den Schieberegler für echte Einsicht.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Image Container */}
        <div className="relative aspect-video rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800">
          {/* The Image */}
          <img 
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800&h=600" 
            alt="Landscape"
            className="w-full h-full object-cover"
            style={{ 
              filter: `blur(${15 - (clarity / 100) * 15}px) grayscale(${100 - clarity}%)`,
              transform: `scale(${1 + (100 - clarity) / 500})`
            }}
            referrerPolicy="no-referrer"
          />

          {/* Scanner Overlay */}
          <AnimatePresence>
            {isScanning && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-zinc-950/80 font-mono text-xs text-green-400 p-4 overflow-hidden"
              >
                <motion.div 
                  className="absolute left-0 right-0 h-0.5 bg-green-500 shadow-[0_0_10px_#22c55e]"
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
                <div className="relative z-10 grid grid-cols-3 gap-2 opacity-70">
                  {scanData.map((hex, i) => (
                    <div key={i}>
                      <span className="text-zinc-500">PX_{i}:</span> #{hex}
                    </div>
                  ))}
                  <div className="col-span-3 mt-4 text-green-300">
                    {'>'} ANALYSE LÄUFT...<br/>
                    {'>'} CHEMISCHE ZUSAMMENSETZUNG: KORREKT<br/>
                    {'>'} PIXEL-DICHTE: OPTIMAL<br/>
                    {'>'} BEDEUTUNG: <span className="text-red-400">UNBEKANNT</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex flex-col justify-center space-y-12 p-6">
          
          {/* Interaction A: Scanner */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-zinc-100">
              <ScanLine className="text-blue-500" />
              <h4 className="font-medium">Interaktion A: Der Beweis-Scanner</h4>
            </div>
            <p className="text-sm text-zinc-500">
              Sammelt korrekte, objektive Daten. Liefert Fakten, aber kein Gesamtbild.
            </p>
            <button
              onMouseDown={() => setIsScanning(true)}
              onMouseUp={() => setIsScanning(false)}
              onMouseLeave={() => setIsScanning(false)}
              onTouchStart={() => setIsScanning(true)}
              onTouchEnd={() => setIsScanning(false)}
              className="w-full py-3 rounded-lg bg-zinc-900 border border-zinc-700 hover:border-blue-500 text-zinc-300 font-mono text-sm transition-colors flex items-center justify-center gap-2"
            >
              <ScanLine size={16} /> {isScanning ? 'Scannen...' : 'Scanner gedrückt halten'}
            </button>
          </div>

          <div className="h-px w-full bg-zinc-800" />

          {/* Interaction B: Lens */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-zinc-100">
              <Eye className="text-emerald-500" />
              <h4 className="font-medium">Interaktion B: Die Erkenntnis-Linse</h4>
            </div>
            <p className="text-sm text-zinc-500">
              Vertrauen und Einsicht schärfen das Bild. Plötzlich ergibt das Ganze einen Sinn.
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono text-zinc-500">
                <span>Daten-Chaos</span>
                <span className="text-emerald-500">Klarheit ({clarity}%)</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={clarity}
                onChange={(e) => setClarity(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// --- GAME 4: Das Denk-Ökosystem (Anselm vs. Thomas) ---
function Game4_Oekosystem() {
  const [placements, setPlacements] = useState<Record<string, 'anselm' | 'thomas' | null>>({
    kloster: null,
    gebet: null,
    aristoteles: null,
    uni: null
  });
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const items = [
    { id: 'kloster', label: 'Klosterstille', icon: Library, target: 'anselm' },
    { id: 'gebet', label: 'Gebet', icon: Sparkles, target: 'anselm' },
    { id: 'aristoteles', label: 'Aristoteles-Schriften', icon: Book, target: 'thomas' },
    { id: 'uni', label: 'Universität / Marktplatz', icon: Building2, target: 'thomas' },
  ];

  const handlePlace = (target: 'anselm' | 'thomas') => {
    if (selectedItem) {
      setPlacements(prev => ({ ...prev, [selectedItem]: target }));
      setSelectedItem(null);
    }
  };

  const anselmComplete = placements.kloster === 'anselm' && placements.gebet === 'anselm';
  const thomasComplete = placements.aristoteles === 'thomas' && placements.uni === 'thomas';

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-sm font-mono text-purple-500 tracking-widest uppercase">Experiment 03</h2>
        <h3 className="text-3xl font-medium text-zinc-100">Das Denk-Ökosystem</h3>
        <p className="text-zinc-400 max-w-2xl">
          Ideen entstehen nicht im Vakuum. Wähle einen Baustein und weise ihn dem passenden Denker zu, um seinen Denkweg freizuschalten.
        </p>
      </div>

      <div className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex flex-col items-center gap-8">
        
        {/* Items to select */}
        <div className="flex flex-wrap justify-center gap-4 min-h-[50px]">
          {items.map(item => {
            if (placements[item.id]) return null;
            const Icon = item.icon;
            const isSelected = selectedItem === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedItem(isSelected ? null : item.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all ${
                  isSelected 
                    ? 'bg-purple-500/20 border-purple-500 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.3)]' 
                    : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200'
                }`}
              >
                <Icon size={18} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* The Thinkers */}
        <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
          
          {/* Anselm */}
          <div 
            onClick={() => handlePlace('anselm')}
            className={`relative p-8 rounded-3xl border-2 transition-all cursor-pointer overflow-hidden ${
              selectedItem ? 'border-purple-500/50 hover:border-purple-400 bg-purple-950/10' : 'border-zinc-800 bg-zinc-900/50'
            } ${anselmComplete ? 'border-amber-500/50 bg-amber-950/10' : ''}`}
          >
            {/* Background Effects */}
            <AnimatePresence>
              {anselmComplete && (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-b from-amber-500/10 to-transparent pointer-events-none"
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-full bg-amber-400/10 blur-2xl transform -skew-x-12" />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative z-10 flex flex-col items-center text-center gap-4">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center border-2 ${anselmComplete ? 'border-amber-500 text-amber-400 bg-amber-950/50' : 'border-zinc-700 text-zinc-500 bg-zinc-800'}`}>
                <User size={32} />
              </div>
              <div>
                <h4 className="text-xl font-serif text-zinc-200">Anselm</h4>
                <p className="text-xs text-zinc-500 font-mono mt-1">1033 – 1109</p>
              </div>

              {/* Placed Items */}
              <div className="flex flex-wrap justify-center gap-2 mt-4 min-h-[40px]">
                {items.filter(i => placements[i.id] === 'anselm').map(item => (
                  <div key={item.id} className="text-xs px-2 py-1 rounded bg-zinc-800 text-zinc-400 border border-zinc-700 flex items-center gap-1">
                    <item.icon size={12} /> {item.label}
                  </div>
                ))}
              </div>

              {/* Unlocked Info */}
              <AnimatePresence>
                {anselmComplete && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="mt-4 p-4 rounded-xl bg-amber-950/40 border border-amber-900/50 text-amber-200/90 text-sm"
                  >
                    <strong className="block text-amber-400 mb-1">Glaube sucht Einsicht</strong>
                    Anselm dachte als Mönch für Gläubige. In der Stille des Klosters suchte er nach logischer Bestätigung für das, was er bereits glaubte.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Thomas */}
          <div 
            onClick={() => handlePlace('thomas')}
            className={`relative p-8 rounded-3xl border-2 transition-all cursor-pointer overflow-hidden ${
              selectedItem ? 'border-purple-500/50 hover:border-purple-400 bg-purple-950/10' : 'border-zinc-800 bg-zinc-900/50'
            } ${thomasComplete ? 'border-blue-500/50 bg-blue-950/10' : ''}`}
          >
            {/* Background Effects */}
            <AnimatePresence>
              {thomasComplete && (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="absolute inset-0 pointer-events-none overflow-hidden"
                >
                  <motion.div 
                    animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -right-10 -bottom-10 text-blue-500/10"
                  >
                    <Settings size={160} />
                  </motion.div>
                  <motion.div 
                    animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute right-20 bottom-10 text-blue-500/10"
                  >
                    <Settings size={100} />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative z-10 flex flex-col items-center text-center gap-4">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center border-2 ${thomasComplete ? 'border-blue-500 text-blue-400 bg-blue-950/50' : 'border-zinc-700 text-zinc-500 bg-zinc-800'}`}>
                <User size={32} />
              </div>
              <div>
                <h4 className="text-xl font-serif text-zinc-200">Thomas</h4>
                <p className="text-xs text-zinc-500 font-mono mt-1">1225 – 1274</p>
              </div>

              {/* Placed Items */}
              <div className="flex flex-wrap justify-center gap-2 mt-4 min-h-[40px]">
                {items.filter(i => placements[i.id] === 'thomas').map(item => (
                  <div key={item.id} className="text-xs px-2 py-1 rounded bg-zinc-800 text-zinc-400 border border-zinc-700 flex items-center gap-1">
                    <item.icon size={12} /> {item.label}
                  </div>
                ))}
              </div>

              {/* Unlocked Info */}
              <AnimatePresence>
                {thomasComplete && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="mt-4 p-4 rounded-xl bg-blue-950/40 border border-blue-900/50 text-blue-200/90 text-sm"
                  >
                    <strong className="block text-blue-400 mb-1">Synthese von Vernunft & Offenbarung</strong>
                    Thomas stand im Austausch mit der antiken Wissenschaft (Aristoteles) an den neuen Universitäten. Er versöhnte Glaube und empirische Beobachtung.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

        {Object.values(placements).some(v => v !== null) && (
          <button onClick={() => setPlacements({kloster: null, gebet: null, aristoteles: null, uni: null})} className="mt-4 flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-300 transition-colors">
            <RotateCcw size={14} /> Labor zurücksetzen
          </button>
        )}
      </div>
    </section>
  );
}

// --- GAME 5: Der Argument-Kompass (Moderne Theologie) ---
function Game5_Kompass() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [centerPos, setCenterPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setCenterPos({ x: rect.width / 2, y: rect.height / 2 });
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  // Calculate angle from center to mouse
  const dx = mousePos.x - centerPos.x;
  const dy = mousePos.y - centerPos.y;
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);

  const needles = [
    { id: 1, label: 'Feinabstimmung des Universums', color: 'bg-rose-500', offset: 0 },
    { id: 2, label: 'Moralisches Gewissen', color: 'bg-amber-500', offset: 15 },
    { id: 3, label: 'Sinnsuche', color: 'bg-emerald-500', offset: -15 },
    { id: 4, label: 'Schönheit der Natur', color: 'bg-blue-500', offset: 30 },
  ];

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-sm font-mono text-rose-500 tracking-widest uppercase">Experiment 04</h2>
        <h3 className="text-3xl font-medium text-zinc-100">Der Argument-Kompass</h3>
        <p className="text-zinc-400 max-w-2xl">
          Moderne Theologie: Ein Gottesbeweis heute ist kein mathematisches "Muss", sondern ein Wegweiser. Bewege den Cursor über die Karte.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* The Map / Interaction Area */}
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="relative h-[400px] rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden cursor-crosshair flex items-center justify-center"
        >
          {/* Background Map Pattern */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
          
          <div className="absolute top-4 left-4 text-xs font-mono text-zinc-500 flex items-center gap-2">
            <MapIcon size={14} /> Weltkarte des Lebens
          </div>

          {/* The Compass */}
          <div className="relative w-48 h-48 rounded-full border-4 border-zinc-800 bg-zinc-950 flex items-center justify-center shadow-2xl z-10">
            <div className="absolute inset-2 rounded-full border border-zinc-800/50" />
            <div className="w-4 h-4 rounded-full bg-zinc-700 z-20" />
            
            {/* Needles */}
            {needles.map((needle, i) => {
              // Add some slight variation to each needle so they don't perfectly align, but point generally in the same direction
              const needleAngle = angle + needle.offset;
              return (
                <motion.div
                  key={needle.id}
                  className="absolute w-full h-full flex items-center justify-end py-24"
                  animate={{ rotate: needleAngle }}
                  transition={{ type: "spring", stiffness: 50, damping: 10 + i * 2 }}
                >
                  <div className={`w-1/2 h-1 ${needle.color} rounded-full origin-left relative`}>
                    <div className={`absolute -right-1 top-1/2 -translate-y-1/2 w-3 h-3 ${needle.color} rounded-full`} />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Magnetic Field Indicator (Mouse) */}
          <motion.div 
            className="absolute w-32 h-32 rounded-full border border-rose-500/30 bg-rose-500/5 pointer-events-none blur-md"
            animate={{ x: mousePos.x - 64, y: mousePos.y - 64 }}
            transition={{ type: "tween", ease: "linear", duration: 0.1 }}
          />
        </div>

        {/* Explanation */}
        <div className="flex flex-col justify-center space-y-8 p-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-zinc-100">
              <Compass className="text-rose-500" />
              <h4 className="font-medium">Die Indizien (Nadeln)</h4>
            </div>
            <ul className="space-y-3">
              {needles.map(needle => (
                <li key={needle.id} className="flex items-center gap-3 text-sm text-zinc-400">
                  <span className={`w-3 h-3 rounded-full ${needle.color}`} />
                  {needle.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 relative">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-rose-500 rounded-l-xl" />
            <p className="text-sm text-zinc-300 leading-relaxed">
              <span className="font-bold text-rose-400">Das Magnetfeld:</span> So wie man das Magnetfeld der Erde nicht sehen kann, aber der Kompass darauf reagiert, zeigen diese Argumente in eine Richtung.
              <br/><br/>
              Ein heutiger Theologe sagt: <em className="text-zinc-400">"Ich habe keinen Beweis wie in der Chemie, aber ich habe viele Indizien, die alle in die gleiche Richtung zeigen."</em>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

