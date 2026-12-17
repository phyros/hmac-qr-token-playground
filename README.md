# HMAC Signing and Validating

A small web app that shows how HMAC-signed access tokens work, and lets you test your own implementation against a reference one.

It generates compact, signed tokens (shown as QR codes), and validates tokens step by step, showing exactly which check passed or failed and why.

> **For learning and testing only.** The device keys are hardcoded demo values, anyone can sign with their own key, and replayed tokens are reported but not rejected. Do not use this code, or its keys, to protect anything real.

## What you can do with it

- **Learn the idea:** see how a shared secret plus HMAC-SHA256 makes a token that can be checked offline, without a database lookup, and that cannot be changed without the signature breaking.
- **Generate tokens:** choose member ID, device (key), validity, issue time and nonce, and get the token string, its QR code and a breakdown of every field.
- **Validate tokens:** paste a token or scan a QR code with your camera. The validator decodes it, recomputes the HMAC, checks the time window and looks the nonce up in a replay cache.
- **Test your implementation:** write a generator in any language from the spec, then paste its tokens into the validator. Or generate tokens here and check them with your own validator.
- **Try failure cases:** expired tokens, tokens issued in the future, wrong keys (custom secret override), edited bytes, extra trailing bytes and replays.

The app also contains an **Integration Guide** page with the full spec and reference code in JavaScript and Python. It can be downloaded or printed to PDF.

## Token format (version 1)

Fields are packed into a byte buffer, big-endian, then encoded as base64url.

| Field | Type | Bytes |
|---|---|---|
| Version | uint8 (always `1`) | 1 |
| Key ID | uint16 | 2 |
| Member ID length (L) | uint8 | 1 |
| Member ID | ASCII, letters and digits | L (max 255) |
| Issued at | uint32, Unix seconds | 4 |
| Validity | uint16, seconds | 2 |
| Nonce | random bytes | 4 |
| HMAC | first 12 bytes of HMAC-SHA256 over all fields above | 12 |

Total size is `26 + L` bytes. With a 13-character member ID that is 39 bytes, or 52 characters.

The generator picks a new random nonce until the encoded token contains no `-` or `_`, so it uses only letters and digits.

## How validation works

1. Decode the base64url string and read the fields.
2. Find the device key by Key ID (or use the custom secret, if one is given).
3. Recompute the HMAC over the payload and compare it with the 12 bytes in the token.
4. Reject the token if it was issued in the future or has expired.
5. Check the nonce against an in-memory replay cache and report whether it was already used.

## Running it

Requires Node.js 18 or newer.

```bash
npm run install-all   # install client and server dependencies
npm run build         # build the React client
npm start             # serve app and API on http://localhost:3000
```

### Development mode

Run the API and the Vite dev server in two terminals. Vite serves on port 3000 and forwards `/api` to port 4000.

```bash
# terminal 1
cd server && PORT=4000 npm run dev

# terminal 2
cd client && npm run dev
```

### Tests

```bash
cd server && npm test                      # unit tests for token packing, decoding and replay detection
cd server && node verify_endpoints.js      # end-to-end checks against a running server
```

## API

### `POST /api/token/create`

```json
{
  "memberId": "AB123456789XY",
  "deviceId": 2,
  "validity": 60,
  "issuedAt": 1784102400,
  "manualNonce": "8A35CF12",
  "extraBytes": 0,
  "customSecret": "00112233445566778899AABBCCDDEEFF"
}
```

`manualNonce`, `extraBytes` and `customSecret` are optional. Returns the token, its length, a QR code image (data URL) and the decoded fields.

### `POST /api/token/validate`

```json
{ "token": "...", "customSecret": "optional hex key" }
```

Returns `valid`, a `reason` when invalid (`Unknown device`, `Invalid HMAC`, `Issued in future`, `Expired`, or a parse error), and a `details` object with the expected and actual HMAC, time remaining and replay status.

## Demo keys

Three demo devices are defined in `server/config/devices.js` (Key IDs 1 to 3). Their keys are public, so never reuse them anywhere else.

## License

[MIT](LICENSE)
