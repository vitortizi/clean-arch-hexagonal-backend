import bcrypt from "bcrypt"

import EncryptionProvider from "@/core/user/service/encryption-provider"

// In hexagonal architecture, this class is an adapter
// The adapter is not part of the application's core
export default class BcryptEncryption implements EncryptionProvider {
  encrypt(text: string): string {
    const salt = bcrypt.genSaltSync(10)
    return bcrypt.hashSync(text, salt)
  }
  compare(password: string, encryptedPassword: string): boolean {
    return bcrypt.compareSync(password, encryptedPassword)
  }
}
