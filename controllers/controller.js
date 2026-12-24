import db from '../db/queries.js';
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

async function homeGet(req, res) {

  res.send({homepage: 'homepage'});

};

async function protectedGet(req, res) {

  return res.status(200).json({ 
    message: "Accessed protected route succesfully!" 
  });

};

async function signUpPost(req, res) {

  const { username, password } = req.body;

  console.log('body: ');

  console.log(req.body);

  console.log(username, password);
  
  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await db.createUser(username, hashedPassword);

  return res.send(newUser);

  // res.status(200).json({ message: "User created succesfully!" });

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

async function usernameGet(req, res) {

  const { username } = req.params;

  const user = await db.getUser(username);

  return res.send(user);

};

async function editProfilePost(req, res) {

  const { username, status, picture} = req.body;

  // return res.status(200).json({ controllerBody: req.body, controllerFile: req.file })

  try {

    if (picture) {
    
      console.log('req.body: ');
      console.log(req.body);

      console.log('req.file: ');
      console.log(req.file);

      const filepath = req.file.path;
      
      const cloudUpload = await db.cloudinaryUpload(res, filepath);
      
      const imgUrl = cloudUpload.url;

      // replace for https to avoid mixed content error on frontend deploy
      let httpsUrl = imgUrl.replace("http", "https");
      
      await db.updateProfile(username, status, httpsUrl);

    } else {

      await db.updateProfile(username, status);

    }

    return res.status(200).json({ message: "Status updated succesfully!" });

  } catch(error) {

    return res.status(500).json({ error });

  }

};

async function followPost(req, res) {

  const { username, followerName, action } = req.body;

  console.log(req.body);

  const updateUser = await db.followUser(username, followerName, action);

  return res.send(updateUser);
  
};

async function requestPost(req, res) {

  const { username, requesterName, action } = req.body;

  console.log(req.body);

  const updateUser = await db.requestUser(username, requesterName, action);

  return res.send(updateUser);
  
};

async function createPostPost(req, res) {

  const { title, content, authorName, picture } = req.body;

  console.log(req.body);

  // return res.status(200).json({ controllerBody: req.body, controllerFile: req.file })

  try {

    let newPost;

    if (picture) {
    
      console.log('req.body: ');
      console.log(req.body);

      console.log('req.file: ');
      console.log(req.file);

      const filepath = req.file.path;
      
      const cloudUpload = await db.cloudinaryUpload(res, filepath);
      
      const imgUrl = cloudUpload.url;

      // replace for https to avoid mixed content error on frontend deploy
      let httpsUrl = imgUrl.replace("http", "https");

      newPost = await db.createPost(title, content, authorName, httpsUrl);

    } else {

      newPost = await db.createPost(title, content, authorName);

    }

    return res.send(newPost);

  } catch(error) {

    return res.status(500).json({ error });

  }

};

async function picturePost(req, res) {

  try {
    
    console.log('req.body: ');
    console.log(req.body);

    console.log('req.file: ');
    console.log(req.file);

    return res.send(req.file);

    // const filepath = req.file.path;
    
    // const cloudUpload = await db.cloudinaryUpload(res, filepath);
  
    // const fileUrl = cloudUpload.url;

    // return res.send(fileUrl);

  } catch(error) {

    return res.status(500).json({ error });

  }

};

async function postsGet(req, res) {

  const posts = await db.getPosts();

  console.log(posts);

  return res.send(posts);

};

async function postIdGet(req, res) {

  const { postId } = req.params;

  const post = await db.getPost(postId);

  return res.send(post);

};

async function likePostPost(req, res) {

  const { postId, username, likesNum, action } = req.body;

  try {

    await db.likePost(postId, username, likesNum, action);    

    return res.status(200).json({ message: "Post updated succesfully!" });

  } catch(error) {

    return res.status(500).send(error);

  }

};

async function createCommentPost(req, res) {

  const { content, authorName, postId } = req.body;

  try {

    const newComment = await db.createComment(content, authorName, postId);    

    return res.send(newComment);

    // res.status(200).json({ message: "Comment created succesfully!" });

  } catch(error) {

    return res.status(500).send(error);

  }

};

async function deleteCommentPost(req, res) {

  const { commentId } = req.body;

  console.log(commentId);

  try {

    await db.deleteComment(commentId);    

    res.status(200).json({ message: "Comment deleted succesfully!" });

  } catch(error) {

    return res.status(500).json({
      error: error,
      commentId: commentId
    });

  }

};

export default {
  homeGet,
  protectedGet,
  signUpPost,
  logInPost,
  userGet,
  usersGet,
  usernameGet,
  editProfilePost,
  followPost,
  requestPost,
  postsGet,
  createPostPost,
  picturePost,
  postsGet,
  postIdGet,
  likePostPost,
  createCommentPost,
  deleteCommentPost,
}