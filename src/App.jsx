import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import des pages
import LandingPage from './LandingPage';
import ThumbnailDownloader from './ThumbnailDownloader/ThumbnailDownloader';
import RevenueCalculator from './RevenueCalculator/RevenueCalculator';
import TagExtractor from './TagExtractor/TagExtractor';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Route Accueil */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Routes Outils */}
        <Route path="/downloader" element={<ThumbnailDownloader />} />
        <Route path="/calculator" element={<RevenueCalculator />} />
        <Route path="/tags" element={<TagExtractor />} />
        
        {/* Route 404 (optionnelle, redirige vers l'accueil si inconnu) */}
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;