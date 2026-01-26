import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Download, 
  ArrowLeft, 
  Search, 
  Image as ImageIcon, 
  AlertCircle, 
  Loader2, // Nouvelle icône pour le chargement
  Check 
} from 'lucide-react';

const ThumbnailDownloader = () => {
  const [url, setUrl] = useState('');
  const [videoId, setVideoId] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false); // État pour gérer le spinner

  // Fonction pour extraire l'ID YouTube
  const extractVideoId = (inputUrl) => {
    setError('');
    setVideoId(null);
    
    if (!inputUrl) return;

    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = inputUrl.match(regExp);

    if (match && match[2].length === 11) {
      setVideoId(match[2]);
    } else {
      setError("Lien invalide. Essayez avec une autre URL YouTube.");
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    extractVideoId(url);
  };

  const qualities = [
    { label: 'Max Resolution (HD/4K)', suffix: 'maxresdefault', size: '1280x720' },
    { label: 'Haute Qualité (HQ)', suffix: 'hqdefault', size: '480x360' },
    { label: 'Qualité Standard (SD)', suffix: 'sddefault', size: '640x480' },
  ];

  // Fonction de téléchargement avec gestion du chargement
  const downloadImage = async (imgUrl) => {
    if (loading) return; // Empêche le double clic

    setLoading(true); // Active le spinner
    try {
      // Appel à ton serveur Render
      const response = await fetch(`https://mon-api-youtube.onrender.com/download?url=${encodeURIComponent(imgUrl)}`);
      
      if (!response.ok) throw new Error('Erreur téléchargement');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `miniature_${videoId}.jpg`;
      document.body.appendChild(a);
      a.click();
      
      a.remove();
      window.URL.revokeObjectURL(url);
      
    } catch (err) {
      console.error("Erreur:", err);
      alert("Le serveur démarre (cela peut prendre 1 minute la première fois). Réessayez !");
    } finally {
      setLoading(false); // Désactive le spinner
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-red-900 selection:text-white pb-10">
      
      {/* --- NAVBAR --- */}
      {/* Optimisée pour mobile : hauteur réduite, backdrop blur plus fort */}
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
            
            {/* Titre masqué sur très petit écran pour éviter la surcharge */}
            <h1 className="hidden xs:block text-sm md:text-xl font-bold tracking-tight opacity-90">
              Téléchargeur
            </h1>
            
            <div className="w-20 hidden xs:block"></div>
          </div>
        </div>
      </nav>

      {/* --- CONTENU --- */}
      <div className="pt-28 md:pt-36 px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          
          {/* Section Input */}
          <div className="text-center mb-10 md:mb-16 animate-fade-in-up">
            <div className="inline-block mb-3 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold tracking-wider uppercase">
              Outil Gratuit
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4 md:mb-6 leading-tight">
              Téléchargez vos <br className="md:hidden" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-600">
                Miniatures
              </span>
            </h2>
            <p className="text-gray-400 text-sm md:text-lg mb-8 max-w-lg mx-auto leading-relaxed">
              Collez le lien, nous récupérons l'image en HD. <br/>
              <span className="text-xs text-gray-600 opacity-70">Compatible Shorts & Vidéos longues.</span>
            </p>

            <form onSubmit={handleSearch} className="relative max-w-xl mx-auto group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-500 group-focus-within:text-red-500 transition-colors" />
              </div>
              <input
                type="text"
                className="block w-full pl-12 pr-32 py-4 bg-[#111] border border-white/10 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all shadow-xl shadow-black/50 text-sm md:text-base"
                placeholder="Lien YouTube (ex: youtu.be/...)"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 px-4 md:px-6 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold text-sm transition-all active:scale-95 shadow-lg shadow-red-900/20"
              >
                Go
              </button>
            </form>

            {error && (
              <div className="mt-6 flex items-center justify-center gap-2 text-red-400 bg-red-950/30 border border-red-900/50 py-3 px-4 rounded-xl text-sm animate-pulse">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Section Résultats */}
          {videoId && (
            <div className="animate-fade-in-up space-y-6 md:space-y-8 pb-10">
              
              {/* Image Principale (Preview) */}
              <div className="bg-[#111] border border-white/10 rounded-3xl p-3 md:p-4 shadow-2xl shadow-black">
                <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black relative group">
                  <img 
                    src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`} 
                    alt="Miniature HD"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      e.target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                    }}
                  />
                  {/* Overlay Desktop uniquement */}
                  <div className="hidden md:flex absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity items-center justify-center backdrop-blur-sm">
                    <p className="text-white font-bold text-lg">Aperçu HD</p>
                  </div>
                </div>
              </div>

              {/* Options de téléchargement - Grid responsive */}
              <div className="grid grid-cols-1 gap-4">
                {qualities.map((q, idx) => (
                  <div key={idx} className="bg-[#121212] border border-white/5 rounded-2xl p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-white/10 transition-all">
                    
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-neutral-900 rounded-xl text-red-500 hidden md:block">
                        <ImageIcon size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold text-base md:text-lg text-white flex items-center gap-2">
                          {q.label}
                          {idx === 0 && <span className="text-[10px] bg-red-600 px-2 py-0.5 rounded-full text-white font-bold tracking-wide">BEST</span>}
                        </h3>
                        <p className="text-gray-500 text-xs md:text-sm mt-1">{q.size} • JPG</p>
                      </div>
                    </div>

                    <button
                      onClick={() => downloadImage(`https://img.youtube.com/vi/${videoId}/${q.suffix}.jpg`)}
                      disabled={loading}
                      className={`
                        relative w-full md:w-auto px-6 py-3.5 rounded-xl font-bold text-sm md:text-base transition-all flex items-center justify-center gap-2
                        ${loading 
                          ? 'bg-neutral-800 text-gray-500 cursor-wait' 
                          : 'bg-white text-black hover:bg-gray-200 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)]'
                        }
                      `}
                    >
                      {loading ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          <span>Patientez...</span>
                        </>
                      ) : (
                        <>
                          <Download size={18} />
                          <span>Télécharger</span>
                        </>
                      )}
                    </button>

                  </div>
                ))}
              </div>
              
              <p className="text-center text-xs text-gray-600 italic mt-4">
                Si le téléchargement est lent, c'est que le serveur gratuit démarre. Merci de votre patience !
              </p>

            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ThumbnailDownloader;