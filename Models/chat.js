
// const chatSchema = new mongoose.Schema(
//   {
//     isGroup: {
//       type: Boolean,
//       default: false
//     },

//     name: {
//       type: String,   
//     },

//     members: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "User",
//         required: true
//       }
//     ],

//     lastMessage: {
//       type: String 
//     }
//   },
//   { timestamps: true }
// );

// export const Chat = mongoose.model("Chat", chatSchema);
import mongoose from "mongoose";

const chatSchema = new mongoose.Schema(
  {
    isGroup: {
      type: Boolean,
      default: false,
    },

    name: {
      type: String, 
    },

    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
    ],

    lastMessage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Message", // link to Message model
    },

    deletedFor: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
],

  },
  { timestamps: true }
);

export const Chat = mongoose.model("Chat", chatSchema);
