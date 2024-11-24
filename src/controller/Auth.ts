import { eq } from "drizzle-orm";
import { Context } from "hono";
import { db } from "../../drizzle";
import { usersTable } from "../../drizzle/schema";
import { lucia } from "../../lib/auth";
export const Register = async (c: Context) => {
  const data = await c.req.formData();
  const emailVerify = await db
    .select({
      emailExist: usersTable.email,
    })
    .from(usersTable);
  const user = emailVerify[0];
  if ((data.get("email") as string) == user.emailExist)
    return c.text("This user is Exists!", 300);
  await db.insert(usersTable).values({
    email: data.get("email") as string,
    password: data.get("password") as string,
    username: data.get("username") as string,
  });
  return c.text("Succesfull!", 200);
};
export const Login = async (c: Context) => {
  const data = await c.req.formData();
  const emailVerify = await db
    .select({ id: usersTable.id, email: usersTable.email })
    .from(usersTable)
    .where(eq(usersTable.email, data.get("email") as string));
  const passwordVerify = await db
    .select({ password: usersTable.password })
    .from(usersTable)
    .where(eq(usersTable.password, data.get("password") as string));
  const users = emailVerify[0];
  const users2 = passwordVerify[0];
  if (!users.email || !users2.password) {
    return c.text("Email or password incorrect!", 404);
  }
  const session = await lucia.createSession(users.id, {});
  c.header("Set-Cookie", lucia.createSessionCookie(session.id).serialize(), {
    append: true,
  });
  c.header("Location", "/", { append: true });
  return console.log("hale");
};
export const Logout = async (c: Context) => {
  const session = c.get("session");
  if (!session) return console.log("There is no Session!");
  await lucia.invalidateSession(session.id);
  c.header("Set-Cookie", lucia.createBlankSessionCookie().serialize());
  return console.log("Hale");
};
export const RedirectLogin = async (c: Context) => {
  const session = c.get("session");
  if (session) {
    return c.redirect("/");
  }
};
