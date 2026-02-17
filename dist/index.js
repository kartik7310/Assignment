import express, {} from 'express';
import { prisma } from './config/prisma';
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Express + TypeScript + Prisma API!' });
});
app.get('/health', async (req, res) => {
    res.json({ message: 'All Good' });
});
app.listen(port, () => {
    prisma.$connect().then(() => {
        console.log('Connected to database');
    }).catch((error) => {
        console.error('Failed to connect to database:', error);
    });
    console.log(`Server is running on port ${port}`);
});
//# sourceMappingURL=index.js.map