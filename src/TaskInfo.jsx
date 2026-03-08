import { useTasks } from "./state";

const TaskInfo = () => {
  const [{loading}] = useTasks();
  console.log('isLoading', loading)

  if (loading) {
    return "loading...";
  }
  if (!loading) {
    return "not loading";
  }
};

export default TaskInfo;
