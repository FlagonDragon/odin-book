import { json } from "body-parser";
import { prisma } from "../lib/prisma.js";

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
      followers: true,
      following: true,
      requesters: true,
      requesting: true,
    },
  });

  return user;
  
}

async function getUsers() {

  const users = await prisma.user.findMany();

  return users;
  
}

async function followUser(username, followerName) {

  let follower = await getUser(followerName);

  console.log('follower: ');
  console.log(follower);

  const userUpdate = await prisma.user.update({
    where: {
      username: username,
    },
    data: {
      followers: {
        connect: follower,
      },
    },
  });

  console.log('Followers update: ');
  console.log(userUpdate);

  return userUpdate;
  
}

async function createPost(title, content, authorName) {

  const post = await prisma.post.create({
    data: {
      title: title,
      content: content,
      authorName: authorName,
    },
  });

  console.log("Created post:", post);

  return post;
  
}

async function getPosts() {

  const posts = await prisma.post.findMany();

  return posts;
  
}

async function getPost(postId) {

  // const comments = await prisma.comment.findMany({
  //   where: { postId: Number(postId) },
  // });

  const post = await prisma.post.findUnique({
    where: { id: Number(postId) },
    include: {
      comments: true,
    },
  });

  return post;
  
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

export default {
  createUser,
  getUser,
  getUsers,
  followUser,
  createPost,
  getPosts,
  getPost,
  createComment,
  deleteComment
};

