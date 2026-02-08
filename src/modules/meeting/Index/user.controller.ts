import type { Request, Response } from "express";
import { CreateUserSchema } from "../dto/createUser.dto.js";
import { UserService } from "../service/user.service.js";

export const createUser = async (req: Request, res: Response) => {
    try {
        const body = CreateUserSchema.parse(req.body);
        const user = await UserService.createUser(body);
        res.status(201).json(user);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};

export const getUser = async (req: Request, res: Response) => {
    try {
        const user = await UserService.getUserById(Number(req.params.id));
        res.json(user);
    } catch (err: any) {
        res.status(404).json({ message: err.message });
    }
};
