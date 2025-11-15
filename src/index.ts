import dotenv from "dotenv"
import express from "express"

import GetProductByID from "@/core/product/service/get-product-by-id"
import RegisterUser from "@/core/user/service/register-user"
import UserLogin from "@/core/user/service/user-login"

import AuthMiddleware from "@/external/api/auth-middleware"
import GetProductByIDController from "@/external/api/controllers/get-product-by-id.controller"
import RegisterUserController from "@/external/api/controllers/register-user.controller"
import UserLoginController from "@/external/api/controllers/user-login.controller"
import BcryptEncryption from "@/external/auth/bcrypt-encryption"
import PostgresUserRepository from "@/external/db/user/postgres-user-repository"

dotenv.config()

const app = express()
const port = process.env.API_PORT ?? 4000

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// open routes
const userRepository = new PostgresUserRepository()
const cryptoProvider = new BcryptEncryption()
const registerUser = new RegisterUser(userRepository, cryptoProvider)
const userLogin = new UserLogin(userRepository, cryptoProvider)

new RegisterUserController(app, registerUser)
new UserLoginController(app, userLogin)

// auth routes
const authMiddleware = AuthMiddleware(userRepository)
const getProductByID = new GetProductByID()

new GetProductByIDController(app, getProductByID, authMiddleware)

app.listen(port, () => {
  console.log(`🔥 HTTP server running on http://localhost:${port}`)
})
