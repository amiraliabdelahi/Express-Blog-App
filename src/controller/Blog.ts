import { Context } from "hono";
import { db } from "../../drizzle";
import { blogTable } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

export const getBlogs = async (c: Context) => {
  try {
    const data = await db.select().from(blogTable);
    return c.json(data);
  } catch (error) {
    return c.text("Error!", 500);
  }
};
export const deleteBlog = async (c: Context) => {
  try {
    await db.delete(blogTable).where(eq(blogTable.id, c.req.param("id")));
    return c.text("Successfully!", 200);
  } catch (error) {
    return c.text("Error!", 500);
  }
};

export const createBlog = async (c: Context) => {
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

export const updateBlog = async (c: Context) => {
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
