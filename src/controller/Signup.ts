import { Hono } from "hono";
import { Context } from "../../lib/context";
import { usersTable } from "../../drizzle/schema";
import { db } from "../../drizzle";

export const signupRouter = new Hono<Context>();

signupRouter.post("/signup", async (c) => {
    const formdata = await c.req.json()
  
    const emailVerify = await db
    .select({
      id: usersTable.id,
      email: usersTable.email,
    })
    .from(usersTable).then(res => res[0])
  
    if (formdata.email == emailVerify.email) return c.text("This user is Exists!", 400);
  
    await db.insert(usersTable).values({
      id: emailVerify.id + 1,
      email: formdata.email,
      password: formdata.password,
      username: formdata.username,
    });
  
    return c.redirect("/");
})