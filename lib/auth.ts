import { DrizzleMySQLAdapter } from "@lucia-auth/adapter-drizzle";
import { Lucia } from "lucia";
import { db } from "../drizzle";
import { DatabaseUser, sessionTable, usersTable } from '../drizzle/schema';


const adapter = new DrizzleMySQLAdapter(db, sessionTable, usersTable);
export const lucia = new Lucia(adapter, {
	sessionCookie: {
		attributes: {
			secure: process.env.NODE_ENV === "production"
		}
   },
      getUserAttributes: (attributes) => {
         return {
            username: attributes.username,
         email: attributes.email
         };
      }
});

declare module "lucia" {
	interface Register {
		Lucia: typeof lucia;
      DatabaseUserAttributes: Omit<DatabaseUser, "id">;
	}
}