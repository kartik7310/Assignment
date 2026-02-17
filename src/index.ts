import express, { type Request, type Response } from 'express';
import { prisma } from './lib/prisma';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    res.json({ message: 'Welcome to the Express + TypeScript + Prisma API!' });
});


app.get('/health', async (req: Request, res: Response) => {
    res.json({ message: 'All Good' });
});

app.listen(port, async () => {
    await prisma.$connect().then(() => {
        console.log('Connected to database');
    }).catch((error) => {
        console.error('Failed to connect to database:', error);
    });
    console.log(`Server is running on port ${port}`);
});
