import { Context } from "hono";
import { blogTable } from "../../drizzle/schema";
import { db } from "../../drizzle";
import { eq } from "drizzle-orm";

export const deleteArticleFn = async (c: Context) => {
  try {
    await db.delete(blogTable).where(eq(blogTable.id, c.req.param("id")));
    return c.text("Successfully!", 200);
  } catch (error) {
    return c.text("Error!", 500);
  }
};
