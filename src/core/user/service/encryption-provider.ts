// In hexagonal architecture, this interface represents a port
// The port belongs to the application's core
export default interface EncryptionProvider {
  encrypt(text: string): string
  compare(password: string, encryptedPassword: string): boolean
}
