import express from 'express';
import routers from './routers/index.routers.js';
import { manejarErrores } from './middlewares/manejarErrores.js';
import swaggerUI from 'swagger-ui-express';
import YAML from 'yamljs';

const app = express();
const PORT = 3000;

const swaggerDocument= YAML.load('./openapi.yaml');

app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: "ok",
    uptime: process.uptime(),
 });
});

app.use(express.json());
app.use(routers);
app.use(manejarErrores);
app.use('/', swaggerUI.serve);
app.get('/', swaggerUI.setup(swaggerDocument));
app.use(manejarErrores);


export default app;