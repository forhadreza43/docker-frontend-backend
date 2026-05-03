import express, { type Request, type Response } from 'express';
import cors from 'cors';
import 'dotenv/config';
import taskRoute from './src/routes/task/route';
const PORT = process.env.PORT || 3000;
const app = express();

app.use(
   cors({
      origin: '*',
   })
);

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
   console.log('first');
   res.send('Home');
});

app.use('/api', taskRoute);

app.listen(PORT, () => {
   console.log(`Server is running on port: ${PORT}`);
});
