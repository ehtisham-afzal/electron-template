export interface TodoItem {
  completed: boolean;
  createdAt: number;
  id: string;
  title: string;
}

export interface TodoApi {
  add(title: string): Promise<TodoItem[]>;
  clearCompleted(): Promise<TodoItem[]>;
  list(): Promise<TodoItem[]>;
  remove(id: string): Promise<TodoItem[]>;
  toggle(id: string): Promise<TodoItem[]>;
}
