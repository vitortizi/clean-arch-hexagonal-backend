import { NextFunction, Request, Response } from "express"

import User from "@/core/user/model/user"
import UserRepository from "@/core/user/service/user-repository"

import JWTProvider from "../auth/jwt-provider"

export default function AuthMiddleware(repository: UserRepository) {
  return async (req: Request, resp: Response, next: NextFunction) => {
    const accessDenied = () => resp.status(403).send("Invalid Token")

    const token = req.headers.authorization?.replace("Bearer", "")
    if (!token) {
      accessDenied()
      return
    }

    const jwtProvider = new JWTProvider(process.env.JWT_SECRET!)

    const userToken = jwtProvider.get(token) as User
    const user = await repository.findByEmail(userToken.email)

    if (!user) {
      accessDenied()
      return
    }

    ;(req as any).user = user

    next()
  }
}
