import { Express } from "express"

import UserLogin from "@/core/user/service/user-login"

import JWTProvider from "@/external/auth/jwt-provider"

export default class UserLoginController {
  constructor(server: Express, useCase: UserLogin) {
    server.post("/api/auth/login", async (req, resp) => {
      try {
        const user = await useCase.execute({
          email: req.body.email,
          password: req.body.password,
        })

        const jwt = new JWTProvider(process.env.JWT_SECRET!)

        resp.status(200).send({
          token: jwt.generate(user),
        })
      } catch (error: any) {
        resp.status(400).send(error.message)
      }
    })
  }
}
