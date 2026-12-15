import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'data');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

fs.mkdirSync(DATA_DIR, { recursive: true });

const dbPath = path.join(DATA_DIR, 'enquiries.db');
const db = new DatabaseSync(dbPath);

db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_code TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    service TEXT NOT NULL,
    preferred_date TEXT NOT NULL,
    location TEXT NOT NULL,
    duration TEXT NOT NULL,
    budget TEXT,
    message TEXT,
    status TEXT NOT NULL DEFAULT 'enquiry_received',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS contact_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_code TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'received',
    created_at TEXT NOT NULL
  );
`);

const ALLOWED_SERVICES = new Set([
  'Wedding',
  'Pre-Wedding',
  'Portrait',
  'Nature',
  'Product',
  'Street',
  'Political/Event',
  'Other',
]);

function cleanText(value, maxLength = 500) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidPhone(phone) {
  const digits = phone.replace(/[\s\-().+]/g, '');
  return /^\d{10,15}$/.test(digits);
}

function isValidDate(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime());
}

function generateReference(prefix) {
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  return `${prefix}-${datePart}-${token}`;
}

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);
app.use(cors());
app.use(express.json({ limit: '32kb' }));

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many enquiries submitted from this connection. Please wait a few minutes or contact via WhatsApp.',
  },
});

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    studio: 'IMAGEFACTOR_Y',
    photographer: 'Sanchay Verma',
    storage: 'sqlite',
  });
});

app.post('/api/bookings', enquiryLimiter, (req, res) => {
  try {
    const fullName = cleanText(req.body?.fullName, 120);
    const phone = cleanText(req.body?.phone, 30);
    const email = cleanText(req.body?.email, 160);
    const service = cleanText(req.body?.service, 60);
    const preferredDate = cleanText(req.body?.preferredDate, 20);
    const location = cleanText(req.body?.location, 200);
    const duration = cleanText(req.body?.duration, 100);
    const budget = cleanText(req.body?.budget, 100);
    const message = cleanText(req.body?.message, 2000);

    const fieldErrors = {};
    if (fullName.length < 2) fieldErrors.fullName = 'Please enter your full name.';
    if (!isValidPhone(phone)) fieldErrors.phone = 'Please enter a valid 10-15 digit phone number.';
    if (!isValidEmail(email)) fieldErrors.email = 'Please enter a valid email address.';
    if (!ALLOWED_SERVICES.has(service)) fieldErrors.service = 'Please select a valid photography service.';
    if (!isValidDate(preferredDate)) fieldErrors.preferredDate = 'Please select a valid shoot date.';
    if (location.length < 2) fieldErrors.location = 'Please provide the shoot location.';
    if (duration.length < 1) fieldErrors.duration = 'Please specify the estimated hours or days.';

    if (Object.keys(fieldErrors).length > 0) {
      return res.status(400).json({
        error: 'Please check the highlighted booking fields.',
        fieldErrors,
      });
    }

    const referenceCode = generateReference('IFY');
    const createdAt = new Date().toISOString();

    const stmt = db.prepare(`
      INSERT INTO bookings (
        reference_code, full_name, phone, email, service,
        preferred_date, location, duration, budget, message, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'enquiry_received', ?)
    `);

    stmt.run(
      referenceCode,
      fullName,
      phone,
      email,
      service,
      preferredDate,
      location,
      duration,
      budget || null,
      message || null,
      createdAt
    );

    return res.status(201).json({
      success: true,
      referenceCode,
      createdAt,
      message: 'Your shoot enquiry has been recorded. Continue on WhatsApp or call directly to finalize availability.',
    });
  } catch (err) {
    console.error('Error saving booking enquiry:', err);
    return res.status(500).json({
      error: 'Unable to record booking enquiry right now. Please use WhatsApp or call +91 7070948397 directly.',
    });
  }
});

app.post('/api/contact', enquiryLimiter, (req, res) => {
  try {
    const fullName = cleanText(req.body?.fullName, 120);
    const phone = cleanText(req.body?.phone, 30);
    const email = cleanText(req.body?.email, 160);
    const subject = cleanText(req.body?.subject, 160) || 'General Enquiry';
    const message = cleanText(req.body?.message, 2000);

    const fieldErrors = {};
    if (fullName.length < 2) fieldErrors.fullName = 'Please enter your name.';
    if (!isValidPhone(phone)) fieldErrors.phone = 'Please enter a valid phone number.';
    if (!isValidEmail(email)) fieldErrors.email = 'Please enter a valid email address.';
    if (message.length < 5) fieldErrors.message = 'Please share a brief message.';

    if (Object.keys(fieldErrors).length > 0) {
      return res.status(400).json({
        error: 'Please check the highlighted fields.',
        fieldErrors,
      });
    }

    const referenceCode = generateReference('MSG');
    const createdAt = new Date().toISOString();

    const stmt = db.prepare(`
      INSERT INTO contact_messages (
        reference_code, full_name, phone, email, subject, message, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, 'received', ?)
    `);

    stmt.run(referenceCode, fullName, phone, email, subject, message, createdAt);

    return res.status(201).json({
      success: true,
      referenceCode,
      createdAt,
      message: 'Enquiry received. You can also connect immediately on WhatsApp or by phone.',
    });
  } catch (err) {
    console.error('Error saving contact message:', err);
    return res.status(500).json({
      error: 'Unable to save message right now. Please connect on WhatsApp or call +91 7070948397.',
    });
  }
});

if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('/{*splat}', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`IMAGEFACTOR_Y server listening on http://localhost:${PORT}`);
});
