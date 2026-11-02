import { Request , Response , NextFunction } from "express";
import jwt from 'jsonwebtoken'


interface userData {
    id: number;
    name: string;
    email: string;
    
    role: string;

}


export const generateToken =(user: userData)=> {
    const payload = user;
    return jwt.sign(payload, "asdf,ghjkl", {
        expiresIn: "10days",
    });
}


export interface customuserRequest extends Request {
  User?: userData
}


export const verifyToken = (
  req: customuserRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const Token =
      req.headers.authorization?.startsWith("Bearer") &&
      req.headers.authorization?.split(" ")[1];

    // console.log(Token)

    if (!Token) {
      return res.json({
        IsSuccess: false,
        message: "You cano not login without Token",
      });
    }

    const decode: userData | any = jwt.verify(Token, "asdf,ghjkl");

    req.User = { ...decode };
    next();
  } catch (error) {
    console.log(error);
    return res.json({
      IsSuccess: false,
      message: "unKwon Token ",
    });
  }
};