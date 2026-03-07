import { useRef, useEffect } from "react";
import { useTasks } from "./state";

const steps = [true, false, null]; // null is indeterminate
const labels = ["show done tasks", "show to be done tasks", "show all"];

const TaskFilter = () => {
  const [, ops] = useTasks();

  const num = useRef(2);
  const checkRef = useRef();

  useEffect(() => {
    checkRef.current.indeterminate = num.current === 2;
  }, []);

  const handleChange = () => {
    num.current += 1;
    num.current %= steps.length;

    const value = steps[num.current];

    const indeterminate = num.current === 2;
    checkRef.current.indeterminate = indeterminate;
    if (!indeterminate) {
      checkRef.current.checked = value;
    }

    ops.filter(value);
  };

  return (
    <label>
      <input ref={checkRef} type="checkbox" onChange={() => handleChange()} />{" "}
      {labels[num.current]}
    </label>
  );
};

export default TaskFilter;
