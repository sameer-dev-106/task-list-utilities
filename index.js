const addTask = (tasks, title) => {
  const ids = tasks.map((task) => task.id);
  const nextId = ids.length > 0 ? Math.max(...ids) + 1 : 1;
  const newTask = { id: nextId, title, completed: false };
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