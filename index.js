const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3000;

const API_TOKEN = process.env.API_TOKEN || 'TON_TOKEN_ICI';

app.use(cors());
app.use(express.json());

// 🆕 NOUVELLE ROUTE : Afficher l'IP du serveur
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

app.get('/player/:tag', async (req, res) => {
  try {
    let playerTag = req.params.tag.toUpperCase().trim();
    playerTag = playerTag.replace('#', '');
    
    console.log('🔍 Fetching player:', playerTag);
    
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

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 Ready to accept requests!`);
});
