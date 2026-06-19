import { useEffect, useState } from 'react'
import './index.css'

const DEFAULT_TASKS = [
  { text: "Skills Project", completed: false },
  { text: "Play Basketball", completed: false },
  { text: "Read Hunger Games", completed: false },
];

const STORAGE_KEY = "todo-tasks";

const normalizeTasks = (tasks) => {
  if (!Array.isArray(tasks)) {
    return DEFAULT_TASKS;
  }

  return tasks.map((task) => {
    if (typeof task === "string") {
      return { text: task, completed: false };
    }

    return {
      text: task.text,
      completed: Boolean(task.completed),
    };
  });
};

const ToDoList = () => {
  const [newTask, setNewTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY);
      return savedTasks ? normalizeTasks(JSON.parse(savedTasks)) : DEFAULT_TASKS;
    } catch {
      return DEFAULT_TASKS;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const handleInputChange = (e) => {
      setNewTask(e.target.value);
  }

  const handleAddTask = () => {
    if(newTask.trim() !== ""){
      setTasks(t => [...t, { text: newTask, completed: false }])
      setNewTask("")
    }
  }

  const handleCompleteTask = (index) => {
    setTasks(tasks.map((task, i) => (
      i === index ? { ...task, completed: true } : task
    )));
  }

  const handleDeleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }

  const moveTaskUp = (index) => {
    if(index > 0){
      const updatedTasks = [...tasks];
      /* 
      [updatedTasks[1] = "Eat Breakfast", updatedTasks[2] = "Play Video Games"] = 
      [updatedTasks[2] = "Play Video Games", updatedTasks[1] = "Eat Breakfast"]
      */
     [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]]
     setTasks(updatedTasks);
    }
  }

  const moveTaskDown = (index) => {
    if(index < tasks.length - 1){
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index +1], updatedTasks[index]];
      setTasks(updatedTasks);
    }
  }

  return (
    <div className='to-do-list'>
      <h1>
        To Do List
      </h1>
      <input 
        type="text" 
        placeholder="Enter task..."
        value={newTask} 
        onChange={handleInputChange} />
        <button
        onClick={handleAddTask}
        >Add</button>
        <ol>
          {
            tasks.map((task, i) => (
              <li key={i} >
                <span className={`text ${task.completed ? "completed" : ""}`}>
                  {task.text}
                </span>
                <button
                onClick={() => handleCompleteTask(i)}
                className="complete-button">
                  Done
                </button>
                <button
                onClick={() => handleDeleteTask(i)}
                className="delete-button">
                  Delete
                </button>
                <button
                onClick={() => moveTaskUp(i)}
                className="move-button">
                  👆🏻
                </button>
                <button
                onClick={() => moveTaskDown(i)}
                className="move-button">
                  👇🏻
                </button>
              </li>
            ))
          }
        </ol>
    </div>
  )
}

export default ToDoList
