import type { Request, Response } from "express";
import User from "../models/User";

export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await User.find();
        if (!users) return res.status(404).json({ message: "User not found" });
        res.status(200).json(users);
    } catch (error) {
        res.status(400).json({ message: "Error fetching users" });
    }
};

export const getOneUser = async (req: Request, res: Response) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: "User not found" });
        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ message: `Error fetching the user: ${req.params.id}` });
    }
};

export const createUser = async (req: Request, res: Response) => {
    try {
        const user = await User.create(req.body);
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ message: `Error creating the user` });
    }
};

export const updateUser = async (req: Request, res: Response) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' });
        if (!user) return res.status(404).json({ message: "User not found" });
        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ message: `Error updating the user: ${req.params.id}` });
    }
};

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const user = await User.findByIdAndDelete (req.params.id);
        if (!user) return res.status(404).json({ message: "User not found" });
        res.status(204).send();
    } catch (error) {
        res.status(400).json({ message: `Error deleting the user: ${req.params.id}` });
    }
};
