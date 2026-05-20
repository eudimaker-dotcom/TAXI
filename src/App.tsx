/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import AndroidFrame from './components/AndroidFrame';
import Dashboard from './components/Dashboard';
import MapTracker from './components/MapTracker';
import Wallet from './components/Wallet';
import SignalGuide from './components/SignalGuide';
import AiPlanner from './components/AiPlanner';

import { INITIAL_TRANSACTIONS } from './data';
import { Transaction } from './types';
import { Home, Map, Wallet as WalletIcon, HelpCircle, MessageSquare, Compass, X, Check, Landmark, ShieldCheck, RefreshCw } from 'lucide-react';

export default function App() {
  // Navigation Tabs: 'home' | 'tracker' | 'signals' | 'ai' | 'wallet'
  const [activeTab, setActiveTab] = useState<'home' | 'tracker' | 'signals' | 'ai' | 'wallet'>('home');
  
  // Wallet/Accounting States
  const [balance, setBalance] = useState(2500);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  
  // Selected Transit Leg State
  const [plannedRoute, setPlannedRoute] = useState<{
    from: string;
    to: string;
    totalPrice: number;
    totalDuration: number;
    legs: Array<{
      segment: string;
      price: number;
      approxDuration: number;
      sign: string;
      tips: string;
    }>;
  } | null>(null);
  const [isPlanningLoading, setIsPlanningLoading] = useState(false);

  // Digital Receipt Popup Modal State
  const [activeReceipt, setActiveReceipt] = useState<Transaction | null>(null);

  // Handle Cashless fare payments
  const handlePayFare = (amount: number, title: string, subtitle: string): boolean => {
    if (balance < amount) {
      alert("Saldo de Kwanzas (AOA) insuficiente! Por favor, recarregue via Multicaixa Express primeiro.");
      return false;
    }

    setBalance((prev) => prev - amount);
    const newTx: Transaction = {
      id: `t-${Date.now()}`,
      type: 'payment',
      amount,
      title,
      subtitle,
      timestamp: 'Hoje, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'completed',
      busReg: subtitle.includes("(") ? subtitle.split("(")[1].replace(")", "") : undefined
    };

    setTransactions((prev) => [newTx, ...prev]);
    return true;
  };

  // Dedicated deposit method
  const handleTopUp = (amount: number) => {
    setBalance((prev) => prev + amount);
    const newTx: Transaction = {
      id: `t-${Date.now()}`,
      type: 'deposit',
      amount,
      title: 'Recarga Multicaixa',
      subtitle: 'Depósito Bancário Instantâneo',
      timestamp: 'Hoje, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'completed'
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  // Perform backend trip planner search
  const handlePlanTrip = async (from: string, to: string) => {
    setIsPlanningLoading(true);
    setPlannedRoute(null);
    try {
      const response = await fetch('/api/transit/plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ from, to })
      });

      if (!response.ok) {
        throw new Error("Os servidores de trânsito local encontram-se temporariamente ocupados.");
      }

      const data = await response.json();
      setPlannedRoute({
        from,
        to,
        totalPrice: data.totalPrice || 300,
        totalDuration: data.totalDuration || 35,
        legs: data.legs || []
      });
    } catch (err) {
      console.error(err);
      // Local fallback in case server took too long
      setPlannedRoute({
        from,
        to,
        totalPrice: 300,
        totalDuration: 40,
        legs: [
          {
            segment: `${from} ➔ Congolenses`,
            price: 150,
            approxDuration: 20,
            sign: "Toque duplo com os dedos indicador e médio ✌️",
            tips: "Apanhar no cruzamento habitual. Segure bem a sua bagagem."
          },
          {
            segment: `Congolenses ➔ ${to}`,
            price: 150,
            approxDuration: 20,
            sign: "Dedo indicador apontando repetidamente para baixo 👇",
            tips: "Prepare o seu dinheiro (Kwanzas trocados) antes de chegar ao centro da Baixa."
          }
        ]
      });
    } finally {
      setIsPlanningLoading(false);
    }
  };

  return (
    <AndroidFrame>
      <div className="flex-1 flex flex-col min-h-0 relative bg-slate-50 overflow-y-auto">
        
        {/* Render Planned Route Fullscreen Bottom Sheet if active */}
        {plannedRoute && (
          <div className="absolute inset-0 bg-slate-900/65 flex items-end justify-center z-50">
            <div className="bg-white rounded-t-3xl w-full p-5 space-y-4 max-h-[85%] overflow-y-auto border-t border-slate-200">
              <div className="flex justify-between items-center">
                <span className="text-[10px] bg-blue-50 text-primary font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Itinerário de Chapa Traçado
                </span>
                <button
                  id="btn-close-itinerary"
                  onClick={() => setPlannedRoute(null)}
                  className="p-1 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-base font-extrabold text-slate-800 font-display">
                  {plannedRoute.from} ➔ {plannedRoute.to}
                </h3>
                <div className="flex gap-4 mt-2 text-xs text-slate-500 font-medium">
                  <span>⏱️ Cerca de {plannedRoute.totalDuration} minutos</span>
                  <span>💵 Total {plannedRoute.totalPrice} AOA</span>
                </div>
              </div>

              {/* Legs timeline rendering */}
              <div className="space-y-4 relative pl-4 border-l-2 border-dashed border-blue-200 ml-2">
                {plannedRoute.legs.map((leg, lIdx) => (
                  <div key={lIdx} className="relative space-y-1.5 pb-2">
                     {/* Visual node */}
                    <div className="absolute -left-[25px] top-1 w-3.5 h-3.5 rounded-full bg-blue-600 border-2 border-white shadow-sm flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    </div>

                    <h4 className="text-xs font-bold text-slate-800 font-display">{leg.segment}</h4>
                    
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1">
                      <p className="text-[10px] text-slate-500">
                        <span className="font-extrabold text-primary">Sinal necessário:</span> {leg.sign}
                      </p>
                      <p className="text-[10px] text-slate-500">
                        <span className="font-bold text-slate-705">Bilhete do Trecho:</span> {leg.price} AOA • {leg.approxDuration} mins
                      </p>
                      <p className="text-[10px] text-slate-500 italic mt-1 bg-white p-1.5 rounded border border-slate-100">
                        " {leg.tips} "
                      </p>
                    </div>

                    {/* Pay Leg button */}
                    <button
                      onClick={() => {
                        const paid = handlePayFare(leg.price, `Tarifa do Trecho: ${leg.segment}`, `Código da Rota: L-${lIdx}-${Math.floor(10 + Math.random() * 89)}`);
                        if (paid) {
                          alert(`Sucesso! Pagamento de ${leg.price} AOA pelo trecho "${leg.segment}" efetuado na carteira.`);
                        }
                      }}
                      className="text-[10px] bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br text-white font-bold px-3 py-1.5 rounded-lg inline-block shadow-sm transition-all cursor-pointer"
                    >
                      Pagar {leg.price} AOA online
                    </button>
                  </div>
                ))}
              </div>

              <button
                id="btn-confirm-itinerary"
                onClick={() => {
                  const paid = handlePayFare(plannedRoute.totalPrice, `Viagem Completa: de ${plannedRoute.from} para ${plannedRoute.to}`, `TRANSITPACK-${Math.floor(100+Math.random()*899)}`);
                  if (paid) {
                    alert(`Combinação de viagem aprovada com sucesso! Descontou total de ${plannedRoute.totalPrice} AOA para a rota completa. Check-in ativo.`);
                    setPlannedRoute(null);
                  }
                }}
                className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br py-3.5 rounded-xl text-white text-xs font-bold transition-all shadow-md text-center inline-block cursor-pointer animate-pulse"
              >
                Pagar Viagem Completa ({plannedRoute.totalPrice} AOA)
              </button>
            </div>
          </div>
        )}

        {/* Dynamic Loading Overlay during plan calculations */}
        {isPlanningLoading && (
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm flex flex-col items-center justify-center z-50">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xl flex flex-col items-center space-y-3 max-w-xs text-center">
              <RefreshCw className="text-primary animate-spin" size={28} />
              <h4 className="text-sm font-bold text-slate-800 font-display">Simulando as ruas de Luanda</h4>
              <p className="text-[10px] text-slate-400 leading-relaxed font-sans">O Mano Boy está a calcular caminhos alternativos para desviar do trânsito do Congolenses...</p>
            </div>
          </div>
        )}

        {/* Full Digital Transaction Receipt modal */}
        {activeReceipt && (
          <div className="absolute inset-0 bg-slate-950/70 flex items-center justify-center p-6 z-50 animate-fade-in">
            <div className="bg-white w-full max-w-xs rounded-2xl overflow-hidden shadow-2xl animate-scale-up border border-slate-100 flex flex-col">
              
              {/* Header */}
              <div className="bg-slate-900 text-white p-4 text-center space-y-1">
                <ShieldCheck className="text-blue-400 mx-auto" size={28} />
                <h4 className="text-xs font-bold font-mono tracking-widest uppercase text-blue-400">RECIBO DE EMBARQUE</h4>
                <p className="text-[10px] text-slate-400">{activeReceipt.timestamp}</p>
              </div>

              {/* Bill body */}
              <div className="p-5 space-y-4 flex-1">
                <div className="text-center pb-3 border-b border-dashed border-slate-200">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Total Cobrado</span>
                  <h3 className="text-2xl font-extrabold text-[#003ec7] font-display mt-1">
                    {activeReceipt.amount} AOA
                  </h3>
                </div>

                <div className="space-y-2.5 text-xs font-medium text-slate-600">
                  <div className="flex justify-between">
                    <span className="text-slate-400 text-[10px] uppercase font-bold font-display">Atividade</span>
                    <span className="text-slate-800 font-bold">{activeReceipt.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 text-[10px] uppercase font-bold font-display">Info do Condutor</span>
                    <span className="text-slate-800 font-bold font-mono text-[11px]">{activeReceipt.subtitle}</span>
                  </div>
                  {activeReceipt.busReg && (
                    <div className="flex justify-between">
                      <span className="text-slate-400 text-[10px] uppercase font-bold font-display">Matrícula do Vans</span>
                      <span className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 font-mono text-[10px] font-bold">
                        {activeReceipt.busReg}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-slate-400 text-[10px] uppercase font-bold font-display">Estado de Pagamento</span>
                    <span className="text-emerald-700 font-bold">CONCLUÍDO</span>
                  </div>
                </div>

                {/* Digital barcode graphic */}
                <div className="pt-3 pb-1 border-t border-slate-100 text-center space-y-1 font-sans">
                  <div className="h-8 bg-slate-900 mx-auto rounded flex items-center justify-center text-[10px] text-white font-mono tracking-widest leading-none select-none">
                    ||||| | |||| | || 1975 AO
                  </div>
                  <span className="text-[8px] text-slate-405 uppercase tracking-widest">Voucher Digital Multicaixa</span>
                </div>
              </div>

              {/* Close */}
              <button
                id="btn-close-receipt"
                onClick={() => setActiveReceipt(null)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-3 text-center transition-colors cursor-pointer"
              >
                Fechar Recibo
              </button>
            </div>
          </div>
        )}

        {/* View Router */}
        {activeTab === 'home' && (
          <Dashboard
            onPlanTrip={handlePlanTrip}
            balance={balance}
            recentTransactions={transactions.slice(0, 3)}
            onOpenWalletTab={() => setActiveTab('wallet')}
            onOpenSelector={(view) => setActiveTab(view)}
            onSelectTransaction={(t) => setActiveReceipt(t)}
          />
        )}
        
        {activeTab === 'tracker' && <MapTracker />}
        
        {activeTab === 'signals' && <SignalGuide />}
        
        {activeTab === 'ai' && <AiPlanner />}
        
        {activeTab === 'wallet' && (
          <Wallet
            balance={balance}
            transactions={transactions}
            onTopUp={handleTopUp}
            onPayFare={handlePayFare}
          />
        )}

      </div>

      {/* Glassmorphic Global Bottom Safe Tab Navigation Bar and layout icons */}
      <div className="bg-white/95 backdrop-blur-md border-t border-slate-105 px-2 py-2.5 flex justify-around items-center shrink-0 z-40 select-none">
        
        <button
          id="tab-home"
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 p-2 transition-all ${
            activeTab === 'home'
              ? 'bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-xs px-3.5 py-2 text-center leading-5 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Home size={16} />
          <span className="text-[10px] font-bold font-display">Estação</span>
        </button>

        <button
          id="tab-tracker"
          onClick={() => setActiveTab('tracker')}
          className={`flex flex-col items-center gap-1 p-2 transition-all ${
            activeTab === 'tracker'
              ? 'bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-xs px-3.5 py-2 text-center leading-5 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Map size={16} />
          <span className="text-[10px] font-bold font-display">Rastreador</span>
        </button>

        <button
          id="tab-signals"
          onClick={() => setActiveTab('signals')}
          className={`flex flex-col items-center gap-1 p-2 transition-all ${
            activeTab === 'signals'
              ? 'bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-xs px-3.5 py-2 text-center leading-5 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Compass size={16} />
          <span className="text-[10px] font-bold font-display">Gestos</span>
        </button>

        <button
          id="tab-ai-coach"
          onClick={() => setActiveTab('ai')}
          className={`flex flex-col items-center gap-1 p-2 transition-all ${
            activeTab === 'ai'
              ? 'bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-xs px-3.5 py-2 text-center leading-5 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <MessageSquare size={16} className={activeTab === 'ai' ? 'animate-pulse' : ''} />
          <span className="text-[10px] font-bold font-display">Mano Boy AI</span>
        </button>

        <button
          id="tab-wallet"
          onClick={() => setActiveTab('wallet')}
          className={`flex flex-col items-center gap-1 p-2 transition-all ${
            activeTab === 'wallet'
              ? 'bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-xs px-3.5 py-2 text-center leading-5 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <WalletIcon size={16} />
          <span className="text-[10px] font-bold font-display">Carteira</span>
        </button>

      </div>
    </AndroidFrame>
  );
}
