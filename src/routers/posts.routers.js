import {Router} from 'express';
import {getAllPosts, 
        getPostsByAuthor,
        getPostById, 
        createPost, 
        updatePost,
        deletePost} from '../controllers/posts.controllers.js';
import commentsRouter from './comments.routers.js'

const router= Router();

router.get("/", getAllPosts);
router.get("/author/:authorId", getPostsByAuthor);
router.get("/:id", getPostById);
router.post("/", createPost);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);
router.use("/", commentsRouter)

export default router;