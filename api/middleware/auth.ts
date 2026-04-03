import { NextFunction, Request, Response } from 'express';
import { HydratedDocument } from 'mongoose';
import User, { UserFields, UserMethods } from '../models/User';

export interface RequestWithUser extends Request {
    user?: HydratedDocument<UserFields, UserMethods>;
}

const auth = async (req: RequestWithUser, res: Response, next: NextFunction) => {
    const token = req.get('Authorization');

    if (!token) {
        return res.status(401).send({ error: 'No token present' });
    }

    const user = await User.findOne({ token });

    if (!user) {
        return res.status(401).send({ error: 'Wrong token' });
    }

    req.user = user;

    next();
};

export default auth;