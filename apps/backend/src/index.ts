import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import pino from 'pino';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const logger = pino();

app.use(helmet());
app.use(cors({ origin: ['http://localhost:3000'], credentials: true }));
app.use(express.json());

app.get('/api/healthz', (req, res) => res.json({ status: 'ok' }));

// ...existing code...
// Import and use route modules here

const port = process.env.PORT || 8080;
app.listen(port, () => logger.info(`API listening on port ${port}`));
