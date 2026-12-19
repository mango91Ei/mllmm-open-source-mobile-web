import CryptoJS from 'crypto-js'

/**
 * AES/ECB/PKCS5Padding 加解密工具
 */

const DEFAULT_KEY = 'F#5kL$9pQ@2wR&3n'

/** AES 加密，返回 Base64 密文 */
export function encrypt(plainText, key = DEFAULT_KEY) {
  const keyBytes = CryptoJS.enc.Utf8.parse(key)
  const encrypted = CryptoJS.AES.encrypt(plainText, keyBytes, {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7,
  })
  return encrypted.toString()
}

/** AES 解密；密文为空、损坏或密钥不匹配时抛错 */
export function decrypt(encryptedBase64, key = DEFAULT_KEY) {
  if (!encryptedBase64) {
    throw new Error('AES解密失败：密文为空')
  }
  const keyBytes = CryptoJS.enc.Utf8.parse(key)
  const decrypted = CryptoJS.AES.decrypt(encryptedBase64, keyBytes, {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7,
  })
  // sigBytes <= 0 说明解密未产生有效数据（密文损坏或密钥不匹配）
  if (!decrypted || decrypted.sigBytes <= 0) {
    throw new Error('AES解密失败：密文损坏或密钥不匹配')
  }
  try {
    return decrypted.toString(CryptoJS.enc.Utf8)
  } catch (e) {
    // 解密结果为非法 UTF-8（典型为密钥不匹配产生的乱码），抛出明确错误
    throw new Error('AES解密失败：密文损坏或密钥不匹配')
  }
}

export { DEFAULT_KEY as AES_KEY }
