import mongoose from "mongoose";

// const messageSchema = new mongoose.Schema(
//   {
//     chatId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Chat",
//       required: true
//     },

//     sender:{
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true
//     },

//     text:{
//       type: String,
//       required: true
//     }
//   },
//   { timestamps: true }
// );

// export const Message = mongoose.model("Message", messageSchema);



const messageSchema = new mongoose.Schema(
  {
    chatId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat",
      required: true,
    },

    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    text: {
      type: String,
    },

    type: {
      type: String,
      enum: ["text", "image", "file"], // future-proof
      default: "text",
    },

    seenBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
     deletedFor: [
      { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    ],
  },
  { timestamps: true }
);

export const Message = mongoose.model("Message", messageSchema);

