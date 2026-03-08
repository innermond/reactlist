import { useState, useRef, } from "react";
import useQuery from "./query";

const TaskQ = () => {
  const inputRef = useRef(null);
  const [q, setQ] = useState();

  console.log("q0", q);
  useQuery(q);

  return (
    <>
      <input ref={inputRef} type="text" />
      <button onClick={() => setQ(inputRef.current.value)}>Search</button>
    </>
  );
};

export default TaskQ;
