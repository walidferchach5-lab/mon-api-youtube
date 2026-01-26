import React, { useState, useEffect } from 'react';
import { ArrowLeft, DollarSign, TrendingUp, Calendar, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const RevenueCalculator = () => {
  // États pour les entrées utilisateur
  const [views, setViews] = useState(10000);
  const [rpm, setRpm] = useState(2.50); // RPM moyen par défaut

  // États pour les résultats
  const [daily, setDaily] = useState(0);
  const [monthly, setMonthly] = useState(0);
  const [yearly, setYearly] = useState(0);

  // Recalculer à chaque changement des entrées
  useEffect(() => {
    const dailyRevenue = (views / 1000) * rpm;
    setDaily(dailyRevenue);
    setMonthly(dailyRevenue * 30);
    setYearly(dailyRevenue * 365);
  }, [views, rpm]);

  // Formatage monétaire
  const formatMoney = (amount) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-emerald-900 selection:text-white pb-10">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            <Link 
            to="/" 
            className="group flex items-center gap-2 text-gray-400 hover:text-white transition-colors bg-white/5 px-3 py-1.5 rounded-full hover:bg-white/10"
            >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Retour</span>
            </Link>
            <h1 className="hidden xs:block text-sm md:text-xl font-bold tracking-tight opacity-90">
              Simulateur de Revenus
            </h1>
            <div className="w-20 hidden xs:block"></div>
          </div>
        </div>
      </nav>

      {/* --- CONTENU --- */}
      <div className="pt-28 md:pt-36 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          
          {/* En-tête */}
          <div className="text-center mb-10 md:mb-16">
            <div className="inline-block mb-3 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-bold tracking-wider uppercase">
              YouTube Money
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4 md:mb-6 leading-tight">
              Combien rapporte votre <br className="md:hidden" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-600">
                Chaîne YouTube ?
              </span>
            </h2>
            <p className="text-gray-400 text-sm md:text-lg mb-8 max-w-lg mx-auto leading-relaxed">
              Estimez vos revenus potentiels (AdSense) en fonction de vos vues et de votre RPM.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            
            {/* Colonne Gauche : Contrôles */}
            <div className="bg-[#111] border border-white/10 rounded-3xl p-6 md:p-8 shadow-xl">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <TrendingUp className="text-emerald-500" /> Paramètres
              </h3>

              {/* Slider Vues */}
              <div className="mb-8">
                <div className="flex justify-between items-end mb-4">
                  <label className="text-gray-400 text-sm font-medium">Vues par jour</label>
                  <span className="text-2xl font-bold text-white bg-white/5 px-3 py-1 rounded-lg">
                    {new Intl.NumberFormat('fr-FR').format(views)}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1000000"
                  step="500"
                  value={views}
                  onChange={(e) => setViews(Number(e.target.value))}
                  className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 hover:accent-emerald-400"
                />
                <div className="flex justify-between text-xs text-gray-600 mt-2">
                  <span>0</span>
                  <span>1M+</span>
                </div>
              </div>

              {/* Slider RPM */}
              <div className="mb-6">
                <div className="flex justify-between items-end mb-4">
                  <div className="flex items-center gap-2">
                    <label className="text-gray-400 text-sm font-medium">RPM moyen (€)</label>
                    <div className="group relative">
                        <Info size={14} className="text-gray-600 cursor-help" />
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-gray-800 text-xs text-gray-300 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            Revenu pour 1000 vues. Varie selon la niche.
                        </div>
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-white bg-white/5 px-3 py-1 rounded-lg">
                    {rpm.toFixed(2)} €
                  </span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="20"
                  step="0.1"
                  value={rpm}
                  onChange={(e) => setRpm(Number(e.target.value))}
                  className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 hover:accent-emerald-400"
                />
                 <div className="flex justify-between text-xs text-gray-600 mt-2">
                  <span>0.10€</span>
                  <span>20.00€</span>
                </div>
              </div>

              {/* Presets rapides */}
              <div className="flex gap-2 flex-wrap">
                {[0.5, 2.5, 5, 12].map((val) => (
                    <button 
                        key={val}
                        onClick={() => setRpm(val)}
                        className={`text-xs px-3 py-1.5 rounded-full border transition-all ${rpm === val ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'border-white/10 text-gray-500 hover:bg-white/5'}`}
                    >
                        {val}€ RPM
                    </button>
                ))}
              </div>

            </div>

            {/* Colonne Droite : Résultats */}
            <div className="space-y-4">
                
                {/* Carte Jour */}
                <div className="bg-[#111] border border-white/10 rounded-2xl p-6 flex items-center justify-between hover:border-emerald-500/30 transition-colors relative overflow-hidden group">
                    <div className="absolute right-0 top-0 p-32 bg-emerald-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-emerald-500/10 transition-all"></div>
                    <div>
                        <p className="text-gray-500 text-sm font-medium mb-1">Revenu Journalier</p>
                        <p className="text-3xl md:text-4xl font-bold text-white">{formatMoney(daily)}</p>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                        <DollarSign size={24} />
                    </div>
                </div>

                {/* Carte Mois */}
                <div className="bg-[#111] border border-white/10 rounded-2xl p-6 flex items-center justify-between hover:border-emerald-500/30 transition-colors">
                    <div>
                        <p className="text-gray-500 text-sm font-medium mb-1">Revenu Mensuel</p>
                        <p className="text-3xl md:text-4xl font-bold text-white">{formatMoney(monthly)}</p>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
                        <Calendar size={24} />
                    </div>
                </div>

                {/* Carte Année */}
                <div className="bg-gradient-to-br from-emerald-900/40 to-[#111] border border-emerald-500/30 rounded-2xl p-6 flex items-center justify-between relative overflow-hidden">
                    <div>
                        <p className="text-emerald-400 text-sm font-bold mb-1 uppercase tracking-wider">Potentiel Annuel</p>
                        <p className="text-4xl md:text-5xl font-extrabold text-white">{formatMoney(yearly)}</p>
                    </div>
                    <div className="h-14 w-14 rounded-full bg-emerald-500 flex items-center justify-center text-black shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                        <DollarSign size={32} strokeWidth={3} />
                    </div>
                </div>
                
                <p className="text-xs text-center text-gray-600 mt-4 italic">
                    *Estimation brute avant impôts et commission YouTube (env. 45%).
                </p>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RevenueCalculator;