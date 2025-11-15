import User from "@/core/user/model/user"
import UserRepository from "@/core/user/service/user-repository"

import db from "../db"

export default class PostgresUserRepository implements UserRepository {
  async insert(user: User) {
    await db.query(
      `
      INSERT INTO users
      (id, name, email, password)
      VALUES ($1, $2, $3, $4)
    `,
      [user.id, user.name, user.email, user.password],
    )
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await db.oneOrNone(`SELECT * FROM users WHERE email = $1`, [
      email,
    ])

    if (!user) return null
    return user
  }
}
