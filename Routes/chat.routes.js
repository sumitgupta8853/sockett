import express from "express";
import {authMiddleware} from "../Middlewares/auth.middleware.js";
import {
  createPrivateChat,
  getMyChats,
  updateChat,
  deleteChat,
} from "../controller/chat.controller.js";

const Chatrouter = express.Router();


Chatrouter.post("/chat/private",authMiddleware,createPrivateChat);

Chatrouter.get("/getChat",authMiddleware,getMyChats);

Chatrouter.put("/:chatId",authMiddleware,updateChat);

Chatrouter.delete("/:chatId",authMiddleware,deleteChat);

export default Chatrouter;

