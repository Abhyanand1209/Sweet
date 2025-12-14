import { Request, Response } from "express";
import * as service from "../services/sweets.service.js";

export const addSweet = async (req: Request, res: Response) =>
  res.json(await service.createSweet(req.body));

export const listSweets = async (_: Request, res: Response) =>
  res.json(await service.getSweets());

export const editSweet = async (req: Request, res: Response) =>
  res.json(await service.updateSweet(req.params.id, req.body));

export const removeSweet = async (req: Request, res: Response) =>
  res.json(await service.deleteSweet(req.params.id));

export const purchase = async (req: Request, res: Response) => {
  try {
    res.json(await service.purchaseSweet(req.params.id));
  } catch {
    res.status(400).json({ message: "Out of stock" });
  }
};

export const restock = async (req: Request, res: Response) =>
  res.json(await service.restockSweet(req.params.id, req.body.quantity));