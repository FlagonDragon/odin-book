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
  });

  return user;
  
}

async function getUsers() {

  const users = await prisma.user.findMany();

  return users;
  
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

async function getComments(postId) {

  const comments = await prisma.comment.findMany({
    where: { postId: Number(postId) },
  });

  return comments;
  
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
  createPost,
  getPosts,
  createComment,
  getComments,
  deleteComment
};

