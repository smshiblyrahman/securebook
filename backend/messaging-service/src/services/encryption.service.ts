/**
 * Placeholder for E2E encryption (e.g. Signal Protocol).
 * In production, use libsignal or similar for key agreement and message encryption.
 */
export function encryptMessage(_plaintext: string, _recipientPublicKey: string): string {
  return _plaintext; // no-op for now
}

export function decryptMessage(_ciphertext: string, _privateKey: string): string {
  return _ciphertext; // no-op for now
}
