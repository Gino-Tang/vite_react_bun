import express from 'express';
import type { Request, Response } from 'express';
import dotenv from 'dotenv';

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req: Request, res: Response) => {
   res.send('Hello GinDream');
});
app.get('/api/hello', (req: Request, res: Response) => {
   res.json({ message: 'Hello GinDream' });
});
app.get('/', (req: Request, res: Response) => {
   res.send('Hello GinDream');
});

app.listen(port, () => {
   console.log(`Server is running on http://localhost:${port}`);
});
