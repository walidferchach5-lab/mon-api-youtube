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
        if (!videoUrl) return res.status(400).json({ error: 'URL manquante' });

        // 1. On utilise un User-Agent de PC très récent pour éviter la version mobile
        const response = await axios.get(videoUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36',
                'Accept-Language': 'en-US,en;q=0.9',
            }
        });

        const html = response.data;
        let tags = [];

        // 2. On cherche l'objet précis "videoDetails" dans le code de la page
        // C'est là que sont les vraies infos.
        try {
            // Cette Regex cherche la variable ytInitialPlayerResponse
            const match = html.match(/ytInitialPlayerResponse\s*=\s*({.+?});/);
            
            if (match && match[1]) {
                const data = JSON.parse(match[1]);
                // On navigue précisément vers les mots-clés
                if (data.videoDetails && data.videoDetails.keywords) {
                    tags = data.videoDetails.keywords;
                }
            }
        } catch (e) {
            console.log("Erreur parsing JSON interne:", e.message);
        }

        // 3. Vérification Anti-Fail
        // Si on a récupéré les tags "bidons" de YouTube, on vide la liste
        const genericTags = ["video", "sharing", "camera phone", "video phone", "free", "upload"];
        if (tags.length > 0 && tags.some(t => genericTags.includes(t))) {
            // On considère que c'est un échec si on retrouve ces tags
            tags = []; 
        }

        if (tags.length === 0) {
            return res.json({ tags: [], message: "Impossible d'accéder aux tags (Protection YouTube active)" });
        }

        res.json({ tags: tags });

    } catch (error) {
        console.error('Erreur serveur:', error.message);
        res.status(500).json({ error: 'Erreur interne' });
    }
});

// Le serveur écoute
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Serveur lancé sur le port ${PORT}`);
});