import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const app = express();
const port = 8000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const run = async () => {
    await mongoose.connect('mongodb://localhost/forum_db');

    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
};

run().catch(console.error);