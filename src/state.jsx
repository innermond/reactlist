import { createContext, useContext, useReducer } from "react";

const tasksReducer = ({ tasks, listFlag }, action) => {
  switch (action.type) {
    case "filter":
      return { tasks, listFlag: action.payload.done };

    case "add":
      const id = crypto.randomUUID();
      tasks = [...tasks, { id, text: action.payload.text, done: false }];
      return { tasks, listFlag };

    case "edit":
      const changed = tasks.map((task) =>
        task.id === action.payload.id ? { ...task, ...action.payload } : task,
      );
      return { tasks: changed, listFlag };

    case "delete":
      const filtered = tasks.filter((task) => task.id !== action.payload.id);
      return { tasks: filtered, listFlag };

    case "sync":
      return {
        tasks: action.payload?.obj?.tasks ?? [],
        listFlag: action.payload?.obj?.listFlag ?? null,
      };

    default: {
      throw Error("Unknown action: " + action.type);
    }
  }
};

const TasksContext = createContext(null);

const TasksProvider = ({ value, children }) => {
  const [data, dispatch] = useReducer(tasksReducer, value);
  const { tasks, listFlag } = data;

  const ops = {
    filter: (done) => dispatch({ type: "filter", payload: { done } }),
    add: (text) => dispatch({ type: "add", payload: { text } }),
    edit: (task) => dispatch({ type: "edit", payload: { ...task } }),
    delete: (id) => dispatch({ type: "delete", payload: { id } }),
    sync: (obj) => dispatch({ type: "sync", payload: { obj } }),
  };

  return <TasksContext value={[data, ops]}>{children}</TasksContext>;
};

const useTasks = () => useContext(TasksContext);

export default TasksProvider;
export { useTasks };
