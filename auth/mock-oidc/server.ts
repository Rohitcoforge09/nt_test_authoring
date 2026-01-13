import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import { authenticator } from 'otplib';
import fs from 'fs';
import path from 'path';

const app = express();
app.use(cors());
app.use(express.json());

const privateKey = fs.readFileSync(path.join(__dirname, 'private.pem'));
const publicKey = fs.readFileSync(path.join(__dirname, 'public.pem'));

const USERS = [
  { username: 'customer1', password: 'Passw0rd!', roles: ['Customer'] },
  { username: 'rm1', password: 'Passw0rd!', roles: ['RelationshipManager', 'mfa-required'] },
  { username: 'ops1', password: 'Passw0rd!', roles: ['OperationsAnalyst'] },
  { username: 'admin1', password: 'Passw0rd!', roles: ['Admin', 'mfa-required'] },
];

const TOTP_SECRETS: Record<string, string> = {};

app.post('/authorize', (req, res) => {
  const { username, password } = req.body;
  const user = USERS.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  if (!TOTP_SECRETS[username]) TOTP_SECRETS[username] = authenticator.generateSecret();
  res.json({
    mfa: {
      totp: true,
      secret: TOTP_SECRETS[username],
      webauthn: true,
      webauthnEnrolled: false // Simulated
    }
  });
});

app.post('/mfa/totp/verify', (req, res) => {
  const { username, code } = req.body;
  const secret = TOTP_SECRETS[username];
  if (!secret) return res.status(400).json({ error: 'No TOTP secret' });
  const valid = authenticator.check(code, secret);
  if (!valid) return res.status(401).json({ error: 'Invalid TOTP code' });
  const user = USERS.find(u => u.username === username);
  const token = jwt.sign({
    sub: username,
    email: `${username}@example.com`,
    roles: user?.roles,
    amr: ['pwd', 'mfa'],
    exp: Math.floor(Date.now() / 1000) + 3600
  }, privateKey, { algorithm: 'RS256', audience: 'api-client' });
  res.json({ token });
});

app.post('/mfa/webauthn/verify', (req, res) => {
  // Simulate WebAuthn
  res.json({ success: true });
});

app.get('/.well-known/jwks.json', (req, res) => {
  // Serve public key in JWKS format for backend
  // ...existing code...
  res.json({ keys: [] }); // TODO: implement JWKS
});

app.listen(9000, () => console.log('Mock OIDC server running on http://localhost:9000'));
