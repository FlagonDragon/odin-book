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

router.post("/edit-profile", upload.single('myfile'), controller.editProfilePost);

router.post('/follow', controller.followPost);

router.post('/request', controller.requestPost);

router.get('/posts/', controller.postsGet);

router.get('/posts/:postId', controller.postIdGet);

router.post('/create-post', upload.single('myfile'), controller.createPostPost);

router.post('/picture', upload.single('myfile'), controller.picturePost);

router.post('/like-post', controller.likePostPost);

router.post('/create-comment', controller.createCommentPost);

router.post('/delete-comment', controller.deleteCommentPost);

router.get('/protected', controller.protectedGet);

export {
    router
};