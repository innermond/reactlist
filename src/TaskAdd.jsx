import {useRef} from 'react';
import {useTasks} from './state'

const TaskAdd = () => {
  const [, ops] = useTasks();
  const inputRef = useRef(null);
  const add = () => {
    if (inputRef.current.value.trim().length === 0) return;
    ops.add(inputRef.current.value)
    inputRef.current.value = null
  };
  return <>
<input type="text" ref={inputRef} />
<button onClick={add}>Add</button>
  </>
};


export default TaskAdd;
