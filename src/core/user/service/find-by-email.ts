import Errors from "@/core/shared/errors"
import UseCase from "@/core/shared/use-case"

import User from "../model/user"
import UserRepository from "./user-repository"

export default class FindByEmail implements UseCase<string, User> {
  constructor(private repo: UserRepository) {}

  async execute(email: string): Promise<any> {
    const existingUser = await this.repo.findByEmail(email)
    if (!existingUser) throw new Error(Errors.USER_ALREADY_EXISTS)

    const user = this.repo.findByEmail(email)
    return user
  }
}
