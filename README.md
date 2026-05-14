# TypeScript Todo App

A simple TypeScript todo list implementation with strong typing, result-based error handling, and clear task operations.

## What it does

- stores todo items in memory
- adds, completes, updates, and removes tasks
- filters tasks by `pending` or `completed`
- clears completed tasks
- returns structured `Result<T>` objects instead of throwing exceptions

## Why it exists

This project demonstrates clean TypeScript design using:

- interfaces and union types
- private class state
- explicit success/failure results
- array immutability when listing tasks

## Getting started

1. Install dependencies (if you use a package manager):

```bash
npm install
```

2. Initialize TypeScript configuration if needed:

```bash
tsc --init
```

3. Compile the TypeScript file:

```bash
tsc
```

4. Run the generated JavaScript:

```bash
node dist/todo.js
```

## Notes

- Task `id` values are generated automatically starting at `1`
- Empty task descriptions are rejected
- Completed and pending tasks are filtered using explicit status values
- The `TodoItem` interface supports optional `dueDate`
- Each method returns a `Result<T>` object, either `{ success: true, data: ... }`
  or `{ success: false, error: ... }`
- No exceptions are thrown, callers check `result.success` directly

## Example output

The included demo in `todo.ts` shows how to:

- add tasks with optional due dates
- mark tasks complete
- update task text and deadlines
- print all, pending, and completed tasks
- clear completed tasks
- display validation and lookup errors

```bash
✓ Add groceries: { id: 1, task: 'Buy groceries', completed: false }
✓ Complete #1: { id: 1, task: 'Buy groceries', completed: true }
✗ Complete bad ID: Todo with id "999" not found.
```