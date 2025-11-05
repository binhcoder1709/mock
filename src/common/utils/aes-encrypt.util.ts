import * as crypto from 'crypto';

export const encrypt = (data: any): string => {
  const dataString = JSON.stringify(data);
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(
    'aes-256-cbc',
    Buffer.from(process.env.HASH_AES_KEY as string),
    iv,
  );
  let encrypted = cipher.update(dataString, 'utf8', 'base64');
  encrypted += cipher.final('base64');
  return iv.toString('base64') + ':' + encrypted;
};

export const decrypt = <T>(encrypted: string): T => {
  const [iv, encryptedData] = encrypted.split(':');
  const decipher = crypto.createDecipheriv(
    'aes-256-cbc',
    Buffer.from(process.env.HASH_AES_KEY as string),
    Buffer.from(iv, 'base64'),
  );

  let decrypted = decipher.update(encryptedData, 'base64', 'utf8');
  decrypted += decipher.final('utf8');

  return JSON.parse(decrypted) as T;
};
