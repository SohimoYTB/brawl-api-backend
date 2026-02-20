// ================================================
// BACKEND EXPRESS - Brawl Stars API Proxy
// ================================================

const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3000;

// 🔑 REMPLACE PAR TON VRAI TOKEN API
const API_TOKEN = process.env.API_TOKEN || 'TON_TOKEN_ICI';

// CORS pour autoriser toutes les origines
app.use(cors());
app.use(express.json());

// Route de test
app.get('/', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Brawl Stars API Proxy is running!',
    endpoints: {
      player: '/player/:tag'
    }
  });
});

// Route pour récupérer les infos d'un joueur
app.get('/player/:tag', async (req, res) => {
  try {
    let playerTag = req.params.tag.toUpperCase().trim();
    
    // Nettoyer le tag
    playerTag = playerTag.replace('#', '');
    
    console.log('🔍 Fetching player:', playerTag);
    
    // Appeler l'API Brawl Stars
    const response = await fetch(
      `https://api.brawlstars.com/v1/players/%23${playerTag}`,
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
