# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

URL Shortener - A simple URL shortening service built with Express.js and in-memory storage.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Storage:** In-memory (JavaScript Map)
- **ID Generation:** nanoid
- **Frontend:** Vanilla HTML/CSS/JavaScript

## Commands

```bash
# Install dependencies
npm install

# Start server (production)
npm start

# Development mode with auto-reload
npm run dev
```

Server runs on `http://localhost:3000`

## Project Structure

```
server.js       - Express server with API endpoints
public/         - Static files (HTML frontend)
  index.html    - Web UI for URL shortening
package.json    - Dependencies and scripts
README.md       - Full API documentation
```

## Architecture

### Backend (server.js)

**Data Storage:**
- `urlDatabase` - Map storing URL mappings with metadata
- Each entry: `{ originalUrl, createdAt, clicks }`

**API Endpoints:**
- `POST /api/shorten` - Create short URL (auto or custom code)
- `GET /api/stats/:shortCode` - Get URL statistics
- `GET /api/urls` - List all URLs
- `GET /:shortCode` - Redirect to original URL (increments clicks)

**Key Features:**
- URL validation using `new URL()`
- Automatic short code generation (6 chars via nanoid)
- Custom code support with collision detection
- Click tracking per short URL

### Frontend (public/index.html)

- Single page web UI
- Fetch API for backend communication
- Gradient purple design
- Copy-to-clipboard functionality
- Real-time error handling

## Deployment Notes

**Current Limitations:**
- In-memory storage (data lost on restart)
- No persistence layer
- No rate limiting
- No authentication

**Production Recommendations:**
- Replace Map with Redis or MongoDB
- Add rate limiting middleware
- Implement authentication for admin endpoints
- Add URL expiration logic
- Set up proper error logging
