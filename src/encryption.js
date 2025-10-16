import CryptoJS from 'crypto-js';

// Function to encrypt a message
export function encryptMessage(message, key) {
  return CryptoJS.AES.encrypt(message, key).toString();
}

// Function to decrypt a message
export function decryptMessage(encryptedMessage, key) {
  const bytes = CryptoJS.AES.decrypt(encryptedMessage, key);
  return bytes.toString(CryptoJS.enc.Utf8);
}

// Function to generate a random key
export function generateKey() {
  return CryptoJS.lib.WordArray.random(256/8).toString();
}
