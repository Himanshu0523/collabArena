const Redis = require('ioredis');
const logger = require('./logger');

let redis = null;
let isRedisConnected = false;

function createRedisClient() {
  const client = new Redis({
    host: process.env.REDIS_HOST || 'localhost',
    port: process.env.REDIS_PORT || 6379,
    password: process.env.REDIS_PASSWORD || "",
    maxRetriesPerRequest: 3,
    retryStrategy: (times) => {
      if (times > 5) {
        logger.warn('Redis: Max retries reached. Running without Redis.');
        return null; // Stop retrying
      }
      const delay = Math.min(times * 500, 3000);
      return delay;
    },
    lazyConnect: true, // Don't connect immediately
  });

  client.on('connect', () => {
    isRedisConnected = true;
    logger.info('Redis connected');
  });

  client.on('error', (err) => {
    isRedisConnected = false;
    // Only log once, not every retry
    if (err.code === 'ECONNREFUSED') {
      logger.warn('Redis unavailable - running without Redis cache');
    }
  });

  client.on('close', () => {
    isRedisConnected = false;
  });

  return client;
}

function getRedisClient() {
  if (!redis) {
    redis = createRedisClient();
    // Attempt to connect but don't crash if it fails
    redis.connect().catch(() => {
      logger.warn('Redis: Initial connection failed. Running without Redis.');
    });
  }
  return redis;
}

function isRedisAvailable() {
  return isRedisConnected;
}

module.exports = { getRedisClient, isRedisAvailable };