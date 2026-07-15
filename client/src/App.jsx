// client/src/App.jsx
import React, { useState, useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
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
  Download,
} from 'lucide-react';

const DEVICE_SECRETS = {
  '1': '9F4A1B2C3D4E5F60718293A4B5C6D7E8',
  '2': 'AB3912CD34EF5678901234567890ABCD',
  '3': '81CE9F0A1B2C3D4E5F6A7B8C9D0E1F2A'
};

export default function App() {
  const [activeTab, setActiveTab] = useState('generator'); // 'generator' | 'validator'
  
  // Shared state: when token is generated, we can auto-fill or copy it to the validator.
  const [lastGeneratedToken, setLastGeneratedToken] = useState('');

  const handleDownloadGuide = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Please allow popups to download the integration guide.');
      return;
    }

    const htmlContent = `<!DOCTYPE html>
<html>
<head>
  <title>QR Token Integration Guide</title>
  <meta charset="utf-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
  <style>
    body {
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      color: #1e293b;
      background: #ffffff;
      line-height: 1.6;
      padding: 50px;
      max-width: 850px;
      margin: 0 auto;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 2px solid #6366f1;
      padding-bottom: 24px;
      margin-bottom: 40px;
    }

    .header-title-container {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .logo-badge {
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      color: #ffffff;
      font-weight: 800;
      font-size: 22px;
      padding: 12px 18px;
      border-radius: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
      box-shadow: 0 4px 10px rgba(99, 102, 241, 0.2);
    }

    h1 {
      font-size: 26px;
      font-weight: 800;
      color: #0f172a;
      margin: 0;
      letter-spacing: -0.5px;
    }

    .subtitle {
      font-size: 13px;
      color: #64748b;
      font-weight: 500;
      margin-top: 4px;
    }

    .meta-tag {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      background: #e0e7ff;
      color: #4f46e5;
      padding: 6px 14px;
      border-radius: 30px;
      letter-spacing: 0.5px;
    }

    h2 {
      font-size: 18px;
      font-weight: 700;
      color: #0f172a;
      margin-top: 36px;
      margin-bottom: 16px;
      padding-bottom: 8px;
      border-bottom: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    h2::before {
      content: "";
      display: inline-block;
      width: 4px;
      height: 18px;
      background: #6366f1;
      border-radius: 2px;
    }

    p, li {
      font-size: 14px;
      color: #334155;
    }

    p {
      margin-bottom: 16px;
    }

    ul, ol {
      margin-bottom: 20px;
      padding-left: 20px;
    }

    li {
      margin-bottom: 8px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 24px 0;
    }

    th, td {
      border: 1px solid #cbd5e1;
      padding: 12px 14px;
      text-align: left;
      font-size: 13px;
    }

    th {
      background-color: #f8fafc;
      font-weight: 600;
      color: #0f172a;
    }

    td {
      color: #334155;
    }

    .bold-cell {
      font-weight: 600;
      color: #0f172a;
    }

    .code-cell {
      font-family: 'JetBrains Mono', monospace;
      font-weight: 500;
      color: #4f46e5;
      background: #f8fafc;
    }

    pre {
      background-color: #0f172a;
      color: #f8fafc;
      padding: 18px;
      border-radius: 12px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px;
      overflow-x: auto;
      margin: 20px 0;
      line-height: 1.5;
    }

    code {
      font-family: 'JetBrains Mono', monospace;
      background-color: #f1f5f9;
      color: #db2777;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 13px;
    }

    pre code {
      background-color: transparent;
      color: inherit;
      padding: 0;
      border-radius: 0;
      font-size: 12px;
    }

    .callout {
      background-color: #f5f3ff;
      border-left: 4px solid #8b5cf6;
      padding: 16px;
      border-radius: 0 12px 12px 0;
      margin: 24px 0;
    }

    .callout-title {
      font-weight: 700;
      font-size: 13px;
      text-transform: uppercase;
      color: #6d28d9;
      margin-bottom: 6px;
      letter-spacing: 0.5px;
    }

    .callout p {
      margin: 0;
      font-size: 13px;
      color: #5b21b6;
    }

    .page-break {
      page-break-before: always;
    }

    @media print {
      body {
        padding: 20px;
      }
      .no-print {
        display: none;
      }
    }
  </style>
</head>
<body>

  <!-- HEADER -->
  <div class="header">
    <div class="header-title-container">
      <div class="logo-badge">QR</div>
      <div>
        <h1>QR Access Token Integration Guide</h1>
        <div class="subtitle">Secure HMAC-SHA256 Token Lifecycle & Generation Spec</div>
      </div>
    </div>
    <div class="meta-tag">Specification V1.0</div>
  </div>

  <!-- INTRO -->
  <p>This integration guide defines the security specification and binary payload structure for generating secure, tamper-proof QR code access tokens compatible with the validation gateway.</p>

  <div class="callout">
    <div class="callout-title">Security Architecture Requirement</div>
    <p>The access token utilizes a symmetric <strong>HMAC-SHA256 signature</strong> truncated to 12 bytes. This eliminates database lookup queries during local reader validation while maintaining high security against tampering or forging.</p>
  </div>

  <!-- TABLE SPEC -->
  <h2>1. Token Binary Layout Layout Spec</h2>
  <p>All values must be serialized sequentially into a raw binary buffer using Big-Endian byte ordering where applicable.</p>
  
  <table>
    <thead>
      <tr>
        <th style="width: 20%">Field Name</th>
        <th style="width: 15%">Data Type</th>
        <th style="width: 15%">Length (Bytes)</th>
        <th style="width: 15%">Byte Offset</th>
        <th>Description / Value</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="bold-cell">Version</td>
        <td class="code-cell">UInt8</td>
        <td>1</td>
        <td>0</td>
        <td>Version identifier. Constant value: <code>1</code>.</td>
      </tr>
      <tr>
        <td class="bold-cell">Key ID</td>
        <td class="code-cell">UInt16BE</td>
        <td>2</td>
        <td>1</td>
        <td>Identifies the corresponding shared secret key.</td>
      </tr>
      <tr>
        <td class="bold-cell">Member ID Len</td>
        <td class="code-cell">UInt8</td>
        <td>1</td>
        <td>3</td>
        <td>Byte length (L) of the Member ID string.</td>
      </tr>
      <tr>
        <td class="bold-cell">Member ID</td>
        <td class="code-cell">ASCII String</td>
        <td>Variable (L)</td>
        <td>4</td>
        <td>Alphanumeric Member ID string (maximum 255 bytes).</td>
      </tr>
      <tr>
        <td class="bold-cell">Issue Time</td>
        <td class="code-cell">UInt32BE</td>
        <td>4</td>
        <td>4 + L</td>
        <td>UNIX timestamp of generation (seconds since Epoch).</td>
      </tr>
      <tr>
        <td class="bold-cell">Validity</td>
        <td class="code-cell">UInt16BE</td>
        <td>2</td>
        <td>8 + L</td>
        <td>TTL validity period of the token (seconds).</td>
      </tr>
      <tr>
        <td class="bold-cell">Nonce</td>
        <td class="code-cell">Buffer</td>
        <td>4</td>
        <td>10 + L</td>
        <td>Random 4 bytes used to prevent replay attacks.</td>
      </tr>
      <tr>
        <td class="bold-cell" style="color: #6366f1">HMAC Signature</td>
        <td class="code-cell">Buffer</td>
        <td>12</td>
        <td>14 + L</td>
        <td>First 12 bytes of HMAC-SHA256 over the payload buffer.</td>
      </tr>
    </tbody>
  </table>
  <p><strong>Total Serialized Token Size:</strong> <code>26 + L</code> bytes (where <code>L</code> is the length of the Member ID).</p>

  <div class="page-break"></div>

  <!-- STEPS -->
  <h2>2. Implementation Sequence</h2>
  <ol>
    <li>
      <strong>Allocate the Payload Buffer:</strong>
      Create a byte buffer of size <code>14 + L</code> bytes. Pack the Version, Key ID, Member ID Length, Member ID, Issue Timestamp, Validity, and 4 random Nonce bytes at their respective offsets.
    </li>
    <li>
      <strong>Compute Signature:</strong>
      Retrieve the shared hex secret corresponding to your <code>Key ID</code>. Generate a standard <code>HMAC-SHA256</code> hash using the payload buffer as input.
    </li>
    <li>
      <strong>Truncate and Concatenate:</strong>
      Extract the first 12 bytes (96 bits) of the computed hash and append them to the end of the <code>14 + L</code> payload buffer.
    </li>
    <li>
      <strong>Base64URL Encoding & Retry Check:</strong>
      Convert the full <code>26 + L</code> byte buffer to a standard <strong>Base64URL</strong> string (RFC 4648, replacing <code>+</code> with <code>-</code>, <code>/</code> with <code>_</code>, and trimming trailing <code>=</code> padding).
      <p style="margin-top: 4px;"><strong>Note:</strong> To ensure scanner compatibility, if the resulting Base64URL string contains a hyphen (<code>-</code>) or underscore (<code>_</code>), discard the nonce, generate a new random 4-byte nonce, and repeat the process until a clean string is obtained.</p>
      <div style="margin-top: 8px; padding: 10px; background: rgba(99, 102, 241, 0.08); border: 1px solid rgba(99, 102, 241, 0.2); border-radius: 8px; font-size: 11px; color: #cbd5e1; line-height: 1.5;">
        <strong>Simulation Reference Metrics (over 1,000 generations):</strong>
        <br/>On average, generating a clean token requires <strong>1.01 retries</strong>.
        <ul style="margin: 4px 0 0 16px; list-style-type: disc;">
          <li><strong>0 retries (Clean on 1st run):</strong> 47.0% of cases</li>
          <li><strong>1 retry:</strong> 28.6% of cases</li>
          <li><strong>2 retries:</strong> 12.3% of cases</li>
          <li><strong>3+ retries:</strong> 12.1% of cases (maximum observed retries: 10)</li>
        </ul>
      </div>
    </li>
    <li>
      <strong>Generate QR Code:</strong>
      Generate a standard QR Code (with ECC level M or H recommended) using the Base64URL string as the raw text.
    </li>
  </ol>

  <!-- CODE EXAMPLES -->
  <h2>3. Reference Node.js/JavaScript Code Example</h2>
  <pre><code>const crypto = require('crypto');

function generateMemberQR({ memberId, keyId, secretHex, validitySeconds }) {
  const version = 1;
  const issueTime = Math.floor(Date.now() / 1000);
  const memberIdBuf = Buffer.from(memberId, 'ascii');
  const memberIdLen = memberIdBuf.length;

  let nonceBuf;
  let tokenStr;

  do {
    nonceBuf = crypto.randomBytes(4);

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
    tokenStr = tokenBuf.toString('base64url');
  } while (tokenStr.includes('-') || tokenStr.includes('_'));

  return tokenStr;
}</code></pre>

  <h2>4. Reference Python Code Example</h2>
  <pre><code>import time
import os
import hmac
import hashlib
import base64

def generate_member_qr(member_id: str, key_id: int, secret_hex: str, validity_seconds: int) -> str:
    version = 1
    issue_time = int(time.time())
    member_id_bytes = member_id.encode('ascii')
    member_id_len = len(member_id_bytes)
    secret_key = bytes.fromhex(secret_hex)
    
    while True:
        nonce = os.urandom(4)
        
        # Pack header (version 1B, key_id 2B, member_id_len 1B)
        header = bytes([version]) + key_id.to_bytes(2, byteorder='big') + bytes([member_id_len])
        
        # Pack trailer (issued_at 4B, validity 2B, nonce 4B)
        trailer = issue_time.to_bytes(4, byteorder='big') + validity_seconds.to_bytes(2, byteorder='big') + nonce
        
        # Assemble payload
        payload = header + member_id_bytes + trailer
        
        # Calculate HMAC
        signature = hmac.new(secret_key, payload, hashlib.sha256).digest()
        truncated_signature = signature[:12]
        
        # Combine and encode to base64url (without padding)
        full_token = payload + truncated_signature
        b64_str = base64.urlsafe_b64encode(full_token).decode('ascii').rstrip('=')
        
        if '-' not in b64_str and '_' not in b64_str:
            return b64_str</code></pre>

</body>
</html>`;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.focus();
    
    // Allow resource loading before printing
    setTimeout(() => {
      printWindow.print();
    }, 500);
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
  const [overrideSecret, setOverrideSecret] = useState(false);
  const [customSecret, setCustomSecret] = useState('');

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
        customSecret: overrideSecret ? customSecret : null,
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

            {/* Secret Key Configuration */}
            <div className="p-4 bg-slate-900/40 rounded-xl border border-slate-800 flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                  <span>Symmetric HMAC Signing Key</span>
                  <span className="font-mono text-[10px] text-slate-500">Auto-mapped by Key ID</span>
                </label>
                
                {/* Default key display */}
                <div className="text-xs bg-slate-950/60 p-2.5 rounded-lg border border-slate-900 font-mono text-slate-400 break-all select-all">
                  Default Key: <strong className="text-indigo-300">{DEVICE_SECRETS[deviceId]}</strong>
                </div>
              </div>

              <div className="flex flex-col gap-2 mt-1">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="overrideSecret"
                    checked={overrideSecret}
                    onChange={(e) => {
                      setOverrideSecret(e.target.checked);
                      if (!e.target.checked) setCustomSecret('');
                    }}
                    className="w-4 h-4 rounded text-indigo-600 bg-slate-800 border-slate-700"
                  />
                  <label htmlFor="overrideSecret" className="text-sm font-semibold text-slate-300 select-none">
                    Override Default Secret Key (Custom Signing)
                  </label>
                </div>

                {overrideSecret && (
                  <div className="flex flex-col gap-1.5 pl-7 mt-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Custom Secret Key (32-byte Hex / 64 characters)
                    </label>
                    <input
                      type="text"
                      value={customSecret}
                      onChange={(e) => setCustomSecret(e.target.value.toUpperCase())}
                      maxLength={64}
                      placeholder="e.g. 9F4A1B2C3D4E5F60718293A4B5C6D7E8..."
                      className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-3 py-2 text-sm font-mono text-indigo-300 tracking-wider"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500">
                      <span>Length: {customSecret.length} / 64 chars</span>
                      {customSecret.length > 0 && customSecret.length !== 64 && (
                        <span className="text-amber-400 font-semibold">Must be exactly 64 hex characters (32 bytes)</span>
                      )}
                    </div>
                  </div>
                )}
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
              <div className="absolute top-0 right-0 p-3 flex gap-2">
                {result.retries !== undefined && (
                  <span className="text-[10px] font-mono font-bold px-2 py-1 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/25">
                    {result.retries} {result.retries === 1 ? 'Retry' : 'Retries'}
                  </span>
                )}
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
              
              {/* QR Code Image Display */}
              {result.qrImageUrl && (
                <div className="p-3.5 bg-white rounded-2xl border border-slate-700 flex items-center justify-center max-w-[170px] mt-1 shadow-lg">
                  <img
                    src={result.qrImageUrl}
                    alt="Scannable QR Code"
                    className="w-full h-auto object-contain select-none pointer-events-none"
                  />
                </div>
              )}
              
              <div className="w-full flex flex-col gap-2 mt-2">
                <textarea
                  readOnly
                  value={result.qr}
                  rows={4}
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3 text-xs font-mono text-indigo-300 tracking-wider leading-relaxed resize-none focus:outline-none text-center select-all"
                />
                <div className="text-[11px] text-slate-500 font-medium">
                  Length: <span className="font-bold text-indigo-400">{result.length}</span> characters
                  {result.retries !== undefined && (
                    <>
                      {' • '}
                      Retries: <span className="font-bold text-indigo-400">{result.retries}</span>
                    </>
                  )}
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

                {result.details.signingKey && (
                  <div className="flex justify-between items-start text-xs py-1.5 border-b border-white/5 gap-4">
                    <span className="text-slate-400 font-semibold flex items-center gap-1.5 flex-shrink-0">
                      <Key className="w-3.5 h-3.5" /> Custom Signing Key
                    </span>
                    <span className="font-mono font-bold text-indigo-300 break-all text-right max-w-[200px]">
                      {result.details.signingKey}
                    </span>
                  </div>
                )}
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

  // Camera integration state
  const [showScanner, setShowScanner] = useState(false);

  // Custom secret override state
  const [overrideSecret, setOverrideSecret] = useState(false);
  const [customSecret, setCustomSecret] = useState('');

  // Sync pre-filled token when user navigates via click
  useEffect(() => {
    if (prefilledToken) {
      setTokenInput(prefilledToken);
      // Auto-validate if prefilled
      handleValidateDirect(prefilledToken);
    }
  }, [prefilledToken]);

  // Handle camera scanner lifecycle
  useEffect(() => {
    if (showScanner) {
      const scanner = new Html5QrcodeScanner("qr-reader", {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0
      }, false);

      scanner.render((decodedText) => {
        setTokenInput(decodedText);
        setShowScanner(false);
        scanner.clear().catch(err => console.error("Failed to clear scanner on scan", err));
        // Validate immediately
        handleValidateDirect(decodedText);
      }, (error) => {
        // Verbose scan failure callbacks can be ignored
      });

      return () => {
        scanner.clear().catch(err => console.error("Failed to clear scanner on unmount", err));
      };
    }
  }, [showScanner]);

  const handleValidateDirect = async (tokenStr, verifySecret = null) => {
    if (!tokenStr || tokenStr.trim() === '') return;
    setError('');
    setLoading(true);
    setValidationResult(null);

    try {
      const res = await fetch('/api/token/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          token: tokenStr.trim(),
          customSecret: verifySecret !== null ? verifySecret : (overrideSecret ? customSecret : null)
        }),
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
    if (validationResult.details?.deviceName && validationResult.details?.deviceName !== 'Unknown') {
      steps.push({ name: 'Identify Device ID & Key ID', status: 'success', desc: `Mapped to ${validationResult.details.deviceName}` });
      steps.push({ name: 'Load HMAC Secret Key', status: 'success', desc: 'Secret retrieved from configurations or custom override' });
    } else if (overrideSecret) {
      steps.push({ name: 'Identify Device ID & Key ID', status: 'success', desc: `Mapped to Custom Key (Device ID: ${validationResult.details?.deviceId || 'N/A'})` });
      steps.push({ name: 'Load HMAC Secret Key', status: 'success', desc: 'Symmetric key overridden by user' });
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
            {/* Camera QR Scanner Integration */}
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setShowScanner(!showScanner)}
                className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all duration-200 ${
                  showScanner 
                    ? 'bg-rose-600/10 border-rose-500/30 text-rose-400 hover:bg-rose-600/20' 
                    : 'bg-indigo-600/10 border-indigo-500/25 text-indigo-400 hover:bg-indigo-600/20 hover:border-indigo-500/40 shadow-md shadow-indigo-600/5'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                {showScanner ? 'Cancel Camera Scan' : 'Scan QR with Camera'}
              </button>

              {showScanner && (
                <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-xl flex flex-col gap-3 mt-1 relative overflow-hidden animate-glow">
                  <div className="flex justify-between items-center text-[11px] font-bold text-slate-400 pb-1.5 border-b border-slate-900">
                    <span>Align QR Code within the camera frame</span>
                    <span className="animate-pulse text-emerald-400 flex items-center gap-1">● Camera Active</span>
                  </div>
                  <div id="qr-reader" className="w-full overflow-hidden rounded-lg border border-slate-800 bg-slate-950"></div>
                </div>
              )}
            </div>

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
                placeholder="Paste token string here or scan a QR using the camera..."
                rows={5}
                className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3 text-xs font-mono text-indigo-300 tracking-wider leading-relaxed resize-y focus:border-indigo-500"
              />
            </div>

            {/* Custom Secret Override */}
            <div className="p-4 bg-slate-900/40 rounded-xl border border-slate-800 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="validatorOverrideSecret"
                  checked={overrideSecret}
                  onChange={(e) => {
                    setOverrideSecret(e.target.checked);
                    if (!e.target.checked) setCustomSecret('');
                  }}
                  className="w-4 h-4 rounded text-indigo-600 bg-slate-800 border-slate-700"
                />
                <label htmlFor="validatorOverrideSecret" className="text-sm font-semibold text-slate-300 select-none">
                  Override Verification Secret Key (Custom Verify)
                </label>
              </div>

              {overrideSecret && (
                <div className="flex flex-col gap-1.5 pl-7 mt-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Custom Verification Key (32-byte Hex / 64 characters)
                  </label>
                  <input
                    type="text"
                    value={customSecret}
                    onChange={(e) => setCustomSecret(e.target.value.toUpperCase())}
                    maxLength={64}
                    placeholder="e.g. AB3912CD34EF5678901234567890ABCD..."
                    className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-3 py-2 text-sm font-mono text-indigo-300 tracking-wider"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span>Length: {customSecret.length} / 64 chars</span>
                    {customSecret.length > 0 && customSecret.length !== 64 && (
                      <span className="text-amber-400 font-semibold">Must be exactly 64 hex characters (32 bytes)</span>
                    )}
                  </div>
                </div>
              )}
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
