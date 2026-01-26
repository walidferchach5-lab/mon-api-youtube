import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Le hook de navigation
import { 
  Wand2, Image as ImageIcon, Tags, Download, DollarSign, 
  Menu, X, FileText, Play, Check 
} from 'lucide-react';

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate(); // Permet de changer de page

  // Liste des fonctionnalités
  const features = [
    {
      title: "Générateur de Titres IA",
      description: "Notre IA analyse les tendances pour créer des titres irrésistibles.",
      icon: <Wand2 className="w-8 h-8 text-red-500" />,
      action: "Générer un titre"
    },
    {
      title: "Miniatures Clickbait",
      description: "Créez ou générez des concepts de miniatures qui attirent l'œil.",
      icon: <ImageIcon className="w-8 h-8 text-blue-500" />,
      action: "Créer une miniature"
    }, 
    {
      title: "Extracteur de Tags",
      description: "Copiez l'URL d'un concurrent et volez ses meilleurs tags.",
      icon: <Tags className="w-8 h-8 text-yellow-500" />,
      action: (
        <button onClick={() => navigate('/tags')} className="hover:underline hover:text-white">
           Extraire les tags
        </button>
      )
    },
    {
      title: "Téléchargeur de Miniature",
      description: "Récupérez la miniature HD/4K en un clic.",
      icon: <Download className="w-8 h-8 text-green-500" />,
      // MODIFICATION : On utilise navigate vers l'URL
      action: (
        <button onClick={() => navigate('/downloader')} className="hover:underline hover:text-white">
           Ouvrir l'outil
        </button>
      )
    },
    {
      title: "Calculateur de Revenus",
      description: "Estimez vos revenus AdSense selon votre niche.",
      icon: <DollarSign className="w-8 h-8 text-emerald-400" />,
      // MODIFICATION : On utilise navigate vers l'URL
      action: (
        <button onClick={() => navigate('/calculator')} className="hover:underline hover:text-white">
           Calculer
        </button>
      )
    },
    {
      title: "Générateur de Scripts",
      description: "Générez des intros accrocheuses et des plans de vidéo.",
      icon: <FileText className="w-8 h-8 text-purple-500" />,
      action: "Écrire un script"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-red-900 selection:text-white">
      {/* --- NAVBAR --- */}
      <nav className="fixed w-full z-50 bg-[#0a0a0a]/90 backdrop-blur-sm border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <Play className="w-8 h-8 text-red-600 fill-current" />
              <span className="text-xl font-bold tracking-tight">YoutuberKit</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#tools" className="text-gray-300 hover:text-white transition-colors">Outils</a>
              <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">Tarifs</a>
              <button className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg font-medium transition-all transform hover:scale-105">
                Connexion
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-300 hover:text-white">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[120px] -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-lg md:text-xl font-medium text-gray-400 mb-4 tracking-wide uppercase">
            La boîte à outils ultime pour YouTube
          </h2>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
            Boostez votre chaîne avec <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-700 drop-shadow-sm">
              L'Intelligence Artificielle
            </span>
          </h1>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-red-900/40">
              Essayer Gratuitement
            </button>
          </div>
        </div>
      </section>

      {/* --- TOOLS GRID --- */}
      <section id="tools" className="py-20 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos Outils</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="group p-8 bg-[#111] border border-white/5 rounded-2xl hover:border-red-500/30 hover:bg-[#161616] transition-all duration-300">
                <div className="mb-6 p-3 bg-neutral-900 w-fit rounded-lg group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-red-500 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {feature.description}
                </p>
                <div className="flex items-center text-sm font-semibold text-gray-500 group-hover:text-white transition-colors cursor-pointer">
                  {feature.action} <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
            {/* --- STATS / TRUST SECTION --- */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                    <div className="text-4xl font-bold text-white mb-2">10k+</div>
                    <div className="text-gray-500">Créateurs</div>
                </div>
                <div>
                    <div className="text-4xl font-bold text-white mb-2">1M+</div>
                    <div className="text-gray-500">Titres Générés</div>
                </div>
                <div>
                    <div className="text-4xl font-bold text-white mb-2">500+</div>
                    <div className="text-gray-500">Tags Analysés</div>
                </div>
                <div>
                    <div className="text-4xl font-bold text-white mb-2">4.9/5</div>
                    <div className="text-gray-500">Note Moyenne</div>
                </div>
            </div>
        </div>
      </section>

      {/* --- PRICING --- */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-12">Passez au niveau supérieur</h2>
          
          <div className="flex flex-col md:flex-row justify-center gap-8 items-center md:items-stretch">
            
            {/* Free Plan */}
            <div className="bg-neutral-900 border border-white/10 rounded-2xl p-8 w-full max-w-sm flex flex-col">
              <h3 className="text-xl font-bold text-white mb-2">Débutant</h3>
              <div className="text-4xl font-bold mb-6">0€<span className="text-lg text-gray-500 font-normal">/mois</span></div>
              <ul className="space-y-4 text-left text-gray-400 mb-8 flex-1">
                <li className="flex items-center gap-2"><Check size={18} className="text-white" /> Extracteur de Tags</li>
                <li className="flex items-center gap-2"><Check size={18} className="text-white" /> Téléchargeur de Miniature</li>
                <li className="flex items-center gap-2"><Check size={18} className="text-white" /> Calculateur de Revenus</li>
                <li className="flex items-center gap-2 opacity-50"><X size={18} /> Générateur IA (Titres & Images)</li>
              </ul>
              <button className="w-full py-3 border border-white/20 rounded-lg hover:bg-white hover:text-black transition-all font-bold">
                Commencer
              </button>
            </div>

            {/* Pro Plan (Highlighted) */}
            <div className="bg-neutral-900 border-2 border-red-600 rounded-2xl p-8 w-full max-w-sm relative transform md:-translate-y-4 shadow-2xl shadow-red-900/20 flex flex-col">
              <div className="absolute top-0 right-0 left-0 bg-red-600 text-white text-xs font-bold text-center py-1 rounded-t-lg uppercase tracking-wider">
                Recommandé
              </div>
              <h3 className="text-xl font-bold text-white mb-2 mt-2">Pro Youtuber</h3>
              <div className="text-4xl font-bold mb-6">9.99€<span className="text-lg text-gray-500 font-normal">/mois</span></div>
              <ul className="space-y-4 text-left text-gray-300 mb-8 flex-1">
                <li className="flex items-center gap-2"><Check size={18} className="text-red-500" /> <strong>Tout du pack gratuit</strong></li>
                <li className="flex items-center gap-2"><Check size={18} className="text-red-500" /> 50 Titres IA / jour</li>
                <li className="flex items-center gap-2"><Check size={18} className="text-red-500" /> 20 Générations de Miniatures</li>
                <li className="flex items-center gap-2"><Check size={18} className="text-red-500" /> Audit de chaîne complet</li>
              </ul>
              <button className="w-full py-3 bg-red-600 rounded-lg hover:bg-red-700 transition-all font-bold text-white">
                S'abonner
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* --- FOOTER SIMPLE --- */}
      <footer className="py-10 border-t border-white/10 bg-[#050505] text-center text-gray-500 text-sm">
        <p>&copy; 2024 YoutuberKit. Tous droits réservés.</p>
        <div className="mt-4 flex justify-center gap-6">
            <a href="#" className="hover:text-white">Conditions</a>
            <a href="#" className="hover:text-white">Confidentialité</a>
            <a href="#" className="hover:text-white">Contact</a>
        </div>
      </footer>

    </div>
  );
};

export default LandingPage;