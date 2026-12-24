import Router from 'express';
import passport from 'passport';
import controller from '../controllers/controller.js';

import { createRequire } from "module";
const require = createRequire(import.meta.url);
const upload = require("../middleware/multer");

const router = Router();

router.get("/", controller.homeGet);

router.post('/sign-up', controller.signUpPost);

router.post('/log-in', controller.logInPost);

router.get('/users', controller.usersGet);

router.get('/users/:username', controller.userGet);

router.post("/edit-profile", passport.authenticate('jwt', { session: false }), upload.single('myfile'), controller.editProfilePost);

router.post('/follow', passport.authenticate('jwt', { session: false }), controller.followPost);

router.post('/request', passport.authenticate('jwt', { session: false }), controller.requestPost);

router.get('/posts/', controller.postsGet);

router.get('/posts/:postId', controller.postIdGet);

router.post('/create-post', passport.authenticate('jwt', { session: false }), upload.single('myfile'), controller.createPostPost);

router.post('/picture', passport.authenticate('jwt', { session: false }), upload.single('myfile'), controller.picturePost);

router.post('/like-post', passport.authenticate('jwt', { session: false }), controller.likePostPost);

router.post('/create-comment', passport.authenticate('jwt', { session: false }), controller.createCommentPost);

router.post('/delete-comment', passport.authenticate('jwt', { session: false }), controller.deleteCommentPost);

router.get('/protected', passport.authenticate('jwt', { session: false }), controller.protectedGet);

export {
    router
};