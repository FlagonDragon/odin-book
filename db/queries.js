import { prisma } from "../lib/prisma.js";

import { createRequire } from "module";
const require = createRequire(import.meta.url);
const cloudinary = require("../utils/cloudinary.js");

async function createUser(username, password) {

  const user = await prisma.user.create({
    data: {
      username: username,
      password: password,
    },
  });

  console.log("Created user:", user);

  return user;
  
}

async function getUser(username) {

  const user = await prisma.user.findUnique({
    where: { username: username },
    include: {
      posts: {
        include: {
          likedBy: true,
          comments: {
            orderBy : { id: "desc" },
          }
        },
        orderBy : { id: "desc" },
      },
      followers: true,
      following: true,
      requesters: true,
      requesting: true,
    },
  });

  return user;
  
}

async function getUsers() {

  const users = await prisma.user.findMany({
    include: {
      followers: true,
      following: true,
      requesters: true,
      requesting: true,
    },
  });

  return users;
  
}

async function followUser(username, followerName, action) {

  let follower = await getUser(followerName);

  let userUpdate;

  // follow if action add, unfollow if action remove

  if (action == 'add') {

    userUpdate = await prisma.user.update({
      where: {
        username: username,
      },
      data: {
        followers: {
          connect: {username: follower.username},
        },
      },
    });

  }

  
  if (action == 'remove') {

    let followersArr = []

    const followedUser = await getUser(username);

    for (let user of followedUser.followers) {      

      if (user.username != followerName) {
        followersArr.push(user.username);
      }

    }

    let objectsArr = [];
    followersArr.forEach(username => {
      console.log(username);
      objectsArr.push({ username: username })
    });

    userUpdate = await prisma.user.update({
      where: {
        username: username,
      },
      data: {
        followers: {
          set: objectsArr
        }
      },
    });

  }

  console.log('Followers update: ');
  console.log(userUpdate);

  return userUpdate;
  
}

async function requestUser(username, requesterName, action) {

  let requester = await getUser(requesterName);

  let userUpdate;

  // request if action add, dismiss if action remove

  if (action == 'add') {

    userUpdate = await prisma.user.update({
      where: {
        username: username,
      },
      data: {
        requesters: {
          connect: {username: requester.username},
        },
      },
    });

  }

  
  if (action == 'remove') {

    let requestersArr = []

    const requestedUser = await getUser(username);

    for (let user of requestedUser.requesters) {      

      if (user.username != requesterName) {
        requestersArr.push(user.username);
      }

    }

    let objectsArr = [];
    requestersArr.forEach(username => {
      console.log(username);
      objectsArr.push({ username: username })
    });

    userUpdate = await prisma.user.update({
      where: {
        username: username,
      },
      data: {
        requesters: {
          set: objectsArr
        }
      },
    });

  }

  console.log('Requests update: ');
  console.log(userUpdate);

  return userUpdate;
  
}

async function updateProfile(username, status, picture) {

  let updateUser;

  if (picture) {

    updateUser = await prisma.user.update({
      where: { username: username },
      data: { 
        status: status,
        picture: picture,
      },
    });

  } else {

    updateUser = await prisma.user.update({
      where: { username: username },
      data: { 
        status: status,
      },
    });

  }

  console.log("Update user:", updateUser);
   
}

async function createPost(title, content, authorName, picture) {

  let post;

  if (picture) {

    post = await prisma.post.create({
      data: {
        title: title,
        content: content,
        authorName: authorName,
        picture: picture,
      },
    });

  } else {

    post = await prisma.post.create({
      data: {
        title: title,
        content: content,
        authorName: authorName,
      },
    });

  }

  console.log("Created post:", post);

  return post;
  
}

async function getPosts() {

  const posts = await prisma.post.findMany({
    include: {
      likedBy: true,
      comments: true,
    },
    orderBy: { id: "desc" },
  });

  return posts;
  
}

async function getPost(postId) {

  const post = await prisma.post.findUnique({
    where: { id: Number(postId) },
    include: {
      likedBy: true,
      comments: {
        orderBy : { id: "desc" },
      }
    },
  });

  return post;
  
}

async function likePost(postId, username, likesNum, action) {

  let user = await getUser(username);

  let postUpdate;

  // like if action add, remove like if action remove
  if (action == 'add') {
    
    postUpdate = await prisma.post.update({
      where: {
        id: Number(postId),
      },
      data: {
        likes: Number(likesNum),
        likedBy: {
          connect: {username: user.username},
        },
      },
    });

  }

  if (action == 'remove') {

    let likedByArr = []

    const post = await getPost(postId);

    for (let user of post.likedBy) {      

      if (user.username != username) {
        likedByArr.push(user.username);
      }

    }

    let objectsArr = [];
    likedByArr.forEach(username => {
      console.log(username);
      objectsArr.push({ username: username })
    });

    postUpdate = await prisma.post.update({
      where: {
        id: Number(postId),
      },
      data: {
        likes: Number(likesNum),
        likedBy: {
          set: objectsArr
        }
      },
    });

  }

  console.log('Post update: ');
  console.log(postUpdate);
  
}

async function createComment(content, authorName, postId) {

  const comment = await prisma.comment.create({
    data: {
      content: content,
      authorName: authorName,
      postId: Number(postId),
    },
  });

  console.log("Created comment:", comment);

  return comment;
  
}

async function deleteComment(commentId) {

  console.log(commentId);

  await prisma.comment.delete({
    where: { id: Number(commentId) },
  });

  console.log('Comment deleted');
 
}

function cloudinaryUpload(res, filepath) {

  return cloudinary.uploader.upload(filepath, function (err, result){

    if(err) {

      console.log(err);

      return res.status(500).json({
        success: false,
        message: "Error"
      })

    }

    return result;
    
  });
          
}

export default {
  createUser,
  getUser,
  getUsers,
  followUser,
  requestUser,
  updateProfile,
  createPost,
  getPosts,
  getPost,
  likePost,
  createComment,
  deleteComment,
  cloudinaryUpload,
};

