# Woof Dost

## Commands

npm install
npm run dev
npm run build
npm run preview

## Vercel deployment

Build command: npm run build
Output directory: dist
API: api/orders Vercel serverless function
Routes: vercel.json handles filesystem requests first, then SPA fallback to /index.html

## Demo order storage

Orders are saved in the browser localStorage for this demo.
