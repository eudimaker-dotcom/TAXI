import React, { useState, useEffect } from 'react';
import { Search, MapPin, Wallet, ArrowRightLeft, CreditCard, Flame, Sparkles, Navigation, Plus, QrCode, Bell, Gift, ChevronRight } from 'lucide-react';
import { HUBS, TRANSIT_ROUTES } from '../data';
import { Transaction } from '../types';

interface DashboardProps {
  onPlanTrip: (from: string, to: string) => void;
  balance: number;
  recentTransactions: Transaction[];
  onOpenWalletTab: () => void;
  onOpenSelector: (view: 'wallet' | 'signals' | 'chat') => void;
  onSelectTransaction: (t: Transaction) => void;
}

const AD_SLIDES = [
  {
    id: 1,
    title: "15% de Desconto! ⚡",
    subtitle: "Na sua primeira viagem de chapa",
    description: "Planeie pelo app, pague via carteira digital e economize na hora.",
    gradient: "from-blue-600 via-indigo-600 to-indigo-800 shadow-blue-500/10",
    shape: "bg-white/10 rounded-full w-24 h-24 absolute -right-4 -bottom-4 blur-xl"
  },
  {
    id: 2,
    title: "Sem moedas no bolso? 💳",
    subtitle: "Pague com QR do Cobrador",
    description: "Evite discussões por troco. Carregue via Multicaixa Express.",
    gradient: "from-teal-500 via-emerald-500 to-green-600 shadow-emerald-500/10",
    shape: "bg-emerald-300/15 w-32 h-16 absolute rotate-45 -right-6 -bottom-2 blur-md rounded-xl"
  },
  {
    id: 3,
    title: "Mestre dos Gestos! 🇦🇴",
    subtitle: "O código das ruas de Luanda",
    description: "Dominar o calão e os sinais poupa-lhe horas de espera parado.",
    gradient: "from-purple-600 via-violet-600 to-indigo-800 shadow-purple-500/10",
    shape: "bg-white/5 rounded-full w-20 h-20 absolute -right-2 -top-4 blur-lg"
  },
  {
    id: 4,
    title: "Rotas sempre prontas! 🤖",
    subtitle: "Com Inteligência do Mano Boy",
    description: "Desvie dos engarrafamentos do Congolenses com o planeador.",
    gradient: "from-rose-500 via-pink-500 to-orange-500 shadow-pink-500/10",
    shape: "bg-pink-300/10 w-24 h-24 absolute rounded-full -right-8 -bottom-8 blur-lg"
  }
];

