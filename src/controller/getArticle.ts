import { Context } from "hono";
import { blogTable } from "../../drizzle/schema";
import { db } from "../../drizzle";

export const getArticleFn = async (c: Context) => {
  try {
    const data = await db.select().from(blogTable);
    return c.json(data);
  } catch (error) {
    return c.text("Error!", 500);
  }
};
