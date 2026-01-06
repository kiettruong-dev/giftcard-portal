import CryptoJS from 'crypto-js'

export const cryptoString = (str: string, processing: number): string => {
  if (!str) return ""

  const len = str.length
  if (processing <= 0 || processing * 2 > len) return str

  const head = str.slice(0, len - processing * 2)
  const part1 = str.slice(len - processing, len)
  const part2 = str.slice(len - processing * 2, len - processing)

  return head + part1 + part2
}

export const removeVietnamese = (str?: string): string => {
  return str?.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase() ?? ""
}

export const randomString = (prefix?: string): string => {
  const cleanedPrefix = prefix?.replace(/\s+/g, '').toLowerCase() ?? ''
  const randomBytes = CryptoJS.lib.WordArray.random(32)
  const base64 = CryptoJS.enc.Base64.stringify(randomBytes)
  const base64url = base64
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
  return `${cleanedPrefix}.${base64url}`
}


export const generateKeyPair = async () => {
  const keyPair = await window.crypto.subtle.generateKey(
    {
      name: "RSA-OAEP",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true,
    ["encrypt", "decrypt"]
  );
  const publicKey = await window.crypto.subtle.exportKey("spki", keyPair.publicKey);
  const privateKey = await window.crypto.subtle.exportKey("pkcs8", keyPair.privateKey);
  return {
    publicKey: pemEncode(publicKey, "PUBLIC KEY"),
    privateKey: pemEncode(privateKey, "PRIVATE KEY"),
  };
}

export const generateApiKey = () => {
  const array = new Uint8Array(32);
  window.crypto.getRandomValues(array);
  return Array.from(array, (byte) => byte.toString(16).padStart(2, "0")).join("");
}


const pemEncode = (buffer: ArrayBuffer, label: string): string => {
  const base64 = btoa(String.fromCharCode(...new Uint8Array(buffer)));
  const matches = base64.match(/.{1,64}/g) || [];
  const formatted = matches.join("\n");
  return `-----BEGIN ${label}-----\n${formatted}\n-----END ${label}-----`;
}

export const formatEmail = (email: string | undefined) => {
  if(!email) return null
  const [base, domain] = email.split('@');
  return `${base.slice(0,3)}...@${domain}`;
}
