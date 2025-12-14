const express = require('express');
const { nanoid } = require('nanoid');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// In-memory storage
const urlDatabase = new Map();

// Middleware
app.use(express.json());
app.use(express.static('public'));

// API: Shorten URL
app.post('/api/shorten', (req, res) => {
  const { url, customCode } = req.body;

  // Validate URL
  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    new URL(url); // Validate URL format
  } catch (error) {
    return res.status(400).json({ error: 'Invalid URL format' });
  }

  // Generate or use custom short code
  let shortCode;
  if (customCode) {
    if (urlDatabase.has(customCode)) {
      return res.status(400).json({ error: 'Custom code already exists' });
    }
    shortCode = customCode;
  } else {
    shortCode = nanoid(6);
  }

  // Store URL with metadata
  urlDatabase.set(shortCode, {
    originalUrl: url,
    createdAt: new Date(),
    clicks: 0
  });

  const shortUrl = `${req.protocol}://${req.get('host')}/${shortCode}`;

  res.json({
    success: true,
    shortCode,
    shortUrl,
    originalUrl: url
  });
});

// API: Get URL stats
app.get('/api/stats/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  const urlData = urlDatabase.get(shortCode);

  if (!urlData) {
    return res.status(404).json({ error: 'Short URL not found' });
  }

  res.json({
    shortCode,
    originalUrl: urlData.originalUrl,
    clicks: urlData.clicks,
    createdAt: urlData.createdAt
  });
});

// API: Get all URLs
app.get('/api/urls', (req, res) => {
  const urls = Array.from(urlDatabase.entries()).map(([code, data]) => ({
    shortCode: code,
    ...data
  }));

  res.json({ urls, total: urls.length });
});

// Redirect to original URL
app.get('/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  const urlData = urlDatabase.get(shortCode);

  if (!urlData) {
    return res.status(404).send('Short URL not found');
  }

  // Increment click counter
  urlData.clicks++;

  res.redirect(urlData.originalUrl);
});

app.listen(PORT, () => {
  console.log(`URL Shortener running on http://localhost:${PORT}`);
});
