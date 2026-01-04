import  {Chat}  from "../Models/chat.js";

export const createPrivateChat = async (req, res) => {
  try {
    const userId = req.user.id;
    const otherUserId = req.body.userId;
    const existingChat = await Chat.findOne({
      isGroup: false,
      members: { $all: [userId, otherUserId] },
    }).populate("lastMessage");

    if(existingChat) {
      return res.json(existingChat);
    }
    const newChat = await Chat.create({
      members: [userId, otherUserId],
      isGroup: false, 
    });

    res.status(201).json(newChat);
  } catch (err) {
    console.error("CREATE CHAT ERROR 👉", err);
    res.status(500).json({ message: "Chat creation failed" });
  }
};

export const getMyChats = async (req, res) => {
  try {
    const userId = req.user.id;

    const chats = await Chat.find({
      members: userId,
      deletedFor: { $ne: userId }, 
    })
      .populate("lastMessage")
      .sort({ updatedAt: -1 });

    res.json(chats);
  } catch (err) {
    res.status(500).json({ message: "Failed to get chats" });
  }
};


export const updateChat = async (req, res) => {
  try {
    const userId = req.user.id;
    const { chatId, name } = req.body;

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

    chat.name = name || chat.name;
    await chat.save();

    res.json(chat);
  } catch (err) {
    res.status(500).json({ message: "Chat update failed" });
  }
};

export const deleteChat = async (req, res) => {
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
    if (!chat.deletedFor.includes(userId)) {
      chat.deletedFor.push(userId);
      await chat.save();
    }

    res.json({ message: "Chat deleted for you" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
};

