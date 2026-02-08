
import './App.css'

const TaskItem = ({name, priority}) => 
  <li> Individual Task {name} - Priority: {priority}</li>;
const TaskContainer = ({tasks}) => {
  return (
    <fieldset>
      <legend> My List</legend>
      <ul>
        {tasks.map(task => (
          <TaskItem
          key={task.id}
          name={task.name}
          priority={task.priority}
          />
        ))}
      </ul>
    </fieldset>
  );
};
function App() {
  const taskData = [
    { id: 101, name: "Buy Milk", priority: "High"},
    { id: 102, name: "Finish Homework", priority: "Medium"},
    { id: 103, name: "Call Mom", priority: "Low"}
  ]
  return  <TaskContainer  tasks={taskData}/>;
}

export default App
