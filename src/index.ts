import { Hono } from "hono";
import { cors } from "hono/cors";
import { lucia } from "../lib/auth";
import type { Context } from "../lib/context";
import { loginRouter } from "./controller/Login";
import { logoutRouter } from "./controller/Logout";
import { signupRouter } from "./controller/Signup";
import { getArticleFn } from "./controller/getArticle";
import { deleteArticleFn } from "./controller/deleteArticle";
import { createArticleFn } from "./controller/createArticle";
import { updateArticleFn } from "./controller/updateArticle";

const app = new Hono<Context>();
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

// app.use("*", async (c, next) => {
//   if (c.req.method === "GET") {
//     return next();
//   }
//   const originHeader = c.req.header("Origin") ?? null;
//   const hostHeader = c.req.header("Host") ?? null;
//   if (
//     !originHeader ||
//     !hostHeader ||
//     !verifyRequestOrigin(originHeader, [hostHeader])
//   ) {
//     return c.body(null, 403);
//   }
//   return next();
// });

app.use("*", async (c, next) => {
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
  return next();
});
app.get("/", (c) => {
  const user = c.get("user");
  if (user) return c.json(user);
  return c.text("Error!!!", 403);
});
app.get("/articles", getArticleFn);
app.delete("/articles/:id", deleteArticleFn);
app.post("/buildArticle", createArticleFn);
app.put("/editArticle/:id", updateArticleFn);
app.route("/", loginRouter).route("/", logoutRouter).route("/", signupRouter);
export default app;
