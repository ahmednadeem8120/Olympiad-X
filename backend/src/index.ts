import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { errorHandler } from './middleware/error.js';

import authRoutes from './routes/auth.routes.js';
import eventRoutes from './routes/events.routes.js';
import regRoutes from './routes/registrations.routes.js';
import ticketRoutes from './routes/tickets.routes.js';
import sportsRoutes from './routes/sports.routes.js';
import schoolRoutes from './routes/schools.routes.js';
import sponsorRoutes from './routes/sponsors.routes.js';
import adminRoutes from './routes/admin.routes.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*' }));
app.use(express.json());

app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/registrations', regRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/sports', sportsRoutes);
app.use('/api/schools', schoolRoutes);
app.use('/api/sponsors', sponsorRoutes);
app.use('/api/admin', adminRoutes);

app.use(errorHandler);

const port = Number(process.env.PORT) || 4000;
app.listen(port, () => console.log(`OLYMPIAD X API on :${port}`));
