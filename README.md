# URL Shortener

간단한 URL 단축 서비스입니다. Express.js로 만들어졌으며 in-memory 저장소를 사용합니다.

## Features

- URL 단축 (자동 생성 또는 커스텀 코드)
- 단축 URL로 리다이렉트
- 클릭 수 추적
- 간단한 웹 UI
- RESTful API

## Quick Start

```bash
# Install dependencies
npm install

# Start server
npm start

# Development mode (auto-reload)
npm run dev
```

서버가 `http://localhost:3000`에서 실행됩니다.

## API Documentation

### 1. URL 단축하기

**Endpoint:** `POST /api/shorten`

**Request Body:**
```json
{
  "url": "https://example.com/very/long/url",
  "customCode": "my-code" // 선택사항
}
```

**Response:**
```json
{
  "success": true,
  "shortCode": "abc123",
  "shortUrl": "http://localhost:3000/abc123",
  "originalUrl": "https://example.com/very/long/url"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/shorten \
  -H "Content-Type: application/json" \
  -d '{"url": "https://google.com"}'
```

### 2. 통계 조회

**Endpoint:** `GET /api/stats/:shortCode`

**Response:**
```json
{
  "shortCode": "abc123",
  "originalUrl": "https://example.com",
  "clicks": 42,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

**Example:**
```bash
curl http://localhost:3000/api/stats/abc123
```

### 3. 모든 URL 조회

**Endpoint:** `GET /api/urls`

**Response:**
```json
{
  "urls": [
    {
      "shortCode": "abc123",
      "originalUrl": "https://example.com",
      "clicks": 42,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "total": 1
}
```

### 4. 리다이렉트

**Endpoint:** `GET /:shortCode`

단축 URL에 접속하면 원본 URL로 리다이렉트됩니다.

**Example:**
```bash
# 브라우저에서 접속 또는
curl -L http://localhost:3000/abc123
```

## Tech Stack

- **Backend:** Express.js
- **Storage:** In-memory (Map)
- **Frontend:** Vanilla HTML/CSS/JavaScript
- **ID Generation:** nanoid

## Deployment

### Vercel

1. GitHub에 푸시
2. Vercel에서 import
3. Build Command: (비워두기)
4. Output Directory: (비워두기)
5. Deploy

### Railway / Render

1. GitHub 연결
2. Build Command: `npm install`
3. Start Command: `npm start`
4. Deploy

## Limitations

- In-memory 저장소 사용 (서버 재시작 시 데이터 소실)
- 프로덕션 환경에서는 Redis, MongoDB 등으로 전환 권장
- Rate limiting 미구현
- 인증/권한 관리 미구현

## License

MIT
