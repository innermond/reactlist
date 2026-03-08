import React, { useState, } from "react";
import TasksProvider from "./state";
import TaskList from "./TaskList";
import TaskAdd from "./TaskAdd";
import TaskFilter from "./TaskFilter";
import TaskQ from "./TaskQ";
import TaskInfo from "./TaskInfo";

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
      <TaskFilter />
      <TaskAdd />
      <TaskList />
      <button onClick={() => setReset(crypto.randomUUID())}>reset</button>
    </TasksProvider>
  );
};

export default App;
