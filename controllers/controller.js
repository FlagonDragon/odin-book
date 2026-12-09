import db from '../db/queries.js';
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

function homeGet(req, res) {

  res.send('Homepage');

};

async function userGet(req, res) {

  const { username } = req.params;

  const user = await db.getUser(username);

  console.log(user);
  
  return res.send(user);

};

async function usersGet(req, res) {

  const users = await db.getUsers();

  console.log(users);
  
  return res.send(users);

};

async function signUpPost(req, res) {

  const { username, password } = req.body;

  console.log('body: ');

  console.log(req.body);

  console.log(username, password);
  
  const hashedPassword = await bcrypt.hash(password, 10);

  await db.createUser(username, hashedPassword);

  res.status(200).json({ message: "User created succesfully!" });

};

async function logInPost(req, res) {

  let { username, password } = req.body;

  const user = await db.getUser(username);

  if (user != null && username === user.username) {

    const match = await bcrypt.compare(password, user.password);

    if (match) { 

      const opts = {}
      opts.expiresIn = 120; 
      const secret = process.env.SECRET
      const token = jwt.sign({ username }, secret, opts);

      return res.status(200).json({
        message: "Auth Passed",
        username,
        id: user.id,
        token
      });

    }
  }
  
  return res.status(401).json({ message: "Auth Failed" });

};

async function statusPost(req, res) {

  const { username, status } = req.body;

  await db.updateStatus(username, status);
  
  res.status(200).json({ message: "Status updated succesfully!" });

};

async function onlinePost(req, res) {

  const { username, online } = req.body;

  await db.updateOnline(username, online);
  
  res.status(200).json({ message: "Online status updated succesfully!" });

};

async function protectedGet(req, res) {

  return res.status(200).json({ 
    message: "Accessed protected route succesfully!" 
  });

};

async function chatPost(req, res) {

  const { username1, username2, group, usernames, title } = req.body;

  console.log('body: ');

  console.log(req.body);

  if (group) {

    try {
  
      const newGroup = await db.createGroupChat(usernames, title);

      return res.status(200).json({ message: "Group chat created succesfully!", newGroup: newGroup });

    } catch(error) {

      return res.status.json({ message: error });

    }

  } else {

    try {
  
      const newChat = await db.createChat(username1, username2);

      return res.send(newChat)

    } catch(error) {

      return res.status.json({ message: error });

    }

  }

};

async function userChatsGet(req, res) {

  const { userId } = req.params;

  console.log('body: ');

  console.log(req.body);
  
  const chats = await db.getUserChats(userId);

  console.log(chats);
  
  return res.send(chats)

};

async function messagePost(req, res) {

  const { content, username, chatId, image, source } = req.body;

  console.log('body: ');

  console.log(req.body);

  if (image && source ) {
    
    await db.createImageMsg(username, chatId, source);

    res.status(200).json({ message: "ImageMsg created succesfully!" });

  } else {
  
    await db.createMessage(content, username, chatId);

    res.status(200).json({ message: "Message created succesfully!" });

  }

};

async function chatMessagesGet(req, res) {

  const { chatId } = req.params;

  console.log('body: ');

  console.log(req.body);
  
  const messages = await db.getChatMessages(chatId);

  console.log(messages);
  
  return res.send(messages)

};

export default {
  homeGet,
  userGet,
  usersGet,
  statusPost,
  onlinePost,
  signUpPost,
  logInPost,
  protectedGet,
  chatPost,
  userChatsGet,
  messagePost,
  chatMessagesGet
}