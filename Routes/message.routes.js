import express from "express";
import {authMiddleware} from "../Middlewares/auth.middleware.js";
import {
  createMessage,
  getMessages,
  updateMessage,
  deleteMessage
} from "../controller/message.controller.js";

const Messagerouter = express.Router();


Messagerouter.post("/createMessage", authMiddleware,createMessage);


Messagerouter.get("/Message/:chatId", authMiddleware,getMessages);


Messagerouter.put("/Message/:messageId", authMiddleware,updateMessage);


Messagerouter.delete("/Message/:messageId", authMiddleware, deleteMessage);

export default Messagerouter;
