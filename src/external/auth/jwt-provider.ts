import jwt from "jsonwebtoken"

export default class JWTProvider {
  constructor(private secret: string) {}

  generate(payload: string | object): string {
    return jwt.sign(payload, this.secret, {
      expiresIn: "7d",
    })
  }

  get(token: string): string | object {
    return jwt.verify(token, this.secret)
  }
}
