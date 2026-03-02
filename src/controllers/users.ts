import express, {Express, Request, Response, NextFunction} from 'express';

import { getUsers, deleteUserById, updateUserById, getUserById } from '../db/users';

export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await getUsers();
        return res.status(200).json(users);
    } catch (error) {
        console.log(error);
        return res.sendStatus(400);
    }
}

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: 'User ID is required' });
        }
        const deletedUser = await deleteUserById(id);

        return res.status(200).json(deletedUser);
    } catch (error) {
        console.log(error);
        return res.sendStatus(400);
    }
}

export const updateUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { username, email } = req.body;
        if (!username && !email) {
            return res.status(400).json({ message: 'At least one of username or email is required' });
        }
        const user = await getUserById(id);
        user.username = username;

        await user?.save();

        return res.status(200).json(user).end;
        
    } catch (error) {
        console.log(error);
        return res.sendStatus(400);
    }
}   
