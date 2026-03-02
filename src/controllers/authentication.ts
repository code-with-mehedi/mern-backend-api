import express, {Express, Request, Response}from 'express';
import { getUserByEmail, getUserByEmailWithAuth, createUser } from '../db/users';
import { authentication, random } from '../helpers';

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }
        const user = await getUserByEmailWithAuth(email);
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        const expectedHash = authentication(password, user.authentication.salt);

        if (user.authentication.passwordHash !== expectedHash) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        const salt = random();
        user.authentication.sessionToken = authentication(user._id.toString(), salt);

        await user.save();

        res.cookie('MEHEDI-AUTH', user.authentication.sessionToken, { domain: 'localhost', path: '/' });

        return res.status(200).json(user).end();
    } catch (error) {
        console.log(error);
        return res.sendStatus(400);
    }
}

export const register = async (req: Request, res: Response) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Username, email, and password are required' });
        }
        const  existingUser = await getUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ message: 'Email already in use' });
        }
        const salt = random();
        const user = await createUser({
            username,
            email,
            authentication: {
                salt,
                passwordHash: authentication(password, salt),
            }
        });
        return res.status(200).json(user).end();
    } catch (error) {
        console.log(error);
        return res.sendStatus(400);
    }
}
