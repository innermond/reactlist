import { useState } from "react";
import { useTasks } from "./state";

const TaskList = () => {
  const [{ tasks, listFlag }] = useTasks();
  const list =
    listFlag === null
      ? tasks
      : (tasks ?? []).filter((task) => task.done === listFlag);
  return (
    <ul>
      {list.map((task) => (
        <li key={task.id}>
          <Task task={task} />
        </li>
      ))}
    </ul>
  );
};

const Task = ({ task }) => {
  const [, ops] = useTasks();

  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(task.text);

  const handleText = (text) => {
    const changed = {...task, text};
    ops.edit(changed);
    setEdit(false);
  }

  let taskContent = edit ? (
    <>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={() => handleText(text)}
      >
        Save
      </button>
    </>
  ) : (
    <>
      <a target="_blank" rel="noopener noreferrer" href={task.url ?? '#' }>{task.text}</a>
      <button onClick={() => setEdit(true)}>Edit</button>
      <button onClick={() => ops.delete(task.id)}>Delete</button>
    </>
  );

  const handleDone = (v) => {
    const changed = {...task, done: !!v};
    ops.edit(changed);
  };

  return (
    <>
      <input
        type="checkbox"
        checked={task.done}
        onChange={(e) => handleDone(e.target.checked)}
      />
      {taskContent}
    </>
  );
};

export default TaskList;
