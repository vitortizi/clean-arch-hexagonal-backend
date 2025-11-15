import Errors from "@/core/shared/errors"
import UseCase from "@/core/shared/use-case"

import Product from "../model/product"

export default class GetProductByID implements UseCase<string, Product> {
  constructor() {}

  async execute(id: string): Promise<Product> {
    return {
      id,
      name: "Product",
      price: 29.99,
    }
  }
}
