import express from "express"
import { login, register } from "../controller/User.controller.js"
const Userroutes = express.Router()

Userroutes.post("/register",register)
Userroutes.post("/login",login)

export default Userroutes







