import React from 'react'
import TasksProvider from './state'
import TaskList from './TaskList'
import TaskAdd from './TaskAdd'
import TaskFilter from './TaskFilter'

const zero = {tasks: [
  { id: crypto.randomUUID(), text: 'Philosopher’s Path', done: true },
  { id: crypto.randomUUID(), text: 'Visit the temple', done: false },
  { id: crypto.randomUUID(), text: 'Drink matcha', done: false }
],
listFlag: null,
}

const App = () => {
  return <TasksProvider value={zero}>
    <TaskFilter />
    <TaskAdd />
    <TaskList />
  </TasksProvider>
}

export default App
