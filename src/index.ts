import { Context, Hono } from "hono";
import { cors } from "hono/cors";
import { Login, Logout, RedirectLogin, Register } from "./controller/Auth";
import {
  createBlog,
  deleteBlog,
  getBlogs,
  updateBlog,
} from "./controller/Blog";
import { lucia } from "../lib/auth";
import { verifyRequestOrigin } from "lucia";
const app = new Hono();
app.use(cors());
app.use("*", async (c, next) => {
  if (c.req.method === "GET") {
    return next();
  }
  const originHeader = c.req.header("Origin") ?? null;
  const hostHeader = c.req.header("Host") ?? null;
  if (
    !originHeader ||
    !hostHeader ||
    !verifyRequestOrigin(originHeader, [hostHeader])
  ) {
    return c.body(null, 403);
  }
  return next();
});
app.use("*", async (c: Context, next) => {
  const sessionId = lucia.readSessionCookie(c.req.header("Cookie") ?? "");
  if (!sessionId) {
    c.set("user", null);
    c.set("session", null);
    return next();
  }
  const { session, user } = await lucia.validateSession(sessionId!);
  if (session && session.fresh)
    c.header("Set-Cookie", lucia.createSessionCookie(session.id).serialize(), {
      append: true,
    });
  if (!session)
    c.header("Set-Cookie", lucia.createBlankSessionCookie().serialize(), {
      append: true,
    });
  c.set("session", session);
  c.set("user", user);
  console.log(user?.email);
  return next();
});
app.get("/", (c) => {
  return c.text("Hello Hono!");
});
//Blog Requests
app.get("/blogs", getBlogs);
app.delete("/blogs/:id", deleteBlog);
app.post("/blogs/createBlog", createBlog);
app.put("/blogs/updateBlog/:id", updateBlog);
//Auth Requests
app.post("/login", Login);
app.post("/logout", Logout);
app.post("/register", Register);
app.get("/login", RedirectLogin);
export default app;
