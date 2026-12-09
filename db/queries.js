import { json } from "body-parser";
import { prisma } from "../lib/prisma.js";

async function createUser(username, password) {

  const user = await prisma.user.create({
    data: {
      username: username,
      password: password
    },
  });

  console.log("Created user:", user);
  
}

async function getUser(username) {

  const user = await prisma.user.findUnique({
    where: { username: username },
  });

  return user;
  
}

async function getUsers() {

  const users = await prisma.user.findMany();

  return users;
  
}

async function updateStatus(username, status) {

  const updateUser = await prisma.user.update({
    where: { username: username },
    data: { status: status},
  });

  console.log("Update user:", updateUser);
   
}

async function updateOnline(username, online) {

  const updateUser = await prisma.user.update({
    where: { username: username },
    data: { online: online},
  });

  console.log("Update user:", updateUser);
   
}

async function getChat(chatId) {

  const chat = await prisma.chat.findUnique({
    where: { id: Number(chatId) },
    include: {
      users: true,
    },
  });

  return chat;
  
}

async function createChat(username1, username2) {

  const chat = await prisma.chat.create({
    data: {
      users: {
        connect: [{ username: username1 }, { username: username2 }], 
      }, 
    },
    include: {
      users: true,
    },
  });

  console.log("Created chat:", chat);

  return chat;
  
}

async function createGroupChat(usernames, title) {

  // console.log('sent usernames: ');
  // console.log(usernames);
  // console.log(typeof usernames);

  if ((typeof usernames) == 'string') {
    usernames = JSON.parse(usernames);
  }
  
  //change array to object format accepted by prisma, replacing each 'example' array element with {username: 'example'}
  let objectsArr = [];
  usernames.forEach(username => {
    console.log(username);
    objectsArr.push({ username: username })
  });

  const groupChat = await prisma.chat.create({
    data: {
      users: {
        connect: objectsArr, 
      }, 
      title: title,
      group: true,
    },
    include: {
      users: true,
    },
  });
  
  console.log("Created group chat:", groupChat);

  return groupChat;
  
}

async function getUserChats(userId) {

  const chats = await prisma.chat.findMany({
    where: { 
      users: {
        some: {
          id: Number(userId),
        },
      },
    },
    include: {
      users: true,
      messages: true,
    },
  });

  return chats;
  
}

async function createMessage(content, username, chatId) {

  const message = await prisma.message.create({
    data: {
      content: content,
      username: username,
      chatId: Number(chatId)
    },
  });

  console.log("Created message:", message);
  
}

async function createImageMsg(username, chatId, source) {

  const imageMsg = await prisma.message.create({
    data: {
      username: username,
      chatId: Number(chatId),
      image: true,
      source: source
    },
  });

  console.log("Created imageMsg:", imageMsg);
  
}

async function getChatMessages(chatId) {

  const messages = await prisma.message.findMany({
    where: { 
      chatId: Number(chatId),
    }
  });

  return messages;
  
}

export default {
  createUser,
  getUser,
  getUsers,
  updateStatus,
  updateOnline,
  getChat,
  createChat,
  createGroupChat,
  getUserChats,
  createMessage,
  createImageMsg,
  getChatMessages
}