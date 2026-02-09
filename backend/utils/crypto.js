// backend/utils/crypto.js
const CryptoJS = require('crypto-js');

// Ensure that the encryption key and IV are loaded from environment variables
const key = CryptoJS.enc.Utf8.parse(process.env.AES_KEY);
const iv = CryptoJS.enc.Utf8.parse(process.env.AES_IV);

if (!process.env.AES_KEY || !process.env.AES_IV) {
  throw new Error('AES_KEY and AES_IV must be defined in your .env file');
}
if (process.env.AES_KEY.length !== 32) {
    throw new Error('AES_KEY must be 32 bytes (256 bits) for AES-256.');
}
if (process.env.AES_IV.length !== 16) {
    throw new Error('AES_IV must be 16 bytes (128 bits) for CBC mode.');
}


/**
 * Encrypts a JSON object using AES-256-CBC.
 * @param {object} data The JSON object to encrypt.
 * @returns {string} The encrypted string (ciphertext).
 */
function encrypt(data) {
  const jsonString = JSON.stringify(data);
  const encrypted = CryptoJS.AES.encrypt(jsonString, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  });
  return encrypted.toString();
}

/**
 * Decrypts an AES-256-CBC encrypted string.
 * @param {string} ciphertext The encrypted string to decrypt.
 * @returns {object} The decrypted JSON object.
 */
function decrypt(ciphertext) {
  const decrypted = CryptoJS.AES.decrypt(ciphertext, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  });
  const jsonString = decrypted.toString(CryptoJS.enc.Utf8);
  return JSON.parse(jsonString);
}

module.exports = { encrypt, decrypt };
