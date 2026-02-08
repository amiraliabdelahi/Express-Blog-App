import { Context } from "hono";
import { db } from "../../drizzle";
import { blogTable } from "../../drizzle/schema";

export const createArticleFn = async (c: Context) => {
  try {
    const { author, body, dataTime, title } = await c.req.json();
    const data = await db.insert(blogTable).values({
      title,
      author,
      body,
      dataTime,
    });
    return c.json(data);
  } catch (error) {
    return c.text("ERROR!", 500);
  }
};
