# Task List Utilities

A JavaScript task list utility project built as part of the [roadmap.sh JavaScript Foundations](https://roadmap.sh/projects/js-task-list-utilities) practice projects.

This project provides reusable helper functions to manage tasks by adding, completing, removing, and counting tasks without mutating the original tasks array.

## Features

- Add new tasks with automatically generated IDs.
- Mark specific tasks as completed.
- Remove tasks using their IDs.
- Count incomplete tasks.
- Preserve the original tasks array using immutable operations.
- Use array methods to manage task collections.

## Functions

### 1. `addTask(tasks, title)`

Creates a new task with a unique ID, the provided title, and `completed: false`.

Returns a new array containing all existing tasks and the newly added task.

### 2. `completeTask(tasks, taskId)`

Marks the task matching the given ID as completed.

Returns a new array without modifying the original array or the original task objects.

### 3. `removeTask(tasks, taskId)`

Removes the task matching the given ID.

Returns a new array containing all remaining tasks.

### 4. `countIncompleteTasks(tasks)`

Counts and returns the total number of tasks where `completed` is `false`.

## Code

```javascript
const addTask = (tasks, title) => {
  const ids = tasks.map((task) => task.id);
  const nextId = ids.length > 0 ? Math.max(...ids) + 1 : 1;

  const newTask = {
    id: nextId,
    title,
    completed: false,
  };

  return [...tasks, newTask];
};

const completeTask = (tasks, taskId) => {
  return tasks.map((task) => {
    if (task.id !== taskId) {
      return task;
    }

    return { ...task, completed: true };
  });
};

const removeTask = (tasks, taskId) =>
  tasks.filter((task) => task.id !== taskId);

const countIncompleteTasks = (tasks) =>
  tasks.filter((task) => task.completed === false).length;

const tasks = [
  { id: 1, title: "Review variables", completed: true },
  { id: 2, title: "Practice functions", completed: false },
];

const withNewTask = addTask(tasks, "Build task utilities");

console.log(withNewTask.map((task) => task.title));

const completed = completeTask(withNewTask, 2);

console.log(countIncompleteTasks(completed));

console.log(removeTask(completed, 1).map((task) => task.id));

console.log(tasks.length);

console.log(countIncompleteTasks(tasks));
```

## Expected Output

```javascript
["Review variables", "Practice functions", "Build task utilities"];
(1)[(2, 3)];
2;
1;
```

## Immutability

One of the main objectives of this project is to avoid modifying the original tasks array.

The implementation uses:

- **Spread Operator (`...`)** – Creates a new array when adding tasks.
- **`map()`** – Creates a new array and a new object for the completed task.
- **`filter()`** – Creates a new array when removing tasks.

This ensures that the original tasks array remains unchanged after these operations.

## How to Run

1. Clone the repository.
2. Navigate to the project directory.
3. Run the JavaScript file using Node.js.

```bash
node index.js
```

## Concepts Practiced

- JavaScript Functions
- Arrays of Objects
- Array Methods (`map`, `filter`)
- Spread Operator
- Rest and Spread Syntax
- Object Spread
- Immutability
- Conditional Statements
- Comparison Operators
- `Math.max()`
- Function Reusability

## Project Reference

[roadmap.sh - Task List Utilities](https://roadmap.sh/projects/js-task-list-utilities)

---

**Built with JavaScript**.
