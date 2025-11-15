import { Express } from "express"

import RegisterUser from "@/core/user/service/register-user"

export default class RegisterUserController {
  constructor(server: Express, useCase: RegisterUser) {
    server.post("/api/auth/register", async (req, resp) => {
      try {
        await useCase.execute({
          name: req.body.name,
          email: req.body.email,
          password: req.body.password,
        })
        resp.status(201).send()
      } catch (error: any) {
        resp.status(400).send(error.message)
      }
    })
  }
}
