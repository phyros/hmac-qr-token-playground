// server/utils/crypto.js
const crypto = require('crypto');
const { getDeviceById } = require('../config/devices');

/**
 * Creates a token buffer and base64url string according to the specification.
 *
 * Binary Layout (Updated to support variable-length Member ID):
 * - Version: 1 byte (uint8)
 * - Key ID: 2 bytes (uint16BE)
 * - Member ID Length: 1 byte (uint8)
 * - Member ID: Variable length (string / ASCII)
 * - Issue Timestamp: 4 bytes (uint32BE)
 * - Validity Seconds: 2 bytes (uint16BE)
 * - Nonce: 4 bytes (Buffer)
 * - HMAC: 12 bytes (Buffer, first 12 bytes of HMAC-SHA256)
 */
function createToken({ memberId, deviceId, validity, issuedAt, manualNonce, customSecret, extraBytes }) {
  // 1. Validate inputs
  if (!memberId || typeof memberId !== 'string') {
    throw new Error('Member ID must be a valid string.');
  }
  const device = getDeviceById(deviceId);
  if (!device) {
    throw new Error(`Unknown device ID: ${deviceId}`);
  }

  // 2. Prepare fields
  const version = 1;
  const keyId = device.keyId;
  const issueTime = parseInt(issuedAt, 10);
  const validitySec = parseInt(validity, 10);
  const memberIdBuf = Buffer.from(memberId, 'ascii');
  const memberIdLen = memberIdBuf.length;

  if (memberIdLen > 255) {
    throw new Error('Member ID is too long (max 255 bytes).');
  }

  const headerLen = 4; // Version(1) + KeyID(2) + MemberIDLen(1)
  const trailerLen = 10; // IssueTime(4) + Validity(2) + Nonce(4)
  const trailerOffset = headerLen + memberIdLen;

  let nonceBuf;
  let tokenBuf;
  let tokenStr;
  let hmacTruncated;
  let attempts = 0;

  do {
    // Nonce: 4 bytes
    if (manualNonce) {
      if (typeof manualNonce === 'string') {
        // Expecting hex string
        nonceBuf = Buffer.from(manualNonce, 'hex');
        if (nonceBuf.length !== 4) {
          throw new Error('Manual nonce must be a 4-byte hex string (8 hex chars).');
        }
      } else if (Buffer.isBuffer(manualNonce)) {
        nonceBuf = manualNonce;
      } else {
        nonceBuf = Buffer.alloc(4);
        nonceBuf.writeUInt32BE(parseInt(manualNonce, 10), 0);
      }
    } else {
      nonceBuf = crypto.randomBytes(4);
    }

    // 3. Allocate buffer for the pre-HMAC payload
    const payloadBuf = Buffer.alloc(headerLen + memberIdLen + trailerLen);

    payloadBuf.writeUInt8(version, 0);
    payloadBuf.writeUInt16BE(keyId, 1);
    payloadBuf.writeUInt8(memberIdLen, 3);
    memberIdBuf.copy(payloadBuf, 4);

    payloadBuf.writeUInt32BE(issueTime, trailerOffset);
    payloadBuf.writeUInt16BE(validitySec, trailerOffset + 4);
    nonceBuf.copy(payloadBuf, trailerOffset + 6, 0, 4);

    // 4. Calculate HMAC-SHA256 and truncate to 12 bytes
    const secretKey = customSecret ? Buffer.from(customSecret, 'hex') : Buffer.from(device.secret, 'hex');
    const hmacFull = crypto.createHmac('sha256', secretKey).update(payloadBuf).digest();
    hmacTruncated = hmacFull.subarray(0, 12);

    // 5. Build full token buffer
    tokenBuf = Buffer.concat([payloadBuf, hmacTruncated]);

    // Append extraBytes padding if requested
    if (extraBytes && parseInt(extraBytes, 10) > 0) {
      const extraCount = parseInt(extraBytes, 10);
      const dummyBuf = Buffer.alloc(extraCount, 0);
      tokenBuf = Buffer.concat([tokenBuf, dummyBuf]);
    }

    tokenStr = tokenBuf.toString('base64url');
    attempts++;
  } while ((tokenStr.includes('-') || tokenStr.includes('_')) && !manualNonce && attempts < 100);

  return {
    buffer: tokenBuf,
    tokenStr,
    nonceHex: nonceBuf.toString('hex').toUpperCase(),
    hmacHex: hmacTruncated.toString('hex').toUpperCase(),
    retries: attempts - 1,
  };
}

/**
 * Decodes and parses a token string.
 * @param {string} tokenStr - Base64URL encoded token
 * @returns {object} - Parsed payload and validation details
 */
function decodeToken(tokenStr) {
  try {
    const tokenBuf = Buffer.from(tokenStr, 'base64url');

    if (tokenBuf.length < 14) {
      return { success: false, reason: 'Token too short to parse minimum header' };
    }

    // Extract fields
    const version = tokenBuf.readUInt8(0);
    const keyId = tokenBuf.readUInt16BE(1);
    const memberIdLen = tokenBuf.readUInt8(3);

    const minRequiredLen = 4 + memberIdLen + 22; // Header(4) + Member(L) + Trailer(10) + HMAC(12)
    if (tokenBuf.length < minRequiredLen) {
      return { success: false, reason: `Token size mismatch. Expected at least ${minRequiredLen} bytes, got ${tokenBuf.length}` };
    }

    const memberId = tokenBuf.toString('ascii', 4, 4 + memberIdLen);
    
    const trailerOffset = 4 + memberIdLen;
    const issuedAt = tokenBuf.readUInt32BE(trailerOffset);
    const validity = tokenBuf.readUInt16BE(trailerOffset + 4);
    const nonceBuf = tokenBuf.subarray(trailerOffset + 6, trailerOffset + 10);
    const nonceHex = nonceBuf.toString('hex').toUpperCase();

    // The rest is HMAC (12 bytes) - ignore any trailing padding/extraBytes
    const hmacBuf = tokenBuf.subarray(trailerOffset + 10, trailerOffset + 22);
    const hmacHex = hmacBuf.toString('hex').toUpperCase();

    return {
      success: true,
      version,
      keyId,
      memberId,
      issuedAt,
      validity,
      nonceHex,
      hmacHex,
      rawPayload: tokenBuf.subarray(0, trailerOffset + 10),
      rawHmac: hmacBuf,
      length: tokenBuf.length,
    };
  } catch (err) {
    return { success: false, reason: 'Malformed token structure: ' + err.message };
  }
}

module.exports = {
  createToken,
  decodeToken,
};
