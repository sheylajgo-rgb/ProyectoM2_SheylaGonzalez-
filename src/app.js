import express from 'express';
import routers from './routers/index.routers.js';
import { manejarErrores } from './middlewares/manejarErrores.js';

const app = express();
const PORT = 3000;

app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: "ok",
    uptime: process.uptime(),
 });
});

app.use(express.json());
app.use(routers);
app.use(manejarErrores);

export default app;