# CORS Anywhere Proxy (Railway)

This is a simple deployment of [CORS Anywhere](https://github.com/Rob--W/cors-anywhere) to Railway.

## Usage

1. Deploy this repo to Railway.
2. Railway will give you a domain like:
   ```
   https://<your-service>.up.railway.app
   ```
3. To proxy a request, prefix the URL with your domain:
   ```
   https://<your-service>.up.railway.app/https://blooketbot.schoolcheats.net/join
   ```

Supports GET, POST, custom headers, etc.
