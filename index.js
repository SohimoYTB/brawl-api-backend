// ================================================
// BACKEND EXPRESS - Brawl Stars API Proxy
// ================================================

const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3000;

// 🔑 Le jeton se met UNIQUEMENT dans Render > Environment > API_TOKEN (jamais dans le code)
const API_TOKEN = process.env.API_TOKEN;
// Proxy RoyaleAPI : adresse fixe (45.79.218.79) à autoriser sur ta clé Brawl Stars.
// Pour l'API officielle directe, mets BASE_URL = https://api.brawlstars.com/v1 dans Render.
const BASE_URL = process.env.BASE_URL || 'https://bsproxy.royaleapi.dev/v1';

// CORS pour autoriser toutes les origines
app.use(cors());
app.use(express.json());

// Route de test avec affichage de l'IP
app.get('/', async (req, res) => {
  try {
    // Récupérer l'IP publique du serveur
    const ipResponse = await fetch('https://api.ipify.org?format=json');
    const ipData = await ipResponse.json();
    
    res.json({
      status: 'OK',
      message: 'Brawl Stars API Proxy is running!',
      serverIP: ipData.ip,
      endpoints: {
        player: '/player/:tag'
      },
      instructions: 'Add this IP to your Brawl Stars API token on developer.brawlstars.com'
    });
  } catch (error) {
    res.json({
      status: 'OK',
      message: 'Brawl Stars API Proxy is running!',
      endpoints: {
        player: '/player/:tag'
      }
    });
  }
});

// Route pour récupérer les infos d'un joueur
app.get('/player/:tag', async (req, res) => {
  try {
    let playerTag = req.params.tag.toUpperCase().trim();
    
    // Nettoyer le tag
    playerTag = playerTag.replace('#', '');
    
    if (!API_TOKEN) {
      return res.status(500).json({ error: 'API_TOKEN manquant dans les variables Render' });
    }
    console.log('🔍 Fetching player:', playerTag);
    
    // Appeler l'API Brawl Stars
    const response = await fetch(
      `${BASE_URL}/players/%23${playerTag}`,
      {
        headers: {
          'Authorization': `Bearer ${API_TOKEN}`,
          'Accept': 'application/json'
        }
      }
    );
    
    console.log('✅ API Response:', response.status);
    
    const data = await response.json();
    
    if (!response.ok) {
      return res.status(response.status).json(data);
    }
    
    res.json(data);
    
  } catch (error) {
    console.error('❌ Error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 Ready to accept requests!`);
});
