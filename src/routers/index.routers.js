import {Router} from 'express';
import authorsRouter from "./authors.routers.js";
import postsRouter from "./posts.routers.js";


const routers= Router();
routers.use('/authors', authorsRouter);
routers.use('/posts', postsRouter);


export default routers;