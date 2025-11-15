import User from "@/core/user/model/user"
import UserRepository from "@/core/user/service/user-repository"

export default class InMemoryUserRepository implements UserRepository {
  private static readonly items: User[] = []

  async insert(user: User) {
    const existingUser = await this.findByEmail(user.email)
    if (existingUser) return

    InMemoryUserRepository.items.push(user)
  }

  async findByEmail(email: string): Promise<User | null> {
    const items = InMemoryUserRepository.items
    return items.find((u) => u.email === email) ?? null
  }
}
