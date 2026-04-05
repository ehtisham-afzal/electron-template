import type { TodoItem } from "@shared/types/todo";
import { createFileRoute } from "@tanstack/react-router";
import { CirclePlus, LoaderCircle, Trash2 } from "lucide-react";
import { type FormEvent, useEffect, useState, useTransition } from "react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/todo")({
  component: TodoRoute,
});

function TodoRoute() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [draft, setDraft] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const loadTodos = async (): Promise<void> => {
      try {
        const nextTodos = await window.api.todo.list();
        setTodos(nextTodos);
      } catch (error) {
        setErrorMessage(
          error instanceof Error ? error.message : "Unable to load todos."
        );
      }
    };

    loadTodos();
  }, []);

  const completedCount = todos.filter((todo) => todo.completed).length;

  const runTodoAction = (action: () => Promise<TodoItem[]>) => {
    setErrorMessage(null);
    startTransition(() => {
      action()
        .then((nextTodos) => {
          setTodos(nextTodos);
        })
        .catch((error: unknown) => {
          setErrorMessage(
            error instanceof Error ? error.message : "Unable to update todos."
          );
        });
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedTitle = draft.trim();

    if (!trimmedTitle) {
      setErrorMessage("Enter a todo title before adding it.");
      return;
    }

    setDraft("");
    runTodoAction(() => window.api.todo.add(trimmedTitle));
  };

  return (
    <>
      <Header className="border-b">
        <h3 className="text-sm tracking-tight">Todo</h3>
      </Header>

      <main className="flex flex-1 flex-col p-4 md:p-6">
        <div className="mx-auto w-full max-w-2xl">
          <Card className="shadow-none">
            <CardHeader className="border-b pb-4">
              <CardTitle className="text-lg">Tasks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <form className="flex gap-2" onSubmit={handleSubmit}>
                <Input
                  aria-label="Todo title"
                  autoComplete="off"
                  disabled={isPending}
                  onChange={(event) => {
                    setDraft(event.currentTarget.value);
                  }}
                  placeholder="Add a task"
                  value={draft}
                />
                <Button disabled={isPending} type="submit">
                  {isPending ? (
                    <LoaderCircle className="size-4 animate-spin" />
                  ) : (
                    <CirclePlus className="size-4" />
                  )}
                  Add
                </Button>
              </form>

              {errorMessage ? (
                <p className="text-destructive text-sm">{errorMessage}</p>
              ) : null}

              <Separator />

              {todos.length === 0 ? (
                <p className="py-8 text-center text-muted-foreground text-sm">
                  No tasks yet.
                </p>
              ) : (
                <ScrollArea className="h-100">
                  <div>
                    {todos.map((todo, index) => (
                      <div key={todo.id}>
                        <div className="flex items-start gap-3 py-3">
                          <Checkbox
                            checked={todo.completed}
                            disabled={isPending}
                            onCheckedChange={() => {
                              runTodoAction(() =>
                                window.api.todo.toggle(todo.id)
                              );
                            }}
                          />
                          <div className="min-w-0 flex-1">
                            <p
                              className={cn(
                                "text-sm leading-6",
                                todo.completed &&
                                  "text-muted-foreground line-through"
                              )}
                            >
                              {todo.title}
                            </p>
                          </div>
                          <Button
                            disabled={isPending}
                            onClick={() => {
                              runTodoAction(() =>
                                window.api.todo.remove(todo.id)
                              );
                            }}
                            size="icon-sm"
                            variant="ghost"
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                        {index < todos.length - 1 ? <Separator /> : null}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              )}

              <div className="flex justify-end">
                <Button
                  disabled={isPending || completedCount === 0}
                  onClick={() => {
                    runTodoAction(() => window.api.todo.clearCompleted());
                  }}
                  size="sm"
                  variant="ghost"
                >
                  Clear completed
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
