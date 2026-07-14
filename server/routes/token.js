// server/routes/token.js
const express = require('express');
const router = express.Router();
const QRCode = require('qrcode');
const { createToken, decodeToken } = require('../utils/crypto');
const { getDeviceById, devices } = require('../config/devices');
const replayCache = require('../cache/replayCache');

// POST /api/token/create
router.post('/create', async (req, res) => {
  try {
    const { memberId, deviceId, validity, issuedAt, manualNonce, extraBytes } = req.body;

    // Validate Member ID rules at API level: Allow alphanumeric of any length
    if (!memberId || typeof memberId !== 'string' || !/^[A-Za-z0-9]+$/.test(memberId)) {
      return res.status(400).json({ error: 'Member ID must be an alphanumeric string.' });
    }

    // Convert types if they are sent as strings
    const devId = parseInt(deviceId, 10);
    const val = parseInt(validity, 10);
    const iss = parseInt(issuedAt, 10);

    // Create the token using our crypto utility
    const tokenData = createToken({
      memberId,
      deviceId: devId,
      validity: val,
      issuedAt: iss,
      manualNonce,
    });

    let finalTokenStr = tokenData.tokenStr;
    let finalLength = tokenData.buffer.length;

    // Artificially increase payload for long token testing if requested
    if (extraBytes && parseInt(extraBytes, 10) > 0) {
      const extraCount = parseInt(extraBytes, 10);
      const dummyBuf = Buffer.alloc(extraCount, 0); // extra zero bytes
      const bloatedBuf = Buffer.concat([tokenData.buffer, dummyBuf]);
      finalTokenStr = bloatedBuf.toString('base64url');
      finalLength = bloatedBuf.length;
    }

    // Return the raw token string in the 'qr' field instead of a base64 image data URL
    // as per: "Give me The QR string not a QR image format."
    const qrFieldVal = finalTokenStr;

    return res.json({
      token: finalTokenStr,
      length: finalTokenStr.length, // Base64URL string length
      qr: qrFieldVal,
      // Include metadata for payload details display in generator
      details: {
        version: 1,
        deviceId: devId,
        memberId,
        issuedAt: iss,
        expiresAt: iss + val,
        validity: val,
        nonce: tokenData.nonceHex,
        hmac: tokenData.hmacHex,
      },
    });
  } catch (error) {
    console.error('Error creating token:', error);
    return res.status(500).json({ error: error.message });
  }
});

// POST /api/token/validate
router.post('/validate', async (req, res) => {
  try {
    const { token } = req.body;
    if (!token || typeof token !== 'string') {
      return res.status(400).json({ error: 'Token is required' });
    }

    // Decode token bytes
    const decoded = decodeToken(token);
    if (!decoded.success) {
      return res.json({
        valid: false,
        memberId: null,
        deviceId: null,
        keyId: null,
        issuedAt: null,
        expiresAt: null,
        reason: decoded.reason,
      });
    }

    const { version, keyId, memberId, issuedAt, validity, nonceHex, hmacHex, rawPayload, rawHmac } = decoded;

    // 1. Check Device
    // Find device that uses this key ID
    const device = devices.find((d) => d.keyId === keyId);
    if (!device) {
      return res.json({
        valid: false,
        memberId: memberId.trim(),
        deviceId: null,
        keyId,
        issuedAt,
        expiresAt: issuedAt + validity,
        reason: 'Unknown device',
        details: {
          version,
          keyId,
          deviceId: null,
          deviceName: 'Unknown',
          memberId: memberId.trim(),
          issuedAt,
          expiresAt: issuedAt + validity,
          validity,
          nonce: nonceHex,
          expectedHmac: 'N/A',
          actualHmac: hmacHex,
          hmacStatus: 'Mismatch',
        },
      });
    }

    // 2. Validate HMAC
    const crypto = require('crypto');
    const secretKey = Buffer.from(device.secret, 'hex');
    const expectedHmacFull = crypto.createHmac('sha256', secretKey).update(rawPayload).digest();
    const expectedHmacTruncated = expectedHmacFull.subarray(0, 12);
    const expectedHmacHex = expectedHmacTruncated.toString('hex').toUpperCase();

    const hmacMatch = hmacHex === expectedHmacHex;
    if (!hmacMatch) {
      return res.json({
        valid: false,
        memberId: memberId.trim(),
        deviceId: device.deviceId,
        keyId,
        issuedAt,
        expiresAt: issuedAt + validity,
        reason: 'Invalid HMAC',
        details: {
          version,
          keyId,
          deviceId: device.deviceId,
          deviceName: `Device ${device.deviceId}`,
          memberId: memberId.trim(),
          issuedAt,
          expiresAt: issuedAt + validity,
          validity,
          nonce: nonceHex,
          expectedHmac: expectedHmacHex,
          actualHmac: hmacHex,
          hmacStatus: 'Mismatch',
        },
      });
    }

    // 3. Time Validation
    const currentTimeSec = Math.floor(Date.now() / 1000);
    const expiresAt = issuedAt + validity;

    // Check future timestamps
    if (issuedAt > currentTimeSec) {
      return res.json({
        valid: false,
        memberId: memberId.trim(),
        deviceId: device.deviceId,
        keyId,
        issuedAt,
        expiresAt,
        reason: 'Issued in future',
        details: {
          version,
          keyId,
          deviceId: device.deviceId,
          deviceName: `Device ${device.deviceId}`,
          memberId: memberId.trim(),
          issuedAt,
          expiresAt,
          validity,
          nonce: nonceHex,
          expectedHmac: expectedHmacHex,
          actualHmac: hmacHex,
          hmacStatus: 'Match',
          currentTime: currentTimeSec,
          timeRemaining: expiresAt - currentTimeSec,
          replayStatus: 'Not Checked',
        },
      });
    }

    // Check expiration
    if (currentTimeSec >= expiresAt) {
      return res.json({
        valid: false,
        memberId: memberId.trim(),
        deviceId: device.deviceId,
        keyId,
        issuedAt,
        expiresAt,
        reason: 'Expired',
        details: {
          version,
          keyId,
          deviceId: device.deviceId,
          deviceName: `Device ${device.deviceId}`,
          memberId: memberId.trim(),
          issuedAt,
          expiresAt,
          validity,
          nonce: nonceHex,
          expectedHmac: expectedHmacHex,
          actualHmac: hmacHex,
          hmacStatus: 'Match',
          currentTime: currentTimeSec,
          timeRemaining: expiresAt - currentTimeSec,
          replayStatus: 'Not Checked',
        },
      });
    }

    // 4. Replay Prevention Cache (Query only, do not block validation)
    const isReplay = replayCache.checkAndStore(nonceHex, expiresAt);

    // If we passed all checks
    return res.json({
      valid: true,
      memberId: memberId.trim(),
      deviceId: device.deviceId,
      keyId,
      issuedAt,
      expiresAt,
      reason: null,
      details: {
        version,
        keyId,
        deviceId: device.deviceId,
        deviceName: `Device ${device.deviceId}`,
        memberId: memberId.trim(),
        issuedAt,
        expiresAt,
        validity,
        nonce: nonceHex,
        expectedHmac: expectedHmacHex,
        actualHmac: hmacHex,
        hmacStatus: 'Match',
        currentTime: currentTimeSec,
        timeRemaining: expiresAt - currentTimeSec,
        replayStatus: isReplay ? 'Already Used' : 'Not Used',
      },
    });
  } catch (error) {
    console.error('Error validating token:', error);
    return res.status(500).json({ error: error.message });
  }
});

module.exports = router;
