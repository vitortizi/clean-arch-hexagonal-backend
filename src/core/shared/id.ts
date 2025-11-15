import { v7 as uuid } from "uuid"

export default class ID {
  static generateHash(): string {
    return uuid()
  }
}
