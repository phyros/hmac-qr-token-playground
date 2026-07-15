// server/__tests__/crypto.test.js
const { createToken, decodeToken } = require('../utils/crypto');
const { getDeviceById } = require('../config/devices');
const replayCache = require('../cache/replayCache');

describe('QR Access Token Testing Platform - Crypto & Validation', () => {
  const memberId = 'AB123456789XY';
  const deviceId = 2;
  const validity = 60; // 60 seconds
  const issuedAt = Math.floor(Date.now() / 1000);

  afterAll(() => {
    replayCache.destroy();
  });

  test('Should generate a token with correct byte size (including length prefix)', () => {
    const result = createToken({
      memberId,
      deviceId,
      validity,
      issuedAt,
    });

    const tokenBuf = Buffer.from(result.tokenStr, 'base64url');
    
    // Binary layout:
    // Version: 1 byte
    // Key ID: 2 bytes
    // Member ID Length: 1 byte
    // Member ID: 13 bytes
    // Issue Timestamp: 4 bytes
    // Validity Seconds: 2 bytes
    // Nonce: 4 bytes
    // HMAC: 12 bytes
    // Total = 39 bytes
    expect(tokenBuf.length).toBe(39);
    expect(result.tokenStr.length).toBeLessThan(100);
    expect(result.tokenStr.length).toBe(52); // 39 bytes base64url length is 52 characters
    expect(typeof result.retries).toBe('number');
    expect(result.retries).toBeGreaterThanOrEqual(0);
  });

  test('Should correctly decode the generated token payload values', () => {
    const result = createToken({
      memberId,
      deviceId,
      validity,
      issuedAt,
    });

    const decoded = decodeToken(result.tokenStr);
    expect(decoded.success).toBe(true);
    expect(decoded.version).toBe(1);
    expect(decoded.keyId).toBe(2); // Device 2 uses Key ID 2
    expect(decoded.memberId.trim()).toBe(memberId);
    expect(decoded.issuedAt).toBe(issuedAt);
    expect(decoded.validity).toBe(validity);
    expect(decoded.nonceHex).toBe(result.nonceHex);
    expect(decoded.hmacHex).toBe(result.hmacHex);
  });

  test('Should detect replay attempts when same nonce is sent again', () => {
    const result = createToken({
      memberId,
      deviceId,
      validity,
      issuedAt,
    });

    const expiresAt = issuedAt + validity;
    
    // First time should not be replay
    const isReplay1 = replayCache.checkAndStore(result.nonceHex, expiresAt);
    expect(isReplay1).toBe(false);

    // Second time should trigger replay detected
    const isReplay2 = replayCache.checkAndStore(result.nonceHex, expiresAt);
    expect(isReplay2).toBe(true);
  });

  test('Should never include hyphen "-" or underscore "_" characters in the generated tokens', () => {
    // Generate 50 tokens to ensure random nonces do not produce hyphens or underscores
    for (let i = 0; i < 50; i++) {
      const result = createToken({
        memberId,
        deviceId,
        validity,
        issuedAt,
      });
      expect(result.tokenStr).not.toContain('-');
      expect(result.tokenStr).not.toContain('_');
      
      const decoded = decodeToken(result.tokenStr);
      expect(decoded.success).toBe(true);
    }
  });

  test('Should not include hyphen "-" or underscore "_" in bloated tokens and should decode successfully', () => {
    for (let i = 0; i < 20; i++) {
      const result = createToken({
        memberId,
        deviceId,
        validity,
        issuedAt,
        extraBytes: 50,
      });
      expect(result.tokenStr).not.toContain('-');
      expect(result.tokenStr).not.toContain('_');
      
      const decoded = decodeToken(result.tokenStr);
      expect(decoded.success).toBe(true);
      expect(decoded.memberId.trim()).toBe(memberId);
    }
  });
});
