import mongoose from 'mongoose';
import { env } from './env.js';

const READY_STATE_LABELS = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

let lastConnectionIssue = null;
let listenersAttached = false;

const sanitizeDbMessage = (error) => {
  if (!error) {
    return null;
  }

  if (
    error.name === 'MongooseServerSelectionError' ||
    error.name === 'MongoServerSelectionError' ||
    error.name === 'MongoNetworkError'
  ) {
    return 'MongoDB server is unreachable. Verify that the database is running and MONGODB_URI is accurate.';
  }

  if (error.name === 'MongoParseError') {
    return 'MONGODB_URI appears to be malformed. Check your environment configuration.';
  }

  return 'MongoDB connection failed.';
};

const attachConnectionListeners = () => {
  if (listenersAttached) {
    return;
  }

  mongoose.connection.on('connected', () => {
    lastConnectionIssue = null;
    console.info('[database] Connected to MongoDB.');
  });

  mongoose.connection.on('disconnected', () => {
    if (!lastConnectionIssue) {
      lastConnectionIssue = 'MongoDB connection is currently disconnected.';
    }
    console.warn('[database] Disconnected from MongoDB.');
  });

  mongoose.connection.on('error', (error) => {
    const nextMessage = sanitizeDbMessage(error);
    if (
      !lastConnectionIssue ||
      lastConnectionIssue === 'MongoDB connection is currently disconnected.' ||
      lastConnectionIssue === 'MongoDB connection failed.'
    ) {
      lastConnectionIssue = nextMessage;
    }
    console.error(`[database] ${nextMessage}`);
  });

  listenersAttached = true;
};

export const connectDatabase = async () => {
  attachConnectionListeners();

  if (!env.mongodbUri) {
    lastConnectionIssue = 'MONGODB_URI is not configured in the environment.';
    console.warn(`[database] ${lastConnectionIssue} Server will run in degraded mode.`);
    return false;
  }

  try {
    await mongoose.connect(env.mongodbUri, {
      serverSelectionTimeoutMS: env.mongoConnectTimeoutMs,
      connectTimeoutMS: env.mongoConnectTimeoutMs,
    });
    lastConnectionIssue = null;
    return true;
  } catch (error) {
    const nextMessage = sanitizeDbMessage(error);
    if (
      !lastConnectionIssue ||
      lastConnectionIssue === 'MongoDB connection is currently disconnected.' ||
      nextMessage !== 'MongoDB connection failed.'
    ) {
      lastConnectionIssue = nextMessage;
    }
    console.warn(
      `[database] ${lastConnectionIssue} Server will continue running in degraded mode.`
    );
    return false;
  }
};

export const disconnectDatabase = async () => {
  if (mongoose.connection.readyState === 0) {
    return;
  }

  await mongoose.disconnect();
};

export const getDatabaseStatus = () => {
  const readyState = mongoose.connection.readyState;
  const status = READY_STATE_LABELS[readyState] || 'unknown';

  return {
    status,
    readyState,
    configured: Boolean(env.mongodbUri),
    ...(status !== 'connected' && lastConnectionIssue
      ? { message: lastConnectionIssue }
      : {}),
  };
};
