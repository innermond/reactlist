import {useTasks} from './state'

const TaskFilter = () => {
  const [, ops] = useTasks();

  return <label><input type='checkbox' onChange={e => ops.filter(e.target.checked)} /> Show only done tasks</label>
}

export default TaskFilter;
