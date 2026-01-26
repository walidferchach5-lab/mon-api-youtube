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

        const response = await axios.get(videoUrl, {
            headers: {
                // On simule un vrai navigateur récent pour éviter la page par défaut
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept-Language': 'en-US,en;q=0.9',
            }
        });

        const html = response.data;
        let tags = [];

        // --- CHANGEMENT ICI : On cherche le JSON (les vrais tags) EN PREMIER ---
        // Cette regex cherche le champ "keywords" dans la configuration JavaScript de YouTube
        const jsonMatch = html.match(/"keywords":\[(.*?)\]/);
        
        if (jsonMatch && jsonMatch[1]) {
            // Si on trouve le JSON, on le nettoie et on l'utilise
            try {
                tags = JSON.parse(`[${jsonMatch[1]}]`);
            } catch (e) {
                console.log("Erreur parsing JSON tags");
            }
        }

        // Si le JSON n'a rien donné (ou tableau vide), ALORS on tente les meta tags en secours
        if (!tags || tags.length === 0) {
            const metaMatch = html.match(/<meta name="keywords" content="([^"]*)">/);
            if (metaMatch && metaMatch[1]) {
                tags = metaMatch[1].split(',').map(tag => tag.trim());
            }
        }

        // Filtrer les tags génériques si jamais ils reviennent
        const genericTags = ["video", "sharing", "camera phone", "video phone", "free", "upload"];
        if (tags.length > 0 && tags.every(t => genericTags.includes(t))) {
            // Si ce sont uniquement les tags génériques, on renvoie vide pour dire "pas de tags trouvés"
            tags = [];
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