// frontend/src/utils/crypto.ts
import CryptoJS from 'crypto-js';

// --- Basic Key Obfuscation ---
// This is a simple measure to avoid having the key and IV as plain text in the source code.
// In a real-world, high-security application, these should be managed more securely.

// These would be replaced with the actual key/IV from your .env, but split up.
// Example for a 32-byte key: 'your_super_secret_32_byte_aes_key'
const KEY_PART_1 = 'xGXJKc6RtvW7';
const KEY_PART_2 = 'LuHsenJuquTVi';
const KEY_PART_3 = 'R3AOreF';

// Example for a 16-byte IV: 'your_secret_16_b'
const IV_PART_1 = 'k8gXyAOLLLcHMp';
const IV_PART_2 = 'SH';

// Reassemble the key and IV at runtime
const getSecret = (parts: string[]) => parts.join('');

const key = CryptoJS.enc.Utf8.parse(getSecret([KEY_PART_1, KEY_PART_2, KEY_PART_3]));
const iv = CryptoJS.enc.Utf8.parse(getSecret([IV_PART_1, IV_PART_2]));

/**
 * Decrypts an AES-256-CBC encrypted string received from the backend.
 * @param {string} ciphertext The encrypted string.
 * @returns {T | null} The decrypted JSON object, or null if decryption fails.
 */
export function decrypt<T>(ciphertext: string): T | null {
  try {
    const decrypted = CryptoJS.AES.decrypt(ciphertext, key, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });
    const jsonString = decrypted.toString(CryptoJS.enc.Utf8);
    
    // If the decrypted string is empty, it means decryption failed
    if (!jsonString) {
      console.error('Decryption failed: result is an empty string.');
      return null;
    }
    
    return JSON.parse(jsonString) as T;
  } catch (error) {
    console.error('An error occurred during decryption or parsing:', error);
    return null;
  }
}
