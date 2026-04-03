import multer from 'multer';
import { promises as fs } from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';

const imagePath = path.join(__dirname, 'public/images');

const storage = multer.diskStorage({
    destination: async (_req, _file, cb) => {
        await fs.mkdir(imagePath, { recursive: true });
        cb(null, imagePath);
    },
    filename: (_req, file, cb) => {
        cb(null, randomUUID() + path.extname(file.originalname));
    }
});

export const imagesUpload = multer({ storage });