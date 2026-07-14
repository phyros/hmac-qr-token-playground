// server/cache/replayCache.js
// In-memory replay cache with automatic cleanup.
// Nonce is stored mapped to its expiration time.
// Since a token is only valid until its expiration time (Issue Timestamp + Validity Seconds),
// we can evict nonces after they expire because even if replayed, they will fail the time validation.

class ReplayCache {
  constructor() {
    this.cache = new Map(); // Map of nonce -> expirationTime (ms)
    // Run cleanup every 30 seconds
    this.cleanupInterval = setInterval(() => this.cleanup(), 30000);
  }

  /**
   * Check if a nonce has been seen. If not, store it.
   * @param {string} nonceHex - Nonce represented as a hex string (or base64/binary)
   * @param {number} expiryTimestampSec - Expiration timestamp in seconds (epoch)
   * @returns {boolean} - true if already seen (replay detected), false if new and stored successfully
   */
  checkAndStore(nonceHex, expiryTimestampSec) {
    const now = Date.now();
    const expiryMs = expiryTimestampSec * 1000;

    // If the token is already expired, we don't strictly need to cache it, but let's check
    if (expiryMs <= now) {
      // It's already expired, so it's invalid anyway.
      // But we can still cache it if needed or just return false.
      // Let's store it if it's not yet expired.
    }

    if (this.cache.has(nonceHex)) {
      return true; // Already seen! Replay!
    }

    // Store it. It should be kept in the cache until its expiration time.
    this.cache.set(nonceHex, expiryMs);
    return false;
  }

  cleanup() {
    const now = Date.now();
    for (const [nonce, expiryMs] of this.cache.entries()) {
      if (now >= expiryMs) {
        this.cache.delete(nonce);
      }
    }
  }

  destroy() {
    clearInterval(this.cleanupInterval);
  }
}

// Export a singleton instance
module.exports = new ReplayCache();
