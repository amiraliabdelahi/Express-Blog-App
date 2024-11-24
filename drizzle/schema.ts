import { mysqlTable, varchar } from "drizzle-orm/mysql-core";

export const usersTable = mysqlTable("users", {
  id: varchar("id", { length: 255 })
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  username: varchar("username", { length: 255 }).notNull(),
  password: varchar("password", { length: 18 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
});

export const blogTable = mysqlTable("blogs", {
  id: varchar("id", { length: 255 })
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  title: varchar("title", { length: 255 }).notNull(),
  dataTime: varchar("dataTime", { length: 255 }).notNull(),
  body: varchar("body", { length: 255 }).notNull(),
  author: varchar("author", { length: 20 }).notNull().unique(),
});

export const sessionTable = mysqlTable("session", {
  id: varchar("id", {
    length: 255,
  })
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: varchar("user_id", {
    length: 255,
  })
    .notNull()
    .references(() => usersTable.id),
});
export interface DatabaseUser {
  id: string;
  username: string;
  email: string;
  password_hash: string;
}
