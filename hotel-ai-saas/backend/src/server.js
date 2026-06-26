require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');

const whatsappRoutes = require('./routes/whatsapp.routes');
const { getPrisma } = require('./prismaClient');
const analyticsRoutes = require('./routes/analytics.routes');
const bookingRoutes = require('./routes/booking.routes');

// TODO B/C scaffolding routes (phase-1 placeholders)
const availabilityRoutes = require('./routes/availability.routes');
const paymentRoutes = require('./routes/payment.routes');
const complaintRoutes = require('./routes/complaint.routes');
const handoffRoutes = require('./routes/handoff.routes');
const voiceRoutes = require('./routes/voice.routes');
const bookingConfirmationRoutes = require('./routes/bookingConfirmation.routes');
const reportRoutes = require('./routes/report.routes');
const chatRoutes = require('./routes/chat.routes');
const crmRoutes = require('./routes/crm.routes');

const { errorHandler } = require('./middleware/errorHandler');

const { tenantMiddleware } = require('./middleware/tenant.middleware');


const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(errorHandler);
app.use(tenantMiddleware);



// Health
app.get('/health', (_req, res) => res.json({ ok: true }));

// Routes
app.use('/api/whatsapp', whatsappRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/booking', bookingRoutes);

// B channels (phase-1 placeholders)
app.use('/api/availability', availabilityRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/handoff', handoffRoutes);
app.use('/api/voice', voiceRoutes);
app.use('/api/bookings/confirmations', bookingConfirmationRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/crm', crmRoutes);


// Default
app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', '..', 'frontend', 'dist', 'index.html'));
});

const port = process.env.PORT || 5000;
app.locals.prisma = getPrisma();


app.listen(port, () => {
  console.log(`[hotel-ai-saas backend] listening on http://localhost:${port}`);
});

