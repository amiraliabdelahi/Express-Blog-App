import { Hono } from "hono";
import { Context } from "../../lib/context";
import { usersTable } from "../../drizzle/schema";
import { and, eq } from "drizzle-orm";
import { db } from "../../drizzle";
import { z } from "zod";
import { lucia } from "../../lib/auth";

export const loginRouter = new Hono<Context>();
const loginSchema = z.object({
    email: z.string().email(),
    password: z.string()
  })
loginRouter.get("/login", async (c) => {
    const session = c.get("session");
	if (session) {
		return c.redirect("/");
	}
})
loginRouter.post("/login",async (c) => {
    const validatedFileds = loginSchema.safeParse(await c.req.json())

    if(validatedFileds.error) return c.text('invalid email or username provided', 400)

    const {email, password} = validatedFileds.data

    const existingUser = await db
        .select({ id: usersTable.id })
        .from(usersTable)
        .where(and(eq(usersTable.email, email),eq(usersTable.password, password))).then(res => res[0])

    if(!existingUser) return c.text('incorrect email or password', 403)

    const session = await lucia.createSession(existingUser.id, {});
    c.header("Set-Cookie", lucia.createSessionCookie(session.id).serialize(), { append: true });
    c.header("Location", "/", { append: true })
    return c.json({ message:"ok" })
})