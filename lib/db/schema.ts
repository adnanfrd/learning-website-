


import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const todos = sqliteTable("adnanfrd", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  completed: integer("completed", { mode: "boolean" }).default(false).notNull(),
});
