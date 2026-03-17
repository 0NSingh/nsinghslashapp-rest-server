import type { Request, Response } from "express";

interface IMessagePayload {
    userid: string;
    message: string;
}

interface IResult {
    result: string;
}
type ErrorResponse = { error: string };
export default async function externalLoggerHandler(
    req: Request<{}, any, IMessagePayload>, 
    res: Response<IResult|ErrorResponse>
): Promise<void> {
    try {
        const { userid, message } = req.body;

        if (!userid || !message) {
            res.status(400).send({
                error: "Missing userid or message",
                
            });
            return;
        }

        console.log(`User: ${userid} | Msg: ${message}`);

        res.status(200).json({
            result: `Successfully called the api (user that called this api user-id: ${userid})`,
        });
        
    } catch (error) {
        console.error("Handler Error:", error);
        res.status(500).json({
            error: "Internal Server Error",
        });
    }
}