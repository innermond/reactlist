import { createContext, useContext, useReducer } from "react";

const tasksReducer = (s, action) => {
  const id = crypto.randomUUID();
  let tasks = [];

  switch (action.type) {
    case "filter":
      return { ...s, listFlag: action.payload.done };

    case "add":
      tasks = [...s.tasks, { id, text: action.payload.text, done: false }];
      return {...s, tasks};

    case "edit":
      tasks = tasks.map((task) =>
        task.id === action.payload.id ? { ...task, ...action.payload } : task,
      );
      return { ...s, tasks};

    case "delete":
      tasks = tasks.filter((task) => task.id !== action.payload.id);
      return { ...s, tasks};

    case "sync":
      return {
        ...s,
        tasks: action.payload?.obj?.tasks ?? [],
      };

    case "error":
    case "loading":
      return {...s,
        [action.type]: action.payload,
      };

    default: {
      throw Error("Unknown action: " + action.type);
    }
  }
};

const TasksContext = createContext(null);

const TasksProvider = ({ value, children }) => {
  const [data, dispatch] = useReducer(tasksReducer, value);

  const ops = {
    filter: (done) => dispatch({ type: "filter", payload: { done } }),
    add: (text) => dispatch({ type: "add", payload: { text } }),
    edit: (task) => dispatch({ type: "edit", payload: { ...task } }),
    delete: (id) => dispatch({ type: "delete", payload: { id } }),
    sync: (obj) => dispatch({ type: "sync", payload: { obj } }),
    flag: (kind, v) => dispatch({ type: kind, payload: v }),
  };

  return <TasksContext value={[data, ops]}>{children}</TasksContext>;
};

const useTasks = () => useContext(TasksContext);

export { useTasks };
export default TasksProvider;
