import Errors from "@/core/shared/errors"
import UseCase from "@/core/shared/use-case"

import User from "../model/user"
import EncryptionProvider from "./encryption-provider"
import UserRepository from "./user-repository"

export type UserLoginRequest = {
  email: string
  password: string
}

export default class UserLogin implements UseCase<UserLoginRequest, User> {
  constructor(
    private repository: UserRepository,
    private encryptionProvider: EncryptionProvider,
  ) {}
  async execute(input: UserLoginRequest): Promise<User> {
    const existingUser = await this.repository.findByEmail(input.email)
    if (!existingUser) throw new Error(Errors.USER_NOT_FOUND)

    if (
      !this.encryptionProvider.compare(input.password, existingUser.password!)
    ) {
      throw new Error(Errors.INVALID_PASSWORD)
    }

    const { password, ...userWithoutPassword } = existingUser

    return userWithoutPassword
  }
}