export default function Dashboard({
  onPlanTrip,
  balance,
  recentTransactions,
  onOpenWalletTab,
  onOpenSelector,
  onSelectTransaction,
}: DashboardProps) {
  const [fromHub, setFromHub] = useState('Viana');
  const [toHub, setToHub] = useState('Mutamba');
  const [isLoading, setIsLoading] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  // Auto carousel effect
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % AD_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fromHub === toHub) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onPlanTrip(fromHub, toHub);
    }, 600);
  };

  return (
    <div className="flex-1 flex flex-col pb-8 bg-white min-h-0">
      
      {/* Premium Minimalist Top Bar Header (White BG as Requested) */}
      <div 
        className="px-5 pt-6 pb-4 bg-white flex justify-between items-center border-b border-slate-100 sticky top-0 z-30 shadow-none"
      >
        {/* Profile Avatar & Welcome */}
        <div className="flex items-center gap-3">
          <div className="relative group cursor-pointer">
            <div className="w-11 h-11 rounded-full overflow-hidden border border-slate-200 shadow-xs">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=100" 
                alt="Anastasia Profile"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <span 
              className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white"
            ></span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider font-display block">Urban Kinetic</span>
            <h2 className="text-sm font-extrabold text-slate-800 leading-none mt-1">Olá, Anastasia</h2>
          </div>
        </div>

        {/* Bell notification with alert badge */}
        <div className="relative p-2.5 text-slate-600 hover:text-slate-900 bg-slate-50 border border-slate-100 rounded-full cursor-pointer transition-colors shrink-0">
          <Bell size={18} />
          <span 
            className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border border-white animate-pulse"
          ></span>
        </div>
      </div>

      {/* Main Container */}
      <div className="px-5 mt-4 space-y-4">
        
        {/* Rewards Section: Light pastel orange gradient banner with 3D feel */}
        <div 
          onClick={() => onOpenWalletTab()}
          className="bg-gradient-to-r from-amber-50 via-amber-100/60 to-orange-50 border border-amber-200/50 rounded-2xl p-4 flex items-center justify-between shadow-xs hover:shadow-sm transition-all cursor-pointer relative overflow-hidden group"
        >
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-orange-200/10 to-transparent pointer-events-none"></div>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-md shadow-orange-500/15 transform group-hover:scale-105 transition-transform shrink-0">
              <Gift size={20} className="animate-bounce" />
            </div>
            <div>
              <h4 className="text-xs font-black text-slate-800 font-display leading-tight">
                Na Angola, todo mundo corre. Compartilhe o app e ganhe 500 bônus
              </h4>
              <p className="text-[10px] text-orange-700/90 font-bold font-sans mt-1 leading-tight flex items-center gap-0.5">
                Ver detalhes e partilhar <ChevronRight size={10} />
              </p>
            </div>
          </div>
        </div>

        {/* Sleek Horizontal News/Ad Slider Section (Updated coordinates and looks) */}
        <div className="space-y-2">
          <div className="relative h-[116px] w-full overflow-hidden rounded-2xl shadow-xs border border-slate-100 bg-slate-200">
            {AD_SLIDES.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} text-white p-4 flex flex-col justify-between transition-all duration-500 transform ${
                  index === activeSlide 
                    ? 'opacity-100 scale-100 translate-x-0 z-10' 
                    : 'opacity-0 scale-95 translate-x-full z-0 pointer-events-none'
                }`}
              >
                {/* 3D abstract shapes */}
                <div className={slide.shape}></div>
                <div className="absolute top-2.5 right-4 text-3xl opacity-15 font-mono font-extrabold">0{index + 1}</div>
                
                <div className="relative z-10">
                  <span className="text-[9px] bg-white/20 text-white font-extrabold uppercase px-2 py-0.5 rounded-full tracking-wider font-mono">
                    Urban Kinetic Destaques
                  </span>
                  <h3 className="text-sm font-extrabold font-display mt-1.5 leading-tight">{slide.title}</h3>
                  <p className="text-[10px] text-blue-100 font-semibold font-sans opacity-95 mt-0.5">{slide.subtitle}</p>
                </div>

                <p className="text-[9px] text-blue-100/90 font-sans leading-relaxed relative z-10 max-w-[90%] truncate">
                  {slide.description}
                </p>
              </div>
            ))}
          </div>

          {/* Slider discrete dots indicators */}
          <div className="flex justify-center gap-1.5">
            {AD_SLIDES.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveSlide(index)}
                className={`h-1 rounded-full transition-all cursor-pointer border-none ${
                  index === activeSlide ? 'w-4 bg-blue-600' : 'w-1.5 bg-slate-250 hover:bg-slate-350'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Tactile Floating Balance Card (Premium Fintech Style as Requested) */}
        <div id="premium-wallet-card" className="bg-white rounded-[32px] p-6 border-2 border-[#0057FF]/30 shadow-sm flex items-center justify-between relative z-10 transition-transform hover:scale-[1.01] w-full">
          {/* Left Side: Info */}
          <div className="flex flex-col gap-3.5 items-start">
            {/* Minimalist circular glassmorphism icon */}
            <div className="w-14 h-14 rounded-full bg-[#Eaf2ff] flex items-center justify-center select-none shadow-xs border border-blue-100/55">
              <CreditCard className="text-[#0057FF] w-6 h-6" />
            </div>

            {/* Saldo Disponível pill/badge without vertical wrap */}
            <div className="px-3.5 py-1.5 bg-[#EAF2FF]/70 rounded-full whitespace-nowrap inline-flex items-center justify-center">
              <span className="text-[9px] text-[#0057FF]/80 font-black uppercase tracking-widest font-sans leading-none">
                SALDO DISPONIVEL
              </span>
            </div>

            {/* Very large high-contrast Blue Balance */}
            <div className="flex items-baseline gap-1 mt-0.5">
              <h2 id="lbl-balance" className="text-4xl font-extrabold text-[#0057FF] tracking-tight font-display m-0 leading-none">
                {balance.toLocaleString('pt-PT')}
              </h2>
              <span className="text-base font-black text-[#0057FF] uppercase tracking-wider font-sans leading-none ml-1">
                AOA
              </span>
            </div>
          </div>

          {/* Right Side: Stack of buttons */}
          <div className="flex flex-col gap-3 shrink-0 w-40">
            {/* + CARREGAR button with particles */}
            <button
              id="btn-wallet-load"
              onClick={onOpenWalletTab}
              className="pay-btn relative overflow-hidden border-none cursor-pointer py-4 px-5 rounded-2xl bg-gradient-to-br from-[#0057FF] to-[#007BFF] hover:from-[#004edd] hover:to-[#006fff] text-white font-extrabold text-xs tracking-wider uppercase shadow-[0_6px_20px_rgba(0,87,255,0.25)] hover:shadow-[0_10px_30px_rgba(0,87,255,0.35)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] transition-all flex items-center justify-center gap-1 select-none"
            >
              {/* PARTÍCULAS / ANIMATED POINTS */}
              <div className="points_wrapper absolute inset-0 overflow-hidden pointer-events-none">
                <i className="point absolute bottom-[-10px] w-1 h-1 bg-white rounded-full opacity-80 animate-floating" style={{ left: '25%', animationDelay: '0.5s' }}></i>
                <i className="point absolute bottom-[-10px] w-1 h-1 bg-white rounded-full opacity-80 animate-floating" style={{ left: '40%', animationDelay: '1s' }}></i>
                <i className="point absolute bottom-[-10px] w-1 h-1 bg-white rounded-full opacity-80 animate-floating" style={{ left: '60%', animationDelay: '1.5s' }}></i>
                <i className="point absolute bottom-[-10px] w-1 h-1 bg-white rounded-full opacity-80 animate-floating" style={{ left: '75%', animationDelay: '2s' }}></i>
                <i className="point absolute bottom-[-10px] w-1 h-1 bg-white rounded-full opacity-80 animate-floating" style={{ left: '90%', animationDelay: '2.5s' }}></i>
              </div>
              <span className="btn-text relative z-10">
                + CARREGAR
              </span>
            </button>

            {/* PAGAR button in vibrant green */}
            <button
              id="btn-wallet-pay"
              onClick={onOpenWalletTab}
              className="py-4 px-5 rounded-2xl bg-[#00c853] hover:bg-[#00b24a] text-white font-extrabold text-xs tracking-wider uppercase shadow-[0_6px_20px_rgba(0,200,83,0.2)] hover:shadow-[0_10px_30px_rgba(0,200,83,0.3)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] transition-all flex items-center justify-center select-none cursor-pointer"
            >
              PAGAR
            </button>
          </div>
        </div>

        {/* Dynamic Route Finder floating over as requested */}
        <div className="bg-white rounded-[24px] p-5 shadow-sm border border-slate-100 relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1 px-1.5 bg-blue-50 text-primary rounded-lg shrink-0">
              <Sparkles size={16} className="text-primary" />
            </div>
            <h2 className="text-sm font-bold font-display text-slate-900">Planeador de Viagem IA</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3 relative">
              {/* Origin Selection */}
              <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-100 relative">
                <label className="block text-[9px] uppercase font-bold text-slate-400 mb-1">De (Origem)</label>
                <div className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-blue-500 shrink-0" />
                  <select
                    id="select-from-hub"
                    value={fromHub}
                    onChange={(e) => setFromHub(e.target.value)}
                    className="w-full bg-transparent text-xs font-extrabold focus:outline-none text-slate-800"
                  >
                    {HUBS.map((h) => (
                      <option key={h.id} value={h.name}>{h.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Swap indicator */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-slate-100 text-primary p-1.5 rounded-full shadow-md z-10 shrink-0">
                <ArrowRightLeft size={11} className="rotate-90 md:rotate-0" />
              </div>

              {/* Destination Selection */}
              <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-100">
                <label className="block text-[9px] uppercase font-bold text-slate-400 mb-1">Para (Destino)</label>
                <div className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-emerald-500 shrink-0" />
                  <select
                    id="select-to-hub"
                    value={toHub}
                    onChange={(e) => setToHub(e.target.value)}
                    className="w-full bg-transparent text-xs font-extrabold focus:outline-none text-slate-800"
                  >
                    {HUBS.map((h) => (
                      <option key={h.id} value={h.name}>{h.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <button
              id="btn-plan-commute"
              type="submit"
              disabled={isLoading || fromHub === toHub}
              className={`w-full py-3.5 rounded-xl text-white font-bold text-xs select-none shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                fromHub === toHub
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                  : 'bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br active:translate-y-0.5'
              }`}
            >
              <Navigation size={14} />
              {isLoading ? 'A traçar paragens...' : 'Achar Ligação de Candongueiros'}
            </button>
          </form>
        </div>

        {/* Local Slang Slideway */}
        <div className="bg-blue-50/50 rounded-2xl p-4 flex items-center justify-between border border-blue-105/60">
          <div className="flex items-center gap-3">
            <span className="text-xl">🇦🇴</span>
            <div>
              <h3 className="text-xs font-bold font-display text-slate-800">Novo no trânsito de Luanda?</h3>
              <p className="text-[10px] text-slate-500 font-sans mt-0.5 leading-tight">Aprende os gestos de mão para apanhar o táxi certo.</p>
            </div>
          </div>
          <button
            id="btn-view-signals"
            onClick={() => onOpenSelector('signals')}
            className="text-primary hover:text-blue-800 text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
          >
            Guia <span className="text-sm">➔</span>
          </button>
        </div>

        {/* Popular Active Lines */}
        <div>
          <h3 className="text-xs font-bold font-display text-slate-400 uppercase tracking-wider mb-2.5">Linhas de Candongueiros Populares</h3>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
            {TRANSIT_ROUTES.slice(0, 3).map((r) => (
              <div
                key={r.id}
                onClick={() => onPlanTrip(r.from, r.to)}
                className="bg-white border border-slate-100 rounded-2xl p-3.5 min-w-[150px] flex-1 shadow-xs select-none cursor-pointer hover:border-blue-200 hover:shadow transition-all"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] bg-blue-50 text-primary font-bold px-2 py-0.5 rounded-full uppercase">
                    {r.price} AOA
                  </span>
                  <Flame size={12} className="text-amber-500 animate-pulse shrink-0" />
                </div>
                <h4 className="text-xs font-bold text-slate-800 font-display flex items-center gap-1">
                  {r.from} ➔ {r.to}
                </h4>
                <p className="text-[9px] text-slate-405 font-sans mt-0.5">
                  Via {r.stops[1] || 'Congolenses'} • ~{r.duration}min
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Commutes & Receipt History */}
        <div>
          <div className="flex justify-between items-center mb-2.5">
            <h3 className="text-xs font-bold font-display text-slate-400 uppercase tracking-wider">Recibos Digitais Recentes</h3>
            <button
              id="btn-all-wallet"
              onClick={onOpenWalletTab}
              className="text-xs font-bold text-primary hover:underline cursor-pointer"
            >
              Ver tudo
            </button>
          </div>

          <div className="space-y-2">
            {recentTransactions.slice(0, 3).map((t) => (
              <div
                key={t.id}
                onClick={() => onSelectTransaction(t)}
                className="bg-white border border-slate-100 rounded-2xl p-3 flex justify-between items-center hover:bg-slate-50/50 cursor-pointer transition-colors"
                title="Clica para ver o recibo digital"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                    t.type === 'deposit'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-blue-100 text-primary'
                  }`}>
                    {t.type === 'deposit' ? 'R' : 'C'}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 font-display">{t.title}</h4>
                    <p className="text-[10px] text-slate-400 font-sans mt-0.5 leading-none">{t.timestamp} • {t.subtitle}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`text-xs font-bold block ${
                    t.type === 'deposit' ? 'text-green-600' : 'text-slate-800'
                  }`}>
                    {t.type === 'deposit' ? '+' : '-'}{t.amount} AOA
                  </span>
                  <div className="text-[8px] uppercase tracking-wider text-slate-400 font-semibold font-mono mt-0.5">
                    {t.status === 'completed' ? 'CONCLUÍDO' : t.status === 'pending' ? 'PENDENTE' : t.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
