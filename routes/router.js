import Router from 'express';
import passport from 'passport';
import controller from '../controllers/controller.js';

const router = Router();

router.get("/", controller.homeGet);

router.post('/sign-up', controller.signUpPost);

router.post('/log-in', controller.logInPost);

router.get('/users', controller.usersGet);

router.get('/users/:username', controller.userGet);

router.post("/status", controller.statusPost);

router.post('/follow', controller.followPost);

router.post('/request', controller.requestPost);

router.get('/posts/', controller.postsGet);

router.get('/posts/:postId', controller.postIdGet);

router.post('/create-post', controller.createPostPost);

router.post('/like-post', controller.likePostPost);

router.post('/create-comment', controller.createCommentPost);

router.post('/delete-comment', controller.deleteCommentPost);

router.get('/protected', controller.protectedGet);

export {
    router
};