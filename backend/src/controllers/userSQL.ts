import type { Request, Response } from "express";
import { pool } from "../config/pgPool";

// Define the row type so result.rows has type hints
interface UserRow {
  id: number;
  name: string;
  email: string;
}

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await pool.query<UserRow>("SELECT * FROM users ORDER BY id");
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
};

export const getOneUser = async (req: Request, res: Response) => {
  try {
    const result = await pool.query<UserRow>(
      "SELECT * FROM users WHERE id = $1",
      [req.params.id]
    );
    const user = result.rows[0];
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: `Error fetching the user: ${req.params.id}` });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;
    const result = await pool.query<UserRow>(
      "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
      [name, email]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(400).json({ message: "Error creating the user" });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;
    const result = await pool.query<UserRow>(
      "UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *",
      [name, email, req.params.id]
    );
    const user = result.rows[0];
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (error) {
    res.status(400).json({ message: `Error updating the user: ${req.params.id}` });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      "DELETE FROM users WHERE id = $1 RETURNING id",
      [req.params.id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: `Error deleting the user: ${req.params.id}` });
  }
};