import { useState, useEffect, useRef } from "react";
import { useTasks } from "./state";

const API = "https://hn.algolia.com/api/v1/search";

const TaskQ = () => {
  const [q, setQ] = useState();
  const [data, ops] = useTasks();
  const initial = useRef(data.tasks);

  useEffect(() => {
    const grab = async () => {
      if (!q) return;
      const res = await fetch(`${API}?query=${q}`);
      const data = await res.json();
      const aa = data.hits.map((a) => ({
        id: a?.objectID,
        text: a?.title,
        done: false,
      }));
      const all = { ...data, tasks: [...initial.current, ...aa] };

      console.log("q", all);

      ops.sync(all);
    };

    grab("react");
  }, [q]);

  const inputRef = useRef(null);

  return (
    <>
      <input ref={inputRef} type="text" />
      <button onClick={() => setQ(inputRef.current.value)}>Search</button>
    </>
  );
};

export default TaskQ;
