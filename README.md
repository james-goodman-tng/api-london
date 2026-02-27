# London Time API

API service that provides current time information for London timezone.

## Endpoint

- `GET /time` - Returns current London time
- `GET /health` - Health check endpoint

## Running Locally

```bash
npm install
npm start
```

## Running with Docker

```bash
docker build -t api-london .
docker run -p 3002:3002 api-london
```