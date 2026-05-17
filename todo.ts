// Generic Result Type: A single wrapper used by every method, either it worked or it didn't
type Result<T> = { success: true; data: T } | { success: false; error: string };

// Union: Status filter and Union: ID type
type TodoStatus = "completed" | "pending";
type TodoId = number;

// Interface
interface TodoItem {
  id: TodoId; // union — number or string
  task: string;
  completed: boolean;
  dueDate?: Date | undefined; // optional — not every task needs a deadline
}

// Helper: build a success result and build a failure result
function ok<T>(data: T): Result<T> {
  return { success: true, data };
}
function fail<T>(error: string): Result<T> {
  return { success: false, error };
}

// TodoList Class
class TodoList {
  private todos: TodoItem[] = [];
  private nextId: number = 1;

  // Returns Result<TodoItem> instead of throwing, the caller decides what to
  // do with a missing ID rather than being forced into a try/catch.
  private findById(id: TodoId): Result<TodoItem> {
    const todo = this.todos.find((t) => t.id === id);
    return todo ? ok(todo) : fail(`Todo with id "${id}" was cleared, so not found`);
  }

  // Add Todo : Returns Result<TodoItem> so the caller can inspect the newly created task.
  public addTodo(task: string, dueDate?: Date): Result<TodoItem> {
    if (!task.trim()) {
      return fail("Task description cannot be empty.");
    }
    const newTodo: TodoItem = {
      id: this.nextId++,
      task: task.trim(),
      completed: false,
      dueDate,
    };
    this.todos.push(newTodo);
    return ok(newTodo);
  }

  // Complete Todo : Result<TodoItem> returns the updated item on success.
  public completeTodo(id: TodoId): Result<TodoItem> {
    const result = this.findById(id);
    if (!result.success) return result; // bubble up "not found"

    if (result.data.completed) {
      return fail(`Todo "${result.data.task}" is already completed.`);
    }
    result.data.completed = true;
    return ok(result.data);
  }

  // Remove Todo : Result<boolean> true signals the item was actually deleted.
  public  removeTodo(id: TodoId): Result<boolean> {
    const index = this.todos.findIndex((t) => t.id === id);
    if (index === -1) {
      return fail(`Todo with id "${id}" not found.`);
    }
    this.todos.splice(index, 1);
    return ok(true);
  }

  // List : Hands out a duplicate, the real array stays untouched.
  public listTodos(): TodoItem[] {
    return [...this.todos];
  }

  // Filter by status : Uses the TodoStatus union, only "completed" or "pending" are valid inputs.
  public filterByStatus(status: TodoStatus): TodoItem[] {
    return this.todos.filter((t) => status === "completed" ? t.completed : !t.completed);
  }

  // Update Todo : Result<TodoItem> returns the updated item on success.
  public updateTodo(id: TodoId, newTask: string, newDueDate?: Date): Result<TodoItem> {
    if (!newTask.trim()) {
      return fail("Updated task description cannot be empty.");
    }

    const result = this.findById(id);
    if (!result.success) return result;

    result.data.task = newTask.trim();
    if (newDueDate != undefined) result.data.dueDate = newDueDate;
    return ok(result.data);
  }

  // Clear completed : Result<number> returns how many tasks were removed.
  public clearCompleted(): Result<number> {
    const before = this.todos.length;
    this.todos = this.todos.filter((t) => !t.completed);
    const removed = before - this.todos.length;
    return ok(removed);
  }
}

// Generic log helper : Prints either the data or the error, works for any Result<T> type.
function logResult<T>(label: string, result: Result<T>): void {
  if (result.success) {
    console.log(`✓ ${label}:`, result.data);
  } else {
    console.error(`✕ ${label}: ${result.error}`);
  }
}

// DEMO
const list = new TodoList();

// Add four tasks, two with due dates, two without.
logResult(
  "Add groceries",
  list.addTodo("Buy groceries", new Date("2026-05-15")),
);
logResult(
  "Add TS docs",
  list.addTodo("Read TypeScript docs", new Date("2026-05-20")),
);
logResult("Add Learnable task", list.addTodo("Start Learnable week 7 task"));
logResult("Add dentist", list.addTodo("Schedule dentist appointment"));

console.log("\n=== All Todos ===");
console.table(list.listTodos());

logResult("Complete #1", list.completeTodo(1));
logResult("Complete #3", list.completeTodo(3));

// Print pending and completed todos as tables
console.log("\n=== Pending ===");
console.table(list.filterByStatus("pending"));

console.log("\n=== Completed ===");
console.table(list.filterByStatus("completed"));

// Update task #2's text and deadline.
logResult("Update #2", list.updateTodo(2, "Practice TypeScript codes", new Date("2026-05-22")));

console.log("\n=== After Updating ===");
console.table(list.listTodos());


// To clear completed task
logResult("Clear completed", list.clearCompleted());

console.log("\n=== After Clearimg ===");
console.table(list.listTodos());


// Error path demo
console.log("\n=== Error Handling ===");
logResult("add empty task", list.addTodo(" "));
logResult("Complete bad ID",     list.completeTodo(999));
logResult("Remove bad ID",       list.removeTodo(999));
logResult("Already completed",   list.completeTodo(1));   // #1 was cleared, so not found
logResult("Update empty text",   list.updateTodo(2, " "));