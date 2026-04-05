import { randomUUID } from "node:crypto";
import type { TodoItem } from "@shared/types/todo";
import { desc, eq } from "drizzle-orm";
import type { IpcMain } from "electron";

import { db } from "../db";
import { todosTable } from "../db/schema";

const todoChannels = {
  add: "todo:add",
  clearCompleted: "todo:clear-completed",
  list: "todo:list",
  remove: "todo:remove",
  toggle: "todo:toggle",
} as const;

type TodoChannel = (typeof todoChannels)[keyof typeof todoChannels];

interface TodoRow {
  completed: boolean;
  createdAt: number;
  description: string | null;
  id: string;
  title: string;
}

const toTodoItem = (row: TodoRow): TodoItem => ({
  completed: row.completed,
  createdAt: row.createdAt,
  id: row.id,
  title: row.title,
});

const listTodos = async (): Promise<TodoItem[]> => {
  const rows = await db
    .select({
      completed: todosTable.completed,
      createdAt: todosTable.createdAt,
      description: todosTable.description,
      id: todosTable.id,
      title: todosTable.title,
    })
    .from(todosTable)
    .orderBy(desc(todosTable.createdAt));

  return rows.map(toTodoItem);
};

const normalizeTitle = (value: unknown): string | null => {
  if (typeof value !== "string") {
    return null;
  }

  const title = value.trim();

  if (!title) {
    return null;
  }

  return title;
};

const normalizeId = (value: unknown): string | null => {
  if (typeof value !== "string") {
    return null;
  }

  const id = value.trim();

  if (!id) {
    return null;
  }

  return id;
};

const resetHandlers = (
  ipcMain: IpcMain,
  channels: readonly TodoChannel[]
): void => {
  for (const channel of channels) {
    ipcMain.removeHandler(channel);
  }
};

export const registerTodoIpcHandlers = (ipcMain: IpcMain): void => {
  resetHandlers(ipcMain, Object.values(todoChannels));

  ipcMain.handle(todoChannels.list, async () => listTodos());

  ipcMain.handle(todoChannels.add, async (_event, rawTitle: unknown) => {
    const title = normalizeTitle(rawTitle);

    if (!title) {
      throw new Error("Todo title cannot be empty.");
    }

    await db.insert(todosTable).values({
      completed: false,
      createdAt: Date.now(),
      id: randomUUID(),
      title,
    });

    return listTodos();
  });

  ipcMain.handle(todoChannels.toggle, async (_event, rawTodoId: unknown) => {
    const todoId = normalizeId(rawTodoId);

    if (!todoId) {
      throw new Error("Todo id is invalid.");
    }

    const [todo] = await db
      .select({ completed: todosTable.completed })
      .from(todosTable)
      .where(eq(todosTable.id, todoId))
      .limit(1);

    if (!todo) {
      throw new Error("Todo item was not found.");
    }

    await db
      .update(todosTable)
      .set({ completed: !todo.completed })
      .where(eq(todosTable.id, todoId));

    return listTodos();
  });

  ipcMain.handle(todoChannels.remove, async (_event, rawTodoId: unknown) => {
    const todoId = normalizeId(rawTodoId);

    if (!todoId) {
      throw new Error("Todo id is invalid.");
    }

    const [todo] = await db
      .select({ id: todosTable.id })
      .from(todosTable)
      .where(eq(todosTable.id, todoId))
      .limit(1);

    if (!todo) {
      throw new Error("Todo item was not found.");
    }

    await db.delete(todosTable).where(eq(todosTable.id, todoId));

    return listTodos();
  });

  ipcMain.handle(todoChannels.clearCompleted, async () => {
    await db.delete(todosTable).where(eq(todosTable.completed, true));
    return listTodos();
  });
};
