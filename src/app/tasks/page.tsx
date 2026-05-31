import { CreateTask } from "./components/createTask/CreateTask";
import { TaskList } from "./components/TaskList/TaskList";

export default function TasksPage() {
  return (
    <main>
      <CreateTask/>
      <TaskList />
    </main>
  )
}