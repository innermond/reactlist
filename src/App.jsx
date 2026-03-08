import React, { useState, } from "react";
import TasksProvider from "./state";
import TaskList from "./TaskList";
import TaskAdd from "./TaskAdd";
import TaskFilter from "./TaskFilter";
import TaskQ from "./TaskQ";
import TaskInfo from "./TaskInfo";
import { useTasks } from "./state";

const zero = {
  tasks: [],
  listFlag: null,
  loading: false,
  error: false,
};

const App = () => {
  const [reset, setReset] = useState(crypto.randomUUID());
  return (
    <TasksProvider key={reset} value={zero}>
      <TaskInfo />
      <TaskQ />
    <PointerEvent>
      <TaskFilter />
      <TaskAdd />
      <TaskList />
      <button onClick={() => setReset(crypto.randomUUID())}>reset</button>
    </PointerEvent>
    </TasksProvider>
  );
};

const PointerEvent = ({children}) => {
  const [{ loading }] = useTasks();

  return (
    <div style={{pointerEvents: loading ? 'none' : undefined, opacity: !loading ? 1.0 : 0.6}}>
    {children}
    </div>
  )
};

export default App;
