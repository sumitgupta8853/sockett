import { Message } from "../Models/Message.js";
import { Chat } from "../Models/chat.js";

export const createMessage = async (req, res) => {
  try {
    const userId = req.user.id;
    const { chatId, text } = req.body;

   
    if (!chatId || !text?.trim()) {
      return res.status(400).json({ message: "chatId and text required" });
    }

    
    const chat = await Chat.findById(chatId);
    if (!chat) {
      return res.status(404).json({ message: "Chat not found" });
    }

    
    const isMember = chat.members.some(
      (m) => m.toString() === userId
    );
    if (!isMember) {
      return res.status(403).json({ message: "Not allowed" });
    }

    
    const message = await Message.create({
      chatId,
      sender: userId,
      text,
      seenBy: [userId],
    });

    
    await Chat.findByIdAndUpdate(chatId, {
      lastMessage: message._id,
      $pull: { deletedFor: userId }, // restore if deleted
    });

    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ message: "Message creation failed" });
  }
};


export const getMessages = async (req, res) => {
  try {
    const userId = req.user.id;
    const { chatId } = req.params;

    
    const chat = await Chat.findById(chatId);
    if (!chat) {
      return res.status(404).json({ message: "Chat not found" });
    }

    
    const isMember = chat.members.some(
      (m) => m.toString() === userId
    );
    if (!isMember) {
      return res.status(403).json({ message: "Not allowed" });
    }

    
    const messages = await Message.find({ chatId,
        deletedFor: { $ne: userId }
     })
      .sort({ createdAt: 1 }) 
      .populate("sender", "name"); 

    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: "Failed to get messages" });
  }
};


export const updateMessage = async (req, res) => {
  try {
    const userId = req.user.id;
    const { messageId } = req.params;
    const { text } = req.body;

    if (!text?.trim()) {
      return res.status(400).json({ message: "Text required" });
    }

    
    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }
 
if (message.sender.toString() !== userId) {
      return res.status(403).json({ message: "Not allowed" });
    }

    message.text = text;
    await message.save();

    res.json(message);
  } catch (err) {
    res.status(500).json({ message: "Message update failed" });
  }
};

export const deleteMessage = async (req, res) => {
  try {
    const userId = req.user.id;
    const { messageId } = req.params;

    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }
    if (message.sender.toString() === userId) {
      await message.deleteOne();
      return res.json({ message: "Message deleted for everyone" });
    } else {
      if (!message.deletedFor.includes(userId)) {
        message.deletedFor.push(userId);
        await message.save();
      }
      return res.json({ message: "Message deleted for you" });
    }
  } catch (err) {
    res.status(500).json({ message: "Message deletion failed" });
  }
};