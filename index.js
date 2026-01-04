// import express from "express";
// const app = express()

// app.use(express.json())
// app.use(cookieParser())

// import  dotenv  from "dotenv";

// dotenv.config()

// import { DB } from "./DB/DB.js";
// import Userroutes from "./Routes/User.Routes.js";
// import cookieParser from "cookie-parser";
// DB()

// app.get('/',(req,resp)=>{
//     resp.send("hello world")
// })
// app.use("/api/v1", Userroutes)
// const PORT = process.env.PORT || 9000

// app.listen(PORT,()=>{
//     console.log(`server is running on the PORT ${PORT}`)
// })


import express from "express";
import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import { DB } from "./DB/DB.js";
import Userroutes from "./Routes/User.Routes.js";
import initSocket from "./socket.js";
import Messagerouter from "./Routes/message.routes.js";
import Chatrouter from "./Routes/chat.routes.js";

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(express.json());
app.use(cookieParser());

DB();

app.use("/api/v1", Userroutes);
app.use("/api/v1",Messagerouter)
app.use("/api/v1",Chatrouter)
initSocket(io);

const PORT = process.env.PORT || 9000;
server.listen(PORT, () => {
  console.log(`server is running on PORT ${PORT}`);
});
