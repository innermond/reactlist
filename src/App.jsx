import React, { useState, useEffect, useRef } from "react";
import TasksProvider from "./state";
import TaskList from "./TaskList";
import TaskAdd from "./TaskAdd";
import TaskFilter from "./TaskFilter";
import TaskQ from "./TaskQ";

const zero = {
  tasks: [
    { id: crypto.randomUUID(), text: "Philosopher’s Path", done: true },
    { id: crypto.randomUUID(), text: "Visit the temple", done: false },
    { id: crypto.randomUUID(), text: "Drink matcha", done: false },
  ],
  listFlag: null,
};

const App = () => {
  const [reset, setReset] = useState(crypto.randomUUID());
  return (
    <TasksProvider key={reset} value={zero}>
      <TaskQ />
      <TaskFilter />
      <TaskAdd />
      <TaskList />
      <button onClick={() => setReset(crypto.randomUUID())}>reset</button>
    </TasksProvider>
  );
};

export default App;
