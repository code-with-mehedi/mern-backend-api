import express, {Express, Request, Response, NextFunction} from 'express';
import {get, merge} from 'lodash';

import { getUserBySessionToken } from '../db/users';

export const isOwner = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const currentUserId = get(req, 'identity._id') as unknown;
        if (!currentUserId || currentUserId.toString() !== id) {
            return res.status(403).json({ message: 'Forbidden' });
        }
        next();
    } catch (error) {
        console.log(error);
        return res.sendStatus(400);
    }
}

export const isAuthenticated = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const sessionToken = get(req, 'cookies.MEHEDI-AUTH');
        if (!sessionToken) {
            return res.status(403).json({ message: 'Forbidden' });
        }
        const existingUser = await getUserBySessionToken(sessionToken);
        if (!existingUser) {
            return res.status(403).json({ message: 'Forbidden' });
        }
        merge(req, { identity: existingUser });
        return next();
    } catch (error) {
        console.log(error);
        return res.sendStatus(400);
    }
}
