import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const usersTable = sqliteTable("users_table", {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  age: int().notNull(),
  email: text().notNull().unique(),
});

export const todosTable = sqliteTable("todos_table", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  completed: int("completed", { mode: "boolean" }).notNull().default(false),
  createdAt: int("created_at").notNull(),
});
