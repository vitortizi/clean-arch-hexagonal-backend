import Errors from "@/core/shared/errors"
import ID from "@/core/shared/id"
import UseCase from "@/core/shared/use-case"

import User from "../model/user"
import EncryptionProvider from "./encryption-provider"
import UserRepository from "./user-repository"

export default class RegisterUser implements UseCase<User, void> {
  constructor(
    private repo: UserRepository,
    private cryptoProvider: EncryptionProvider,
  ) {}

  async execute(user: User): Promise<any> {
    const existingUser = await this.repo.findByEmail(user.email)
    if (existingUser) throw new Error(Errors.USER_ALREADY_EXISTS)

    const password = this.cryptoProvider.encrypt(user.password ?? "")

    const usr: User = {
      id: ID.generateHash(),
      name: user.name,
      email: user.email,
      password: password,
    }

    this.repo.insert(usr)
  }
}
