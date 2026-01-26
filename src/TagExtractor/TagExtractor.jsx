import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Search, 
  Tags, 
  Copy, 
  Check, 
  Loader2, 
  Hash,
  AlertCircle 
} from 'lucide-react';

const TagExtractor = () => {
  const [url, setUrl] = useState('');
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedIndex, setCopiedIndex] = useState(null); // Pour l'animation de copie individuelle
  const [copiedAll, setCopiedAll] = useState(false); // Pour l'animation "Copier tout"

  // Fonction pour extraire l'ID (juste pour valider l'URL avant l'envoi)
  const isValidYoutubeUrl = (url) => {
    const regExp = /^(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    return regExp.test(url);
  };

  const handleExtract = async (e) => {
    e.preventDefault();
    setError('');
    setTags([]);
    setCopiedAll(false);

    if (!isValidYoutubeUrl(url)) {
      setError("Ce lien ne ressemble pas à une vidéo YouTube valide.");
      return;
    }

    setLoading(true);

    try {
      // NOTE : Il faudra ajouter la route '/tags' sur ton backend (voir étape 3)
      const response = await fetch(`https://mon-api-youtube.onrender.com/tags?url=${encodeURIComponent(url)}`);
      
      if (!response.ok) throw new Error('Impossible de récupérer les tags.');

      const data = await response.json();
      
      if (data.tags && data.tags.length > 0) {
        setTags(data.tags);
      } else {
        setError("Aucun tag trouvé sur cette vidéo (ou vidéo privée).");
      }

    } catch (err) {
      console.error(err);
      setError("Erreur serveur : Assurez-vous que le backend gère la route /tags.");
    } finally {
      setLoading(false);
    }
  };

  // Copier un seul tag
  const copyTag = (tag, index) => {
    navigator.clipboard.writeText(tag);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  // Copier tous les tags (format séparé par virgules pour YouTube Studio)
  const copyAllTags = () => {
    const allTagsString = tags.join(', ');
    navigator.clipboard.writeText(allTagsString);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-yellow-900 selection:text-white pb-10">
      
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
              Extracteur de Tags
            </h1>
            <div className="w-20 hidden xs:block"></div>
          </div>
        </div>
      </nav>

      {/* --- CONTENU --- */}
      <div className="pt-28 md:pt-36 px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-10 md:mb-16 animate-fade-in-up">
            <div className="inline-block mb-3 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-xs font-bold tracking-wider uppercase">
              SEO YouTube
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4 md:mb-6 leading-tight">
              Volez les <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Meilleurs Tags</span>
            </h2>
            <p className="text-gray-400 text-sm md:text-lg mb-8 max-w-lg mx-auto leading-relaxed">
              Analysez les vidéos virales de vos concurrents et copiez leurs mots-clés pour apparaître dans les suggestions.
            </p>

            {/* Input Search */}
            <form onSubmit={handleExtract} className="relative max-w-xl mx-auto group z-10">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-500 group-focus-within:text-yellow-500 transition-colors" />
              </div>
              <input
                type="text"
                className="block w-full pl-12 pr-32 py-4 bg-[#111] border border-white/10 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-500 transition-all shadow-xl shadow-black/50 text-sm md:text-base"
                placeholder="Collez le lien de la vidéo..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
              <button
                type="submit"
                disabled={loading}
                className="absolute right-1.5 top-1.5 bottom-1.5 px-4 md:px-6 bg-yellow-500 hover:bg-yellow-400 text-black rounded-xl font-bold text-sm transition-all active:scale-95 shadow-lg shadow-yellow-900/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin w-4 h-4" /> : 'Extraire'}
              </button>
            </form>

            {error && (
              <div className="mt-6 flex items-center justify-center gap-2 text-red-400 bg-red-950/30 border border-red-900/50 py-3 px-4 rounded-xl text-sm animate-pulse">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Résultats */}
          {tags.length > 0 && (
            <div className="animate-fade-in-up bg-[#111] border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
              
              <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-500">
                        <Hash size={20} />
                    </div>
                    <span className="text-white font-bold text-lg">{tags.length} Tags trouvés</span>
                </div>
                
                <button 
                    onClick={copyAllTags}
                    className="flex items-center gap-2 text-sm font-semibold bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white px-4 py-2 rounded-lg transition-all border border-white/5"
                >
                    {copiedAll ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                    {copiedAll ? 'Copié !' : 'Copier tout'}
                </button>
              </div>

              {/* Liste des tags */}
              <div className="flex flex-wrap gap-3">
                {tags.map((tag, index) => (
                  <button
                    key={index}
                    onClick={() => copyTag(tag, index)}
                    className="group relative px-4 py-2 bg-[#1a1a1a] hover:bg-[#222] border border-white/5 hover:border-yellow-500/50 rounded-full text-gray-300 hover:text-white text-sm transition-all duration-200"
                  >
                    <span className="flex items-center gap-2">
                        {tag}
                        {copiedIndex === index && <Check size={14} className="text-green-500 animate-in fade-in zoom-in" />}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-500/5 border border-blue-500/10 rounded-xl text-xs text-blue-200/70 flex gap-3 items-start">
                <div className="mt-0.5"><Tags size={14} /></div>
                <p>
                    Astuce : Cliquez sur "Copier tout" et collez directement (Ctrl+V) dans la case "Tags" de votre YouTube Studio. Les virgules sont déjà gérées.
                </p>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default TagExtractor;