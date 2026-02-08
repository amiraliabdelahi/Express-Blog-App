import { Context } from "hono";
import { db } from "../../drizzle";
import { blogTable } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

export const updateArticleFn = async (c: Context) => {
  try {
    const { author, body, dataTime, title } = await c.req.json();
    const data = await db
      .update(blogTable)
      .set({ author, body, dataTime, title })
      .where(eq(blogTable.id, c.req.param("id")));
    return c.json(data);
  } catch (error) {
    return c.text("ERROR!", 500);
  }
};
