import express from 'express';
import joyasRouter from './routes/joyas.js';
import { reportRequest } from './middlewares/reporter.js';

const app = express();

app.use(express.json());
app.use(reportRequest);
app.use('/joyas', joyasRouter);

app.use((err, req, res, next) => {
  console.error('Unhandled error', err);
  res.status(500).json({ error: 'Ocurrio un error inesperado' });
});

export default app;
