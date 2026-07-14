// server/config/devices.js
// In‑memory device configuration. Each device has a unique Key ID and a secret used for HMAC.

const devices = [
  {
    deviceId: 1,
    keyId: 1,
    // Example secret (hex string). In a real system this would be securely stored.
    secret: '9F4A1B2C3D4E5F60718293A4B5C6D7E8',
  },
  {
    deviceId: 2,
    keyId: 2,
    secret: 'AB3912CD34EF5678901234567890ABCD',
  },
  {
    deviceId: 3,
    keyId: 3,
    secret: '81CE9F0A1B2C3D4E5F6A7B8C9D0E1F2A',
  },
];

function getDeviceById(id) {
  return devices.find((d) => d.deviceId === id);
}

module.exports = { devices, getDeviceById };
