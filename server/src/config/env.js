import dotenv from 'dotenv';

dotenv.config();

const parseNumber = (value, fallback) => {
  const parsed = Number.parseInt(value ?? '', 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

const parseOrigins = (value) => {
  if (!value) {
    return ['http://localhost:5173'];
  }

  return value
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
};

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: (process.env.NODE_ENV || 'development') === 'production',
  port: parseNumber(process.env.PORT, 5000),
  clientOrigins: parseOrigins(process.env.CLIENT_ORIGIN),
  mongodbUri: (process.env.MONGODB_URI || '').trim(),
  mongoConnectTimeoutMs: parseNumber(process.env.MONGO_CONNECT_TIMEOUT_MS, 3000),
};
