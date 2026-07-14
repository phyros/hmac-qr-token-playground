// client/src/App.jsx
import React, { useState, useEffect } from 'react';
import { 
  QrCode, 
  ShieldCheck, 
  RefreshCw, 
  Copy, 
  Check, 
  AlertTriangle, 
  Clock, 
  Key, 
  Smartphone, 
  User, 
  Binary, 
  Cpu, 
  FileText, 
  CheckCircle2, 
  XCircle,
  HelpCircle,
  TrendingUp,
  FolderSync,
  Download
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('generator'); // 'generator' | 'validator'
  
  // Shared state: when token is generated, we can auto-fill or copy it to the validator.
  const [lastGeneratedToken, setLastGeneratedToken] = useState('');

  const handleDownloadGuide = () => {
    const guideText = `# QR Authentication Integration Guide

This guide describes how to generate secure, tamper-proof QR member access tokens compatible with our HMAC-SHA256 Token Lifecycle Validator.

## Cryptographic Overview
Tokens are built as a compact, self-contained binary payload. This layout optimizes QR scan speed and ensures high security by appending a truncated 12-byte HMAC-SHA256 signature generated with a secret key.

## 1. Token Binary Layout Spec

| Field Name | Data Type | Byte Length | Byte Offset | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Version** | UInt8 | 1 | 0 | Token structure version. Set to \`1\`. |
| **Key ID** | UInt16BE | 2 | 1 | Identifies the key used for signing. |
| **Member ID Len** | UInt8 | 1 | 3 | Length of the Member ID string. |
| **Member ID** | ASCII String | Variable (L) | 4 | Alphanumeric Member ID payload. |
| **Issue Time** | UInt32BE | 4 | 4 + L | UNIX timestamp of generation (seconds). |
| **Validity** | UInt16BE | 2 | 8 + L | Active TTL duration of the token (seconds). |
| **Nonce** | Buffer | 4 | 10 + L | Random bytes to prevent replay attacks. |
| **HMAC Signature**| Buffer | 12 | 14 + L | Truncated first 12 bytes of HMAC-SHA256. |

*Total Token Size: 26 + L bytes*

---

## 2. Generator Implementation Steps

### Step A: Build the Payload Buffer
Allocate a buffer of size \`14 + L\` bytes (where \`L\` is the length of the Member ID string).
1. Write the **Version** (\`1\`) at offset \`0\` (1 byte).
2. Write the **Key ID** as a Big-Endian 16-bit unsigned integer at offset \`1\` (2 bytes).
3. Write the **Member ID Length** at offset \`3\` (1 byte).
4. Copy the **Member ID** ASCII string starting at offset \`4\` (L bytes).
5. Write the **Issue Timestamp** (seconds since epoch) as a Big-Endian 32-bit unsigned integer at offset \`4 + L\` (4 bytes).
6. Write the **Validity Period** (seconds) as a Big-Endian 16-bit unsigned integer at offset \`8 + L\` (2 bytes).
7. Copy a cryptographically random 4-byte **Nonce** at offset \`10 + L\` (4 bytes).

### Step B: Compute the HMAC Signature
Using the **Secret Key** corresponding to your **Key ID**:
1. Compute the \`HMAC-SHA256\` hash of the entire payload buffer created in Step A.
2. Truncate this hash, extracting the **first 12 bytes** (96 bits).

### Step C: Assemble the Token
1. Concatenate the \`14 + L\` payload buffer and the \`12\` bytes of the truncated HMAC signature to form a final \`26 + L\` byte buffer.
2. Convert the entire buffer into a **Base64URL** (RFC 4648) string.
3. Encode the Base64URL string into a standard QR code image.

---

## 3. Node.js Code Example

\`\`\`javascript
const crypto = require('crypto');

function generateMemberQR({ memberId, keyId, secretHex, validitySeconds }) {
  const version = 1;
  const issueTime = Math.floor(Date.now() / 1000);
  const memberIdBuf = Buffer.from(memberId, 'ascii');
  const memberIdLen = memberIdBuf.length;
  const nonceBuf = crypto.randomBytes(4);

  // Allocate header (4 bytes) + memberId (L bytes) + trailer (10 bytes)
  const payloadBuf = Buffer.alloc(4 + memberIdLen + 10);
  payloadBuf.writeUInt8(version, 0);
  payloadBuf.writeUInt16BE(keyId, 1);
  payloadBuf.writeUInt8(memberIdLen, 3);
  memberIdBuf.copy(payloadBuf, 4);

  const trailerOffset = 4 + memberIdLen;
  payloadBuf.writeUInt32BE(issueTime, trailerOffset);
  payloadBuf.writeUInt16BE(validitySeconds, trailerOffset + 4);
  nonceBuf.copy(payloadBuf, trailerOffset + 6, 0, 4);

  // Calculate HMAC-SHA256 and truncate to 12 bytes
  const secretKey = Buffer.from(secretHex, 'hex');
  const hmac = crypto.createHmac('sha256', secretKey).update(payloadBuf).digest();
  const truncatedHmac = hmac.subarray(0, 12);

  // Combine payload and HMAC
  const tokenBuf = Buffer.concat([payloadBuf, truncatedHmac]);

  // Convert to Base64URL
  return tokenBuf.toString('base64url');
}
\`\`\`

## 4. Python Code Example

\`\`\`python
import time
import os
import hmac
import hashlib
import base64

def generate_member_qr(member_id: str, key_id: int, secret_hex: str, validity_seconds: int) -> str:
    version = 1
    issue_time = int(time.time())
    member_id_bytes = member_id.encode('ascii')
    member_id_len = len(member_id_bytes)
    nonce = os.urandom(4)
    
    # Pack header (version 1B, key_id 2B, member_id_len 1B)
    header = bytes([version]) + key_id.to_bytes(2, byteorder='big') + bytes([member_id_len])
    
    # Pack trailer (issued_at 4B, validity 2B, nonce 4B)
    trailer = issue_time.to_bytes(4, byteorder='big') + validity_seconds.to_bytes(2, byteorder='big') + nonce
    
    # Assemble payload
    payload = header + member_id_bytes + trailer
    
    # Calculate HMAC
    secret_key = bytes.fromhex(secret_hex)
    signature = hmac.new(secret_key, payload, hashlib.sha256).digest()
    truncated_signature = signature[:12]
    
    # Combine and encode to base64url (without padding)
    full_token = payload + truncated_signature
    b64_str = base64.urlsafe_b64encode(full_token).decode('ascii')
    return b64_str.rstrip('=')
\`\`\`
`;

    const blob = new Blob([guideText], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'QR_Integration_Guide.md');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Top Header Navigation */}
      <header className="border-b border-[rgba(255,255,255,0.08)] bg-[rgba(15,23,42,0.6)] backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-xl shadow-lg shadow-indigo-500/20">
              <QrCode className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-200 via-indigo-100 to-white bg-clip-text text-transparent">
                QR Auth Testing Platform
              </h1>
              <p className="text-xs text-slate-400 font-medium">HMAC-SHA256 Token Lifecycle Validator</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex gap-2 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveTab('generator')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  activeTab === 'generator'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Cpu className="w-4 h-4" />
                Token Generator
              </button>
              <button
                onClick={() => setActiveTab('validator')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  activeTab === 'validator'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                Token Validator
              </button>
            </div>

            <button
              onClick={handleDownloadGuide}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-indigo-500/20 bg-indigo-600/10 text-indigo-300 hover:text-white hover:bg-indigo-600 transition-all duration-200 shadow-md shadow-indigo-600/5"
            >
              <Download className="w-4 h-4" />
              Download Guide
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full">
        {activeTab === 'generator' ? (
          <GeneratorPage 
            onTokenGenerated={(token) => setLastGeneratedToken(token)} 
            sendToValidator={() => setActiveTab('validator')}
          />
        ) : (
          <ValidatorPage 
            prefilledToken={lastGeneratedToken} 
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[rgba(255,255,255,0.06)] bg-slate-950/80 py-5 text-center text-xs text-slate-500">
        <p>© 2026 QR Access Token Testing Platform | Dev & QA Simulation Only</p>
      </footer>
    </div>
  );
}

// -------------------------------------------------------------
// PAGE 1: GENERATOR PAGE COMPONENT
// -------------------------------------------------------------
function GeneratorPage({ onTokenGenerated, sendToValidator }) {
  // Input fields
  const [memberId, setMemberId] = useState('AB123456789XY');
  const [deviceId, setDeviceId] = useState('2');
  const [validity, setValidity] = useState('60');
  const [customValidity, setCustomValidity] = useState('180');
  const [creationTime, setCreationTime] = useState('current');
  const [customCreationTime, setCustomCreationTime] = useState('');
  const [futureOffset, setFutureOffset] = useState('0');
  const [useRandomNonce, setUseRandomNonce] = useState(true);
  const [manualNonce, setManualNonce] = useState('8A35CF12');
  const [artificiallyIncrease, setArtificiallyIncrease] = useState(false);
  const [extraBytes, setExtraBytes] = useState('50');

  // Outputs
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  // Validate memberId length & chars
  const isMemberIdValid = memberId && memberId.trim().length > 0 && /^[A-Za-z0-9]+$/.test(memberId);

  // Generate payload timestamp on the fly
  const calculateIssueTimestamp = () => {
    let baseTime = Math.floor(Date.now() / 1000);

    if (creationTime === '5min') baseTime -= 5 * 60;
    else if (creationTime === '30min') baseTime -= 30 * 60;
    else if (creationTime === '1hour') baseTime -= 60 * 60;
    else if (creationTime === 'custom' && customCreationTime) {
      baseTime = Math.floor(new Date(customCreationTime).getTime() / 1000);
    }

    // Add future time offset
    baseTime += parseInt(futureOffset, 10);
    return baseTime;
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!isMemberIdValid) {
      setError('Member ID must be an alphanumeric string.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const issuedAt = calculateIssueTimestamp();
      const valSec = validity === 'custom' ? parseInt(customValidity, 10) : parseInt(validity, 10);
      
      const payload = {
        memberId,
        deviceId: parseInt(deviceId, 10),
        validity: valSec,
        issuedAt,
        manualNonce: useRandomNonce ? null : manualNonce,
        extraBytes: artificiallyIncrease ? parseInt(extraBytes, 10) : 0,
      };

      const res = await fetch('/api/token/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Server error generating token');
      }

      setResult(data);
      onTokenGenerated(data.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result?.token) {
      navigator.clipboard.writeText(result.token);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Forms column */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        <div className="glass p-6 flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.06)] pb-4">
            <h2 className="text-lg font-bold flex items-center gap-2 text-indigo-400">
              <Cpu className="w-5 h-5 text-indigo-400" />
              Token Parameters
            </h2>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
              V1.0 Layout
            </span>
          </div>

          {error && (
            <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm font-medium flex items-center gap-2">
              <AlertTriangle className="w-4.5 h-4.5 flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleGenerate} className="flex flex-col gap-5">
            {/* Member ID */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-slate-400" />
                Member ID
              </label>
              <input
                type="text"
                value={memberId}
                onChange={(e) => setMemberId(e.target.value.toUpperCase())}
                placeholder="AB123456789XY"
                className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3 text-sm font-medium text-slate-200 tracking-wide"
              />
              <div className="flex justify-between items-center text-xs mt-1">
                <span className={isMemberIdValid ? "text-slate-500" : "text-rose-400 font-semibold"}>
                  Alphanumeric string (any length)
                </span>
                <span className="font-mono font-bold text-indigo-400">
                  {memberId.length} Chars
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Device Selector */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                  Issuing Device
                </label>
                <select
                  value={deviceId}
                  onChange={(e) => setDeviceId(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3 text-sm font-medium text-slate-200"
                >
                  <option value="1">Device 1 (Key ID 1)</option>
                  <option value="2">Device 2 (Key ID 2)</option>
                  <option value="3">Device 3 (Key ID 3)</option>
                </select>
              </div>

              {/* Validity seconds */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  Token Validity
                </label>
                <select
                  value={validity}
                  onChange={(e) => setValidity(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3 text-sm font-medium text-slate-200"
                >
                  <option value="30">30 seconds</option>
                  <option value="60">60 seconds</option>
                  <option value="120">120 seconds</option>
                  <option value="300">300 seconds</option>
                  <option value="custom">Custom Seconds</option>
                </select>
                {validity === 'custom' && (
                  <input
                    type="number"
                    value={customValidity}
                    onChange={(e) => setCustomValidity(e.target.value)}
                    placeholder="Enter seconds"
                    className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2 mt-2 text-sm font-medium text-slate-200"
                  />
                )}
              </div>
            </div>

            {/* Creation Time & Future Offset */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <FolderSync className="w-3.5 h-3.5 text-slate-400" />
                  Creation Time
                </label>
                <select
                  value={creationTime}
                  onChange={(e) => setCreationTime(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3 text-sm font-medium text-slate-200"
                >
                  <option value="current">Current Time</option>
                  <option value="5min">5 minutes ago (Expired)</option>
                  <option value="30min">30 minutes ago</option>
                  <option value="1hour">1 hour ago</option>
                  <option value="custom">Custom DateTime</option>
                </select>
                {creationTime === 'custom' && (
                  <input
                    type="datetime-local"
                    value={customCreationTime}
                    onChange={(e) => setCustomCreationTime(e.target.value)}
                    className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2 mt-2 text-sm font-medium text-slate-200"
                  />
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-slate-400" />
                  Future Time Offset
                </label>
                <select
                  value={futureOffset}
                  onChange={(e) => setFutureOffset(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3 text-sm font-medium text-slate-200"
                >
                  <option value="0">0 seconds</option>
                  <option value="30">30 seconds (Future)</option>
                  <option value="60">1 minute (Future)</option>
                  <option value="300">5 minutes (Future)</option>
                </select>
              </div>
            </div>

            {/* Nonce Configuration */}
            <div className="p-4 bg-slate-900/40 rounded-xl border border-slate-800 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="useRandomNonce"
                  checked={useRandomNonce}
                  onChange={(e) => setUseRandomNonce(e.target.checked)}
                  className="w-4 h-4 rounded text-indigo-600 bg-slate-800 border-slate-700"
                />
                <label htmlFor="useRandomNonce" className="text-sm font-semibold text-slate-300 select-none">
                  Generate Cryptographic Nonce Automatically
                </label>
              </div>

              {!useRandomNonce && (
                <div className="flex flex-col gap-1.5 mt-1 pl-7">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Manual Nonce (4-byte Hex / 8 Characters)
                  </label>
                  <input
                    type="text"
                    value={manualNonce}
                    onChange={(e) => setManualNonce(e.target.value.toUpperCase())}
                    maxLength={8}
                    placeholder="8A35CF12"
                    className="w-full max-w-xs bg-slate-950/80 border border-slate-800 rounded-lg px-3 py-2 text-sm font-mono text-indigo-300 tracking-wider"
                  />
                </div>
              )}
            </div>

            {/* Long Token Test Trigger */}
            <div className="p-4 bg-slate-900/40 rounded-xl border border-slate-800 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="artificiallyIncrease"
                  checked={artificiallyIncrease}
                  onChange={(e) => setArtificiallyIncrease(e.target.checked)}
                  className="w-4 h-4 rounded text-indigo-600 bg-slate-800 border-slate-700"
                />
                <label htmlFor="artificiallyIncrease" className="text-sm font-semibold text-slate-300 select-none">
                  Artificially Bloat Payload Size (Long Token Test)
                </label>
              </div>

              {artificiallyIncrease && (
                <div className="flex flex-col gap-1.5 mt-1 pl-7">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Additional Padding Bytes Count
                  </label>
                  <input
                    type="number"
                    value={extraBytes}
                    onChange={(e) => setExtraBytes(e.target.value)}
                    placeholder="50"
                    className="w-full max-w-xs bg-slate-950/80 border border-slate-800 rounded-lg px-3 py-2 text-sm font-medium text-slate-200"
                  />
                  <p className="text-xs text-slate-500">Adds zero-byte padding to push base64url length above 100.</p>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || !isMemberIdValid}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <RefreshCw className="w-4.5 h-4.5 animate-spin" />
                  Generating Token Payload...
                </span>
              ) : (
                'Generate Authenticated QR Token'
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Results column */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        {result ? (
          <>
            {/* QR display glass card */}
            <div className="glass p-6 flex flex-col items-center gap-5 text-center relative overflow-hidden animate-glow">
              <div className="absolute top-0 right-0 p-3">
                <span className={`text-xs font-mono font-bold px-2 py-1 rounded-md ${
                  result.length > 100 
                    ? 'bg-rose-500/10 text-rose-400 border border-rose-500/25' 
                    : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25'
                }`}>
                  {result.length} Chars
                </span>
              </div>
              
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b border-[rgba(255,255,255,0.06)] pb-2 w-full">
                Security Token QR String
              </h3>
              
              <div className="w-full flex flex-col gap-2 mt-2">
                <textarea
                  readOnly
                  value={result.qr}
                  rows={4}
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3 text-xs font-mono text-indigo-300 tracking-wider leading-relaxed resize-none focus:outline-none text-center select-all"
                />
                <div className="text-[11px] text-slate-500 font-medium">
                  Length: <span className="font-bold text-indigo-400">{result.length}</span> characters
                </div>
              </div>

              {result.length > 100 && (
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400 text-xs font-semibold flex items-start gap-2.5 max-w-sm text-left">
                  <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-amber-300">WARNING: QR limits exceeded</div>
                    Token is {result.length} characters long. Exceeds recommended 100-character scanner limit.
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2.5 w-full mt-2">
                <button
                  onClick={copyToClipboard}
                  className="flex-1 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 text-slate-300"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Token String
                    </>
                  )}
                </button>
                <button
                  onClick={sendToValidator}
                  className="flex-1 bg-indigo-600/15 hover:bg-indigo-600/25 border border-indigo-500/20 hover:border-indigo-500/40 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 text-indigo-300"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Load in Validator
                </button>
              </div>
            </div>

            {/* Token payload break down */}
            <div className="glass p-6 flex flex-col gap-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b border-[rgba(255,255,255,0.06)] pb-2">
                Serialized Payload Details
              </h3>

              <div className="flex flex-col gap-2.5">
                <div className="flex justify-between items-center text-xs py-1.5 border-b border-white/5">
                  <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                    <Binary className="w-3.5 h-3.5" /> Version
                  </span>
                  <span className="font-mono font-bold text-indigo-300">{result.details.version}</span>
                </div>
                <div className="flex justify-between items-center text-xs py-1.5 border-b border-white/5">
                  <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5" /> Device Key ID
                  </span>
                  <span className="font-mono font-bold text-indigo-300">{result.details.deviceId}</span>
                </div>
                <div className="flex justify-between items-center text-xs py-1.5 border-b border-white/5">
                  <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> Member ID
                  </span>
                  <span className="font-mono font-bold text-emerald-400 tracking-wider">{result.details.memberId}</span>
                </div>
                <div className="flex justify-between items-center text-xs py-1.5 border-b border-white/5">
                  <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> Issue Time
                  </span>
                  <span className="font-mono font-medium text-slate-300">
                    {new Date(result.details.issuedAt * 1000).toISOString().replace('T', ' ').slice(0, 19)} UTC
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs py-1.5 border-b border-white/5">
                  <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> Expiry Time
                  </span>
                  <span className="font-mono font-medium text-rose-300">
                    {new Date(result.details.expiresAt * 1000).toISOString().replace('T', ' ').slice(0, 19)} UTC
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs py-1.5 border-b border-white/5">
                  <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" /> Validity
                  </span>
                  <span className="font-mono font-medium text-slate-300">{result.details.validity} seconds</span>
                </div>
                <div className="flex justify-between items-center text-xs py-1.5 border-b border-white/5">
                  <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                    <Key className="w-3.5 h-3.5" /> Cryptographic Nonce
                  </span>
                  <span className="font-mono font-bold text-purple-400">{result.details.nonce}</span>
                </div>
                <div className="flex justify-between items-start text-xs py-1.5 border-b border-white/5 gap-4">
                  <span className="text-slate-400 font-semibold flex items-center gap-1.5 flex-shrink-0">
                    <Key className="w-3.5 h-3.5" /> HMAC-SHA256 (12B)
                  </span>
                  <span className="font-mono font-bold text-amber-400 break-all text-right max-w-[200px]">
                    {result.details.hmac}
                  </span>
                </div>
              </div>

              {/* Full token string visualization */}
              <div className="flex flex-col gap-2 mt-2">
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                  Full Base64URL Token String
                </label>
                <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-xl text-xs font-mono break-all text-indigo-300 select-all leading-normal">
                  {result.token}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="glass p-8 flex flex-col items-center justify-center text-center gap-3.5 border-dashed min-h-[300px]">
            <div className="w-14 h-14 bg-indigo-950/30 border border-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-500">
              <QrCode className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-bold text-slate-300 text-sm">No Token Generated Yet</h3>
              <p className="text-xs text-slate-500 max-w-[240px] mt-1 mx-auto leading-relaxed">
                Configure parameters on the left and click generate to view binary layout details and QR representation.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// PAGE 2: VALIDATOR PAGE COMPONENT
// -------------------------------------------------------------
function ValidatorPage({ prefilledToken }) {
  const [tokenInput, setTokenInput] = useState('');
  const [validationResult, setValidationResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedText, setCopiedText] = useState(false);

  // Sync pre-filled token when user navigates via click
  useEffect(() => {
    if (prefilledToken) {
      setTokenInput(prefilledToken);
      // Auto-validate if prefilled
      handleValidateDirect(prefilledToken);
    }
  }, [prefilledToken]);

  const handleValidateDirect = async (tokenStr) => {
    if (!tokenStr || tokenStr.trim() === '') return;
    setError('');
    setLoading(true);
    setValidationResult(null);

    try {
      const res = await fetch('/api/token/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: tokenStr.trim() }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Server failed to validate token');
      }

      setValidationResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFormValidate = (e) => {
    e.preventDefault();
    handleValidateDirect(tokenInput);
  };

  // Extract step statuses based on the validation response
  const getValidationSteps = () => {
    if (!validationResult) return [];

    const steps = [
      { name: 'Decode QR String & Base64URL', status: 'success', desc: 'Valid Base64URL string structure' },
      { name: 'Extract Binary Payload Fields', status: 'success', desc: 'Read Version, Key ID, Member, Timestamps, Nonce' },
    ];

    // Device validation step
    if (validationResult.details?.deviceId) {
      steps.push({ name: 'Identify Device ID & Key ID', status: 'success', desc: `Mapped to Device ${validationResult.details.deviceId}` });
      steps.push({ name: 'Load HMAC Secret Key', status: 'success', desc: 'Secret retrieved from configurations' });
    } else {
      steps.push({ name: 'Identify Device ID & Key ID', status: 'fail', desc: 'Unknown Device Key ID' });
      return steps; // Halt steps
    }

    // HMAC validation step
    if (validationResult.details?.hmacStatus === 'Match') {
      steps.push({ name: 'Calculate expected HMAC-SHA256', status: 'success', desc: 'HMAC calculated over binary payload header' });
      steps.push({ name: 'Compare HMAC Signature (12B)', status: 'success', desc: 'Signature match verified successfully' });
    } else {
      steps.push({ name: 'Calculate expected HMAC-SHA256', status: 'success', desc: 'Calculated expected signature' });
      steps.push({ name: 'Compare HMAC Signature (12B)', status: 'fail', desc: 'Signature signature mismatch' });
      return steps; // Halt steps
    }

    // Timestamp & TTL check step
    if (validationResult.reason === 'Issued in future') {
      steps.push({ name: 'Verify Issue Timestamp (Not Future)', status: 'fail', desc: 'Token was issued in the future (Time synchronization mismatch)' });
      return steps;
    } else {
      steps.push({ name: 'Verify Issue Timestamp (Not Future)', status: 'success', desc: 'Issue date validation check passed' });
    }

    if (validationResult.reason === 'Expired') {
      steps.push({ name: 'Verify Expiry Timestamp (Not Expired)', status: 'fail', desc: 'Token expiration limit exceeded' });
      return steps;
    } else {
      steps.push({ name: 'Verify Expiry Timestamp (Not Expired)', status: 'success', desc: 'Token TTL remains valid' });
    }

    // Replay validation step
    if (validationResult.reason === 'Replay detected') {
      steps.push({ name: 'Query Replay Prevention Cache', status: 'fail', desc: 'Nonce detected in cache! Transaction rejected' });
    } else {
      steps.push({ name: 'Query Replay Prevention Cache', status: 'success', desc: 'Unique nonce stored until token TTL expiration' });
    }

    return steps;
  };

  const steps = getValidationSteps();

  // Helper format remaining time
  const renderRemainingTime = () => {
    if (!validationResult || !validationResult.details) return null;
    const remaining = validationResult.details.timeRemaining;
    if (remaining === undefined || remaining === null) return 'N/A';

    if (remaining > 0) {
      return <span className="text-emerald-400 font-bold">{remaining} seconds remaining</span>;
    } else {
      return <span className="text-rose-400 font-bold">Expired {Math.abs(remaining)} seconds ago</span>;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Input section */}
      <div className="lg:col-span-6 flex flex-col gap-6">
        <div className="glass p-6 flex flex-col gap-5">
          <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.06)] pb-4">
            <h2 className="text-lg font-bold flex items-center gap-2 text-indigo-400">
              <ShieldCheck className="w-5 h-5" />
              Token Verifier
            </h2>
            <span className="text-[10px] uppercase font-bold text-slate-500">Secure Audit Decryptor</span>
          </div>

          {error && (
            <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm font-medium flex items-center gap-2">
              <AlertTriangle className="w-4.5 h-4.5 flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleFormValidate} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Enter Base64URL QR Token String</span>
                {tokenInput && (
                  <button 
                    type="button" 
                    onClick={() => setTokenInput('')}
                    className="text-[10px] text-slate-500 hover:text-slate-300 font-bold bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5"
                  >
                    Clear
                  </button>
                )}
              </label>
              <textarea
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder="Paste token string here (e.g. AQAHQUJDMTIzNDU2Nzg5MmnV...)"
                rows={5}
                className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3 text-xs font-mono text-indigo-300 tracking-wider leading-relaxed resize-y focus:border-indigo-500"
              />
            </div>

            {/* Quick Demo cases helper list */}
            <div className="text-[11px] text-slate-500 leading-relaxed bg-slate-950/40 p-3 rounded-lg border border-slate-900">
              <span className="font-bold text-slate-400">Testing Tip:</span> You can test various verification results using the Token Generator. Generate expired tokens, custom nonces, altered device key IDs, or pad lengths to test validator warnings.
            </div>

            <button
              type="submit"
              disabled={loading || !tokenInput.trim()}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <RefreshCw className="w-4.5 h-4.5 animate-spin" />
                  Verifying Cryptographic Authenticity...
                </span>
              ) : (
                'Validate QR Token'
              )}
            </button>
          </form>
        </div>

        {/* Validation Steps Timeline */}
        {validationResult && (
          <div className="glass p-6 flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-[rgba(255,255,255,0.06)] pb-2">
              Validation Step Breakdown
            </h3>
            
            <div className="flex flex-col gap-4 mt-2">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-3.5 items-start">
                  <div className="flex-shrink-0 mt-0.5">
                    {step.status === 'success' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-xs font-bold ${step.status === 'success' ? 'text-slate-200' : 'text-rose-400'}`}>
                      {index + 1}. {step.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Results details panel */}
      <div className="lg:col-span-6 flex flex-col gap-6">
        {validationResult ? (
          <>
            {/* LARGE STATUS BANNER */}
            <div className={`p-6 rounded-2xl flex items-center justify-between shadow-xl border ${
              validationResult.valid 
                ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400 shadow-emerald-950/10' 
                : 'bg-rose-950/20 border-rose-500/30 text-rose-400 shadow-rose-950/10'
            }`}>
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                  validationResult.valid ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                }`}>
                  {validationResult.valid ? (
                    <ShieldCheck className="w-8 h-8" />
                  ) : (
                    <XCircle className="w-8 h-8" />
                  )}
                </div>
                <div>
                  <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 leading-normal">
                    Validation Outcome
                  </div>
                  <div className="text-2xl font-black tracking-wider uppercase mt-0.5">
                    {validationResult.valid ? 'VALID TOKEN' : 'INVALID TOKEN'}
                  </div>
                </div>
              </div>
              
              {!validationResult.valid && (
                <div className="px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs font-bold text-rose-300">
                  {validationResult.reason}
                </div>
              )}
            </div>

            {/* Validation Details Table */}
            <div className="glass p-6 flex flex-col gap-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b border-[rgba(255,255,255,0.06)] pb-2">
                Decoded Token Details
              </h3>

              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs py-1 border-b border-white/5">
                  <span className="text-slate-400 font-semibold">Member ID</span>
                  <span className="font-mono font-bold text-slate-200">{validationResult.memberId || 'N/A'}</span>
                </div>
                
                <div className="flex justify-between items-center text-xs py-1 border-b border-white/5">
                  <span className="text-slate-400 font-semibold">Verification Device</span>
                  <span className="font-mono font-bold text-slate-200">
                    {validationResult.details?.deviceName || 'N/A'}
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs py-1 border-b border-white/5">
                  <span className="text-slate-400 font-semibold">Device Key ID</span>
                  <span className="font-mono font-bold text-indigo-300">
                    {validationResult.keyId !== undefined && validationResult.keyId !== null ? validationResult.keyId : 'N/A'}
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs py-1 border-b border-white/5">
                  <span className="text-slate-400 font-semibold">Issue Time</span>
                  <span className="font-mono text-slate-300">
                    {validationResult.issuedAt 
                      ? new Date(validationResult.issuedAt * 1000).toISOString().replace('T', ' ').slice(0, 19) + ' UTC'
                      : 'N/A'}
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs py-1 border-b border-white/5">
                  <span className="text-slate-400 font-semibold">Expiry Time</span>
                  <span className="font-mono text-slate-300">
                    {validationResult.expiresAt 
                      ? new Date(validationResult.expiresAt * 1000).toISOString().replace('T', ' ').slice(0, 19) + ' UTC'
                      : 'N/A'}
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs py-1 border-b border-white/5">
                  <span className="text-slate-400 font-semibold">Current Audit Time</span>
                  <span className="font-mono text-slate-300">
                    {validationResult.details?.currentTime 
                      ? new Date(validationResult.details.currentTime * 1000).toISOString().replace('T', ' ').slice(0, 19) + ' UTC'
                      : 'N/A'}
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs py-1 border-b border-white/5">
                  <span className="text-slate-400 font-semibold">Remaining Validity</span>
                  <span className="font-mono">{renderRemainingTime()}</span>
                </div>

                {/* HMAC Verification Box */}
                <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-900 flex flex-col gap-3 mt-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-400">HMAC-SHA256 Match Verification</span>
                    <span className={`text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                      validationResult.details?.hmacStatus === 'Match' 
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25' 
                        : 'bg-rose-500/10 text-rose-400 border border-rose-500/25'
                    }`}>
                      {validationResult.details?.hmacStatus || 'Mismatch'}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Expected Signature (12B)</div>
                    <div className="font-mono text-[11px] font-bold text-slate-300 break-all bg-slate-900 p-2 rounded border border-slate-800">
                      {validationResult.details?.expectedHmac || 'N/A'}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Actual Signature (12B)</div>
                    <div className="font-mono text-[11px] font-bold text-slate-300 break-all bg-slate-900 p-2 rounded border border-slate-800">
                      {validationResult.details?.actualHmac || 'N/A'}
                    </div>
                  </div>
                </div>

                {/* Replay Cache Status */}
                <div className="flex justify-between items-center text-xs py-2 mt-2 px-3 bg-slate-950/60 border border-slate-900 rounded-lg">
                  <span className="text-slate-400 font-bold">Replay Cache Query</span>
                  <span className={`font-mono text-xs font-bold ${
                    validationResult.details?.replayStatus === 'Already Used' 
                      ? 'text-rose-400' 
                      : validationResult.details?.replayStatus === 'Not Used' 
                        ? 'text-emerald-400' 
                        : 'text-slate-500'
                  }`}>
                    {validationResult.details?.replayStatus || 'Not Checked'}
                  </span>
                </div>

              </div>
            </div>
          </>
        ) : (
          <div className="glass p-8 flex flex-col items-center justify-center text-center gap-3.5 border-dashed min-h-[300px]">
            <div className="w-14 h-14 bg-indigo-950/30 border border-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-bold text-slate-300 text-sm">Waiting for validation input</h3>
              <p className="text-xs text-slate-500 max-w-[240px] mt-1 mx-auto leading-relaxed">
                Paste a base64url token or upload an image and click Validate to view decrypted lifecycle outcomes.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
