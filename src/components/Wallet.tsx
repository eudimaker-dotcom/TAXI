import React, { useState } from 'react';
import { CreditCard, ArrowDownLeft, ArrowUpRight, Plus, CheckCircle2, QrCode, ClipboardList, Wallet as WalletIcon, RefreshCw, Smartphone } from 'lucide-react';
import { TRANSIT_ROUTES } from '../data';
import { Transaction } from '../types';

interface WalletProps {
  balance: number;
  transactions: Transaction[];
  onTopUp: (amount: number) => void;
  onPayFare: (amount: number, routeName: string, driverReg: string) => boolean;
}

export default function Wallet({ balance, transactions, onTopUp, onPayFare }: WalletProps) {
  const [topUpAmount, setTopUpAmount] = useState('1000');
  const [showTopUpModal, setShowTopUpModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'tickets'>('all');
  
  // Custom ticket creator state
  const [selectedRouteId, setSelectedRouteId] = useState(TRANSIT_ROUTES[0].id);
  const [generatedTicket, setGeneratedTicket] = useState<{
    routeId: string;
    routeName: string;
    price: number;
    code: string;
    timestamp: string;
  } | null>(null);

  const handleTopUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(topUpAmount);
    if (isNaN(parsed) || parsed <= 0) return;
    onTopUp(parsed);
    setShowTopUpModal(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2500);
  };

  const handleGenerateTicket = () => {
    const route = TRANSIT_ROUTES.find(r => r.id === selectedRouteId);
    if (!route) return;
    
    // Check if user has sufficient funds to pre-purchase the ticket
    if (balance < route.price) {
      alert("Saldo insuficiente para comprar um bilhete pré-pago! Por favor, faça um carregamento via Multicaixa primeiro.");
      return;
    }

    // Call the pay callback to deduct balance
    const success = onPayFare(route.price, `Bilhete Pré-pago: ${route.from} ➔ ${route.to}`, `CHAPA-TKT-${Math.floor(Math.random() * 900)}`);
    if (success) {
      setGeneratedTicket({
        routeId: route.id,
        routeName: `${route.from} ➔ ${route.to}`,
        price: route.price,
        code: `UK-${Math.floor(100000 + Math.random() * 900000)}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }
  };

  return (
    <div className="flex-1 flex flex-col pb-10">
      
      {/* Immersive Glassmorphic Card Showcase */}
      <div className="px-5 pt-6 shrink-0">
        <div className="bg-gradient-to-tr from-[#003ec7] to-[#0052ff] rounded-[1.5rem] p-6 text-white shadow-lg relative overflow-hidden transition-transform duration-300 hover:scale-[1.01]">
          {/* Card decor loops */}
          <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-cl from-white/10 to-transparent rounded-full -mr-10 -mt-10 blur-xl"></div>
          <div className="absolute bottom-4 left-6 w-12 h-8 bg-white/5 rounded-full blur-sm"></div>

          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] tracking-widest text-blue-200 font-extrabold font-display">PASSE DUPLO MULTICAIXA</span>
              <h2 className="text-3xl font-extrabold tracking-tight mt-1.5 font-display">
                {balance.toLocaleString('pt-PT')} <span className="text-lg font-medium">AOA</span>
              </h2>
            </div>
            <div className="bg-white/10 p-2.5 rounded-xl border border-white/10 shrink-0">
              <WalletIcon size={20} className="text-white" />
            </div>
          </div>

          <div className="mt-8 flex justify-between items-end">
            <div>
              <span className="text-[9px] text-blue-200 font-mono font-bold tracking-wider">CÓDIGO DE ACESSO DA CARTEIRA</span>
              <p className="text-xs font-mono font-bold mt-0.5 tracking-widest">**** **** 1975</p>
            </div>
            <div className="bg-emerald-400 text-slate-950 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider font-sans">
              Pagamento Digital Ativo
            </div>
          </div>
        </div>
      </div>

      {/* Primary Wallet Action Columns */}
      <div className="px-5 mt-5 flex gap-3 shrink-0">
        <button
          id="btn-trigger-topup"
          onClick={() => setShowTopUpModal(true)}
          className="flex-1 bg-white hover:bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-center shadow-sm hover:shadow transition-all flex flex-col items-center justify-center cursor-pointer active:translate-y-0.5"
        >
          <div className="w-10 h-10 bg-blue-50 text-primary rounded-full flex items-center justify-center mb-2">
            <Plus size={18} />
          </div>
          <span className="text-xs font-bold font-display text-slate-800">Recarregar</span>
          <span className="text-[9px] text-slate-400 mt-0.5">Multicaixa Express</span>
        </button>
        
        <button
          id="btn-scan-qr"
          onClick={() => {
            // Simulate instant ticket payments for immediate test validation
            const route = TRANSIT_ROUTES[Math.floor(Math.random() * TRANSIT_ROUTES.length)];
            const done = onPayFare(route.price, `Scanner de Chapa: ${route.from} ➔ ${route.to}`, `LD-${Math.floor(10 + Math.random()*89)}-${Math.floor(10 + Math.random()*89)}-GG`);
            if (done) {
              alert(`Scanner Simulado: Valor de ${route.price} AOA pago com sucesso para a conta móvel do motorista!`);
            }
          }}
          className="flex-1 bg-white hover:bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-center shadow-sm hover:shadow transition-all flex flex-col items-center justify-center cursor-pointer active:translate-y-0.5"
        >
          <div className="w-10 h-10 bg-emerald-50 text-emerald-700 rounded-full flex items-center justify-center mb-2 animate-pulse">
            <QrCode size={18} />
          </div>
          <span className="text-xs font-bold font-display text-slate-800">Ler QR do Condutor</span>
          <span className="text-[9px] text-slate-400 mt-0.5">Pagar viagem na hora</span>
        </button>
      </div>

      {/* Main Content Sections: Tickets Builder vs Transactions List */}
      <div className="px-5 mt-6 space-y-5">
        
        {/* Switch Selector */}
        <div className="bg-slate-100 p-1.5 rounded-xl flex">
          <button
            onClick={() => setActiveTab('all')}
            className={`flex-1 py-1.5 text-xs font-bold rounded-base transition-all ${
              activeTab === 'all'
                ? 'bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white shadow-sm'
                : 'text-slate-550 hover:text-slate-800'
            }`}
          >
            Atividade Digital
          </button>
          <button
            onClick={() => setActiveTab('tickets')}
            className={`flex-1 py-1.5 text-xs font-bold rounded-base transition-all ${
              activeTab === 'tickets'
                ? 'bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white shadow-sm'
                : 'text-slate-550 hover:text-slate-800'
            }`}
          >
            Criar Bilhete Pré-Pago
          </button>
        </div>

        {activeTab === 'all' ? (
          /* Transaction Ledger */
          <div className="space-y-2">
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Histórico de Transações</h3>
            {transactions.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-xl p-3.5 border border-slate-100 flex justify-between items-center"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    t.type === 'deposit' ? 'bg-green-50 text-green-700' : 'bg-blue-55/10 bg-blue-50 text-primary'
                  }`}>
                    {t.type === 'deposit' ? <ArrowDownLeft size={14} /> : <ArrowUpRight size={14} />}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 font-display">{t.title}</h4>
                    <p className="text-[10px] text-slate-400 tracking-tight">{t.timestamp} • {t.subtitle}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`text-xs font-extrabold ${t.type === 'deposit' ? 'text-green-600' : 'text-slate-700'}`}>
                    {t.type === 'deposit' ? '+' : '-'}{t.amount} AOA
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Chapa Ticket Pre-purchaser Engine */
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-4">
              <div>
                <h4 className="text-sm font-bold text-slate-800 font-display">Gerar Bilhete Pré-Pago por Código QR</h4>
                <p className="text-[11px] text-slate-400 font-sans mt-0.5">A compra do passe desconta diretamente o saldo e aloca um código QR de verificação para o cobrador.</p>
              </div>

              {/* Route choosing drop */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Selecionar Rota Ativa</label>
                <select
                  value={selectedRouteId}
                  onChange={(e) => setSelectedRouteId(e.target.value)}
                  className="w-full bg-transparent text-xs font-bold text-slate-800 focus:outline-none"
                >
                  {TRANSIT_ROUTES.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.from} para {r.to} ({r.price} AOA)
                    </option>
                  ))}
                </select>
              </div>

              <button
                id="btn-purchase-ticket"
                onClick={handleGenerateTicket}
                className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br py-3.5 rounded-xl text-white text-xs font-bold transition-all shadow-md cursor-pointer active:translate-y-0.5"
              >
                Pagar e Gerar Bilhete Digital
              </button>
            </div>

            {/* Render Output Ticket Pass */}
            {generatedTicket && (
              <div className="bg-white rounded-2xl border-2 border-dashed border-blue-400 p-5 shadow-inner text-center space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-8 h-8 bg-blue-500/10 rounded-bl-xl flex items-center justify-center">
                  <CheckCircle2 size={16} className="text-primary" />
                </div>
                
                <div>
                  <span className="text-[9px] uppercase font-extrabold text-blue-500 tracking-wider">CARTÃO DE EMBARQUE APROVADO</span>
                  <h3 className="text-sm font-extrabold text-slate-800 font-display mt-1">{generatedTicket.routeName}</h3>
                </div>

                {/* Simulated high-fidelity beautiful QR graphic */}
                <div className="w-28 h-28 bg-slate-900 mx-auto rounded-xl flex items-center justify-center p-2.5 relative">
                  <div className="absolute inset-0 border border-white/5 opacity-10 flex flex-wrap gap-1.5 p-2 justify-center items-center overflow-hidden">
                    {Array.from({ length: 49 }).map((_, i) => (
                      <div key={i} className={`w-2.5 h-2.5 rounded-[1px] ${Math.random() > 0.45 ? 'bg-white' : 'bg-transparent'}`}></div>
                    ))}
                  </div>
                  <div className="h-6 w-6 rounded bg-blue-600 border-2 border-slate-900 flex items-center justify-center text-[10px] font-extrabold uppercase text-white font-mono scale-110 z-10">
                    UK
                  </div>
                </div>

                <div className="font-mono text-xs font-bold text-slate-700 tracking-wider">
                  CÓDIGO DE ATIVAÇÃO: <span className="text-primary">{generatedTicket.code}</span>
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-100 pt-3 font-medium">
                  <span>ATIVADO HOJE, {generatedTicket.timestamp}</span>
                  <span>VIAGEM PRÉ-PAGA: {generatedTicket.price} AOA</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Multicaixa Deposit Floating Sheet dialog */}
      {showTopUpModal && (
        <div className="absolute inset-0 bg-slate-950/65 flex items-end justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-t-3xl w-full p-6 space-y-4 animate-slide-up border-t border-slate-200">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold font-display text-slate-800 flex items-center gap-2">
                <Smartphone size={16} className="text-primary" />
                Carregamento via Multicaixa Express
              </h3>
              <button
                id="btn-close-topup"
                onClick={() => setShowTopUpModal(false)}
                className="text-slate-400 hover:text-slate-600 font-medium cursor-pointer"
              >
                Cancelar
              </button>
            </div>

            <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
              Introduza o valor em Kwanzas (AOA) para depositar instantaneamente na sua carteira digital. A simulação valida o fluxo de recarga de forma automática.
            </p>

            <form onSubmit={handleTopUpSubmit} className="space-y-4">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <label className="block text-[10px] uppercase font-semibold text-slate-400 mb-1">Valor do Depósito (AOA)</label>
                <input
                  id="input-deposit-amount"
                  type="number"
                  required
                  value={topUpAmount}
                  onChange={(e) => setTopUpAmount(e.target.value)}
                  className="w-full bg-transparent text-xl font-extrabold text-slate-800 focus:outline-none placeholder-slate-300"
                  placeholder="Ex: 1000"
                />
              </div>

              {/* Suggestions */}
              <div className="flex gap-2">
                {['300', '600', '1500', '3000'].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setTopUpAmount(amt)}
                    className="flex-1 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-150 rounded-lg text-xs font-bold text-slate-600 transition-colors"
                  >
                    +{amt} AOA
                  </button>
                ))}
              </div>

              <button
                id="btn-confirm-topup"
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br py-3.5 rounded-xl text-white text-xs font-bold transition-all shadow-md cursor-pointer"
              >
                Confirmar Transferência Instantânea MC Express
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Instant Transfer Success Status Notification Toast banner */}
      {showSuccess && (
        <div className="absolute top-12 left-5 right-5 bg-emerald-500 text-white rounded-xl p-4 shadow-xl flex items-center gap-3 z-50 transition-all border border-emerald-400 animate-slide-up">
          <CheckCircle2 size={20} className="shrink-0" />
          <div>
            <span className="text-[10px] uppercase font-extrabold text-emerald-100 tracking-wider">TRANSFERÊNCIA CONCLUÍDA</span>
            <p className="text-xs font-semibold leading-none mt-0.5">O saldo da sua carteira digital Urban Kinetic foi atualizado com sucesso!</p>
          </div>
        </div>
      )}

    </div>
  );
}
