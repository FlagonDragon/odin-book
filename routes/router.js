import Router from 'express';
import passport from 'passport';
import controller from '../controllers/controller.js';

const router = Router();

router.get("/", controller.homeGet);

router.get('/users', controller.usersGet);

router.get('/users/:userId', controller.userIdGet);

router.get('/users/:userId', controller.userIdGet);

router.get('/follow/:username', controller.followGet);

router.post('/follow', controller.followPost);

router.get('/posts/', controller.postsGet);

router.get('/posts/:postId', controller.postIdGet);

router.post('/sign-up', controller.signUpPost);

router.post('/log-in', controller.logInPost);

router.post('/create-post', controller.createPostPost);

router.post('/create-comment', controller.createCommentPost);

router.post('/delete-comment', controller.deleteCommentPost);

router.get('/protected', controller.protectedGet);

export {
    router
};