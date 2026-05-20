import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, FastForward, Sliders, Users, Info, Map, Compass, Navigation } from 'lucide-react';
import { INITIAL_VEHICLES, HUBS } from '../data';
import { ActiveVehicle } from '../types';

export default function MapTracker() {
  const [vehicles, setVehicles] = useState<ActiveVehicle[]>(INITIAL_VEHICLES);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [filter, setFilter] = useState<'all' | 'available' | 'full'>('all');
  const [selectedVehicle, setSelectedVehicle] = useState<ActiveVehicle | null>(INITIAL_VEHICLES[0]);

  // Handle animation simulation tick
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setVehicles((prev) =>
        prev.map((v) => {
          // Increment progress based on speed
          let increment = (v.speed / 40) * speedMultiplier;
          let newProgress = v.progress + increment;
          if (newProgress >= 100) {
            newProgress = 0; // return to start of loop
          }

          // Calculate approximate simulated 2D coordinates for map based on progress
          // Viana (lat: -8.895, lng: 13.361) to Mutamba (lat: -8.815, lng: 13.23)
          // Let's interpolate based on route
          let startLat = -8.895;
          let startLng = 13.361;
          let endLat = -8.815;
          let endLng = 13.23;

          if (v.routeId === 'route-2') { // Congolenses to Mutamba
            startLat = -8.841; startLng = 13.265;
            endLat = -8.815; endLng = 13.23;
          } else if (v.routeId === 'route-5') { // Cazenga to Sao Paulo
            startLat = -8.828; startLng = 13.284;
            endLat = -8.809; endLng = 13.255;
          } else if (v.routeId === 'route-4') { // Benfica to Mutamba
            startLat = -8.938; startLng = 13.195;
            endLat = -8.815; endLng = 13.23;
          }

          const currentLat = startLat + (endLat - startLat) * (newProgress / 100);
          const currentLng = startLng + (endLng - startLng) * (newProgress / 100);

          return {
            ...v,
            progress: Number(newProgress.toFixed(2)),
            coords: { lat: currentLat, lng: currentLng }
          };
        })
      );
    }, 1500);

    return () => clearInterval(interval);
  }, [isPlaying, speedMultiplier]);

  // Sync selected vehicle details when array updates
  useEffect(() => {
    if (selectedVehicle) {
      const match = vehicles.find((v) => v.id === selectedVehicle.id);
      if (match) setSelectedVehicle(match);
    }
  }, [vehicles]);

  const filteredVehicles = vehicles.filter((v) => {
    if (filter === 'available') return v.occupiedSeats < v.capacity;
    if (filter === 'full') return v.occupiedSeats >= v.capacity;
    return true;
  });

  return (
    <div className="flex-1 flex flex-col pb-8">
      {/* Dynamic Animated Map Stage */}
      <div className="bg-[#171c1f] relative h-64 w-full overflow-hidden flex flex-col shrink-0 select-none shadow-inner border-b border-slate-800">
        {/* Gridded matrix backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1.5px,transparent_1.5px)] [background-size:16px_16px] opacity-40"></div>
        
        {/* Transit Arteries Lines on Map */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-blue-500/10 stroke-[2] stroke-dasharray-[5_5]">
          {/* Main Highway - Avenue Deolinda Rodrigues */}
          <line x1="10%" y1="90%" x2="90%" y2="15%" className="stroke-blue-500/20" />
          <line x1="30%" y1="75%" x2="55%" y2="85%" className="stroke-green-500/25" />
          <circle cx="50%" cy="50%" r="55" className="fill-none stroke-blue-700/5 stroke-2" />
        </svg>

        {/* Render Transit Hub Markers */}
        {HUBS.map((hub) => {
          // Approximate layout positions
          let leftPercent = '50%';
          let topPercent = '50%';
          if (hub.id === 'mutamba') { leftPercent = '20%'; topPercent = '20%'; }
          else if (hub.id === 'congolenses') { leftPercent = '50%'; topPercent = '45%'; }
          else if (hub.id === 'viana') { leftPercent = '85%'; topPercent = '75%'; }
          else if (hub.id === 'benfica') { leftPercent = '15%'; topPercent = '80%'; }
          else if (hub.id === 'sao-paulo') { leftPercent = '40%'; topPercent = '25%'; }
          else if (hub.id === 'cazenga') { leftPercent = '65%'; topPercent = '20%'; }
          else if (hub.id === 'maianga') { leftPercent = '30%'; topPercent = '45%'; }

          return (
            <div
              key={hub.id}
              className="absolute group -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
              style={{ left: leftPercent, top: topPercent }}
            >
              <div className="w-3 h-3 bg-blue-500/25 rounded-full flex items-center justify-center border border-blue-400">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
              </div>
              <span className="text-[9px] text-slate-400 font-bold font-display uppercase tracking-wider mt-1 bg-slate-900/80 px-1 py-0.2 rounded border border-slate-800">
                {hub.name}
              </span>
            </div>
          );
        })}

        {/* Simulated Candongueiro Minibuses flowing across map */}
        {vehicles.map((v) => {
          // Approximate positions for the absolute bubbles
          let leftPercent = '50%';
          let topPercent = '50%';

          if (v.routeId === 'route-1') { // Viana -> Mutamba
            leftPercent = `${85 - (85 - 20) * (v.progress / 100)}%`;
            topPercent = `${75 - (75 - 20) * (v.progress / 100)}%`;
          } else if (v.routeId === 'route-2') { // Congolenses -> Mutamba
            leftPercent = `${50 - (50 - 20) * (v.progress / 100)}%`;
            topPercent = `${45 - (45 - 20) * (v.progress / 100)}%`;
          } else if (v.routeId === 'route-5') { // Cazenga -> Sao Paulo
            leftPercent = `${65 - (65 - 40) * (v.progress / 100)}%`;
            topPercent = `${20 + (25 - 20) * (v.progress / 100)}%`;
          } else if (v.routeId === 'route-4') { // Benfica -> Mutamba
            leftPercent = `${15 + (20 - 15) * (v.progress / 100)}%`;
            topPercent = `${80 - (80 - 20) * (v.progress / 100)}%`;
          }

          const isSelected = selectedVehicle?.id === v.id;

          return (
            <button
              key={v.id}
              onClick={() => setSelectedVehicle(v)}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-7 h-5 rounded-md transition-all cursor-pointer ${
                isSelected
                  ? 'bg-blue-500 ring-2 ring-white scale-125 z-30 shadow-[0_0_15px_rgba(59,130,246,0.8)]'
                  : 'bg-white z-20 shadow-md hover:scale-110'
              }`}
              style={{ left: leftPercent, top: topPercent }}
              title={`${v.driverName} - ${v.registration}`}
            >
              {/* Blue stripe on white van - the legendary candongueiro livery */}
              <div className="absolute top-[35%] left-0 right-0 h-1 bg-blue-600"></div>
              <span className={`text-[8px] font-bold relative z-10 ${isSelected ? 'text-white' : 'text-slate-800'}`}>
                🚌
              </span>
            </button>
          );
        })}

        {/* Dynamic compass watermark */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-slate-900/90 text-slate-400 text-[10px] font-bold font-mono px-2 py-1 rounded border border-slate-800">
          <Compass size={12} className="text-blue-500" />
          LUANDA VECTORS
        </div>
      </div>

      {/* Control Panel Area */}
      <div className="px-5 mt-5 space-y-5">
        
        {/* Simulation Controllers */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Velocidade da Simulação</span>
            <div className="flex items-center gap-2">
              <button
                id="btn-play-pause"
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-1 px-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-all cursor-pointer"
              >
                {isPlaying ? <Pause size={12} className="inline mr-1" /> : <Play size={12} className="inline mr-1" />}
                {isPlaying ? 'PAUSAR' : 'REATIVAR'}
              </button>
              <span className="text-xs font-bold font-mono bg-blue-50 text-blue-700 px-2 py-0.5 rounded">
                x{speedMultiplier}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <input
              id="slider-simulation-speed"
              type="range"
              min="0.5"
              max="3"
               step="0.5"
              value={speedMultiplier}
              onChange={(e) => setSpeedMultiplier(parseFloat(e.target.value))}
              className="flex-1 accent-primary h-1.5 bg-slate-100 rounded-lg focus:outline-none"
            />
            <div className="flex gap-1">
              {[1, 2, 3].map((val) => (
                <button
                  key={val}
                  onClick={() => setSpeedMultiplier(val)}
                  className={`px-2 py-1 text-[10px] font-bold font-mono rounded-md ${
                    speedMultiplier === val ? 'bg-primary text-white' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {val}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Filter Chip Row */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 text-xs font-bold rounded-full select-none shrink-0 ${
              filter === 'all' ? 'bg-primary text-white shadow-sm' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            }`}
          >
            Todos Ativos ({vehicles.length})
          </button>
          <button
            onClick={() => setFilter('available')}
            className={`px-3 py-1.5 text-xs font-bold rounded-full select-none shrink-0 ${
              filter === 'available' ? 'bg-primary text-white shadow-sm' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            }`}
          >
            Com Lugares Livres ({vehicles.filter((v) => v.occupiedSeats < v.capacity).length})
          </button>
          <button
            onClick={() => setFilter('full')}
            className={`px-3 py-1.5 text-xs font-bold rounded-full select-none shrink-0 ${
              filter === 'full' ? 'bg-primary text-white shadow-sm' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            }`}
          >
            Totalmente Lotados ({vehicles.filter((v) => v.occupiedSeats >= v.capacity).length})
          </button>
        </div>

        {/* Selected Vehicle Card Info Details */}
        {selectedVehicle && (
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm relative overflow-hidden transition-all duration-300 transform scale-100">
            {/* Top row */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] bg-blue-50 text-primary font-extrabold uppercase px-2 py-0.5 rounded-full tracking-wider">
                  Monitor de Candongueiros Ativo
                </span>
                <h3 className="text-base font-bold font-display text-slate-800 mt-1.5">
                  {selectedVehicle.routeName}
                </h3>
              </div>
              <div className="bg-slate-900 text-white font-mono text-[11px] font-bold px-2 py-1 rounded border border-slate-800">
                {selectedVehicle.registration}
              </div>
            </div>

            {/* Grid statistics */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-slate-50 p-3 rounded-xl">
                <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Motorista (Condutor)</p>
                <p className="text-xs font-bold text-slate-700 mt-0.5">{selectedVehicle.driverName}</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl">
                <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Velocidade Atual</p>
                <p className="text-xs font-bold text-slate-700 mt-0.5">{selectedVehicle.speed} km/h</p>
              </div>
            </div>

            {/* Capacity tracker */}
            <div className="space-y-2 bg-slate-50/50 p-3.5 rounded-xl border border-slate-100">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1.5">
                  <Users size={14} className="text-blue-500" />
                  Lotação ({selectedVehicle.occupiedSeats}/{selectedVehicle.capacity})
                </span>
                <span className={selectedVehicle.occupiedSeats >= selectedVehicle.capacity ? 'text-red-650 font-extrabold' : 'text-emerald-700 font-extrabold'}>
                  {selectedVehicle.occupiedSeats >= selectedVehicle.capacity ? 'Lotado! (Lotassa)' : 'Lugares Disponíveis'}
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden flex">
                <div
                  className={`h-full transition-all duration-300 ${
                    selectedVehicle.occupiedSeats >= selectedVehicle.capacity ? 'bg-red-500' : 'bg-primary'
                  }`}
                  style={{ width: `${(selectedVehicle.occupiedSeats / selectedVehicle.capacity) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Progress bar info */}
            <div className="mt-4 flex justify-between items-center text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">
              <span>Origem</span>
              <span className="text-blue-500 font-extrabold">{selectedVehicle.progress}% Progresso da Rota</span>
              <span>Terminal</span>
            </div>
          </div>
        )}

        {/* All Active list scrollable */}
        <div className="space-y-2">
          <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Frota de Candongueiros Ativa</h3>
          {filteredVehicles.map((v) => (
            <div
              key={v.id}
              onClick={() => setSelectedVehicle(v)}
              className={`p-3 rounded-xl border flex justify-between items-center cursor-pointer transition-all ${
                selectedVehicle?.id === v.id
                  ? 'bg-blue-50 border-blue-200 shadow-sm'
                  : 'bg-white border-slate-100 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="text-xl">🚌</div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 font-display">{v.routeName}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">{v.driverName} • Velocidade: {v.speed}km/h</p>
                </div>
              </div>

              <div className="text-right">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  v.occupiedSeats >= v.capacity ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
                }`}>
                  {v.occupiedSeats}/{v.capacity} lugares
                </span>
                <p className="text-[9px] font-mono text-slate-400 font-bold mt-1 text-right">{v.registration}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
