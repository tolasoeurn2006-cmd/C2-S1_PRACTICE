import {useState} from 'react'
import './App.css'

function App() {
  const [list, setList] = useState(["Task 1"]);
  const [newTask, setNewTask] = useState("");
  const handleAdd = () => {
    if (newTask.trim() !== ""){
      setList([...list, newTask]);
      setNewTask("");
    }

  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter a task"
        onChange={(e) => setNewTask(e.target.value) }
        />
        <button onClick={handleAdd}>Add Item</button>
        <ul>
          {list.map((task, index) => (
            <li key={index} > {task} </li>
          ))}
        </ul>
  </div>
  );
};

export default App
