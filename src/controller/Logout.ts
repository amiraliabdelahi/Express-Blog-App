import { Hono } from "hono";
import { Context } from "../../lib/context";
import { lucia } from "../../lib/auth";

export const logoutRouter = new Hono<Context>()

logoutRouter.post("/logout", async (c) => {
    const session = c.get("session");
    if (!session) return c.json({message:"There is no session to delete!"})
    await lucia.invalidateSession(session.id);
    c.header("Set-Cookie", lucia.createBlankSessionCookie().serialize());
    return c.json({message:"Success!"})
})