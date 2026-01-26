const express = require('express');
const cors = require('cors');
const axios = require('axios');
const app = express();

// Autoriser ton site React
app.use(cors());

// --- ROUTE 1 : TÉLÉCHARGEMENT DE MINIATURE ---
app.get('/download', async (req, res) => {
    try {
        const videoUrl = req.query.url;
        const filename = 'miniature_youtube.jpg';

        const response = await axios({
            url: videoUrl,
            method: 'GET',
            responseType: 'stream'
        });

        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
        res.setHeader('Content-Type', 'image/jpeg');
        response.data.pipe(res);

    } catch (error) {
        console.error('Erreur lors du téléchargement:', error);
        res.status(500).send('Erreur serveur');
    }
});

// --- ROUTE 2 : EXTRACTEUR DE TAGS (NOUVEAU) ---
app.get('/tags', async (req, res) => {
    try {
        const videoUrl = req.query.url;
        if (!videoUrl) {
            return res.status(400).json({ error: 'URL manquante' });
        }

        // On télécharge le code HTML de la page YouTube en se faisant passer pour un vrai navigateur
        const response = await axios.get(videoUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });

        const html = response.data;
        let tags = [];

        // Stratégie 1 : Chercher dans la balise meta keywords
        const keywordMatch = html.match(/<meta name="keywords" content="([^"]*)">/);
        
        if (keywordMatch && keywordMatch[1]) {
            tags = keywordMatch[1].split(',').map(tag => tag.trim());
        } else {
            // Stratégie 2 : Chercher dans le JSON caché de YouTube (plus robuste si la balise meta manque)
            const keywordsMatch = html.match(/"keywords":\[(.*?)\]/);
            if (keywordsMatch && keywordsMatch[1]) {
                // Nettoyage un peu brut du JSON pour en faire un tableau JS
                tags = JSON.parse(`[${keywordsMatch[1]}]`);
            }
        }

        res.json({ tags: tags });

    } catch (error) {
        console.error('Erreur extraction tags:', error.message);
        res.status(500).json({ error: 'Impossible de récupérer les tags' });
    }
});

// Le serveur écoute
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Serveur lancé sur le port ${PORT}`);
});