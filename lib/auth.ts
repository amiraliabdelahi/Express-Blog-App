import { DrizzleMySQLAdapter } from "@lucia-auth/adapter-drizzle";
import { Lucia } from "lucia";
import {DatabaseUser} from '../drizzle/schema'
import { db } from "../drizzle";
import { sessionTable, usersTable } from "../drizzle/schema";

const adapter = new DrizzleMySQLAdapter(db, sessionTable, usersTable);
export const lucia = new Lucia(adapter, {
	sessionCookie: {
		attributes: {
			// set to `true` when using HTTPS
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

// IMPORTANT!
declare module "lucia" {
	interface Register {
		Lucia: typeof lucia;
      DatabaseUserAttributes: Omit<DatabaseUser, "id">;
	}
}