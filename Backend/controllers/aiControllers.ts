import type { Request, Response } from "express";

export const Chats = (req: Request, res: Response) => {
  res.json({ message: "Chats controller working 🚀" });
};

export const About = (req: Request, res: Response) => {
  res.json({ message: "About Me controller working 🚀" });
};

export const Projects = (req: Request, res: Response) => {
  res.json({ message: "Projects controller working 🚀" });
};

export const Community = (req: Request, res: Response) => {
  res.json({ message: "Community controller working 🚀" });
};

export const Settings = (req: Request, res: Response) => {
  res.json({ message: "Settings controller working 🚀" });
};