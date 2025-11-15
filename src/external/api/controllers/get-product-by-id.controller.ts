import { Express } from "express"

import GetProductByID from "@/core/product/service/get-product-by-id"

export default class GetProductByIDController {
  constructor(server: Express, useCase: GetProductByID, ...middlewares: any[]) {
    server.get("/api/products/:id", ...middlewares, async (req, resp) => {
      try {
        const product = await useCase.execute((req.params as any).id)

        resp.status(200).send(product)
      } catch (error: any) {
        resp.status(400).send(error.message)
      }
    })
  }
}
