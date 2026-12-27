// Local API server so `npm run dev` behaves like Vercel: /api/inquiry → api/inquiry.js
import 'dotenv/config';
import express from 'express';
import handler from '../api/inquiry.js';
import adminAuthHandler from '../api/admin-auth.js';

const app = express();
app.set('trust proxy', true);
app.use(express.json({ limit: '50kb' }));
app.all('/api/inquiry', (req, res) => handler(req, res));
app.all('/api/admin-auth', (req, res) => adminAuthHandler(req, res));

const port = process.env.API_PORT || 3001;
app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
