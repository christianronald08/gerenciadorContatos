import { Request, Response, NextFunction } from "express";

export function auth(req: Request, res: Response, next: NextFunction) {
  const anyReq = req as any;
  if (anyReq.session && anyReq.session.usuario) {
    return next();
  }
  return res.redirect("/login");
}
