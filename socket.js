import jwt from "jsonwebtoken";
import { Message } from "./Models/Message.js";
import { Chat } from "./Models/chat.js";
import { createClient } from "redis";
import { createAdapter } from "@socket.io/redis-adapter";

const onlineUsers = new Map(); 

const initSocket = async (io) => {


    const pubClient = createClient({ url: "redis://localhost:6379" });
  const subClient = pubClient.duplicate();
  await pubClient.connect();
  await subClient.connect();
  io.adapter(createAdapter(pubClient, subClient));
  
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = decoded;
      next();
    } catch (err) {
      next(new Error("Invalid token"));
    }
  });

  io.on("connection", (socket) => {
    const userId = socket.user.id;

    onlineUsers.set(userId, socket.id);
    io.emit("user-online", userId);

    // join chat
    socket.on("join-chat", async (chatId) => {
      const chat = await Chat.findById(chatId);
      if (!chat) return;

      const isMember = chat.members.some(
        (m) => m.toString() === userId
      );
      if (!isMember) return;

      socket.join(chatId);
    });

    // typing
    socket.on("typing", (chatId) => {
      socket.to(chatId).emit("typing", userId);
    });

    socket.on("stop-typing", (chatId) => {
      socket.to(chatId).emit("stop-typing", userId);
    });

    // send message
    socket.on("send-message", async ({ chatId, text }) => {
      try {
        const message = await Message.create({
          chatId,
          sender: userId,
          text,
          seenBy: [userId],
        });

        await Chat.findByIdAndUpdate(chatId, {
          lastMessage: message._id,
        });

        io.to(chatId).emit("new-message", message);
      } catch {
        socket.emit("message-error", "Message failed");
      }
    });

    socket.on("disconnect", () => {
      onlineUsers.delete(userId);
      io.emit("user-offline", userId);
    });
  });
};
export default initSocket;
