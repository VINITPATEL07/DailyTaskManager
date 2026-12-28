
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [tasks, setTasks] = useState([]);

  // Get All Tasks
  const fetchTasks = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/tasks");
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      alert("Could not load tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add Task
  const addTask = async () => {
    if (!title.trim()) {
      alert("Please enter a task");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title,
          description: "",
        }),
      });

      if (!response.ok) {
        throw new Error("Task could not be added");
      }

      setTitle("");
      fetchTasks();
      alert("Task Added Successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  // Delete Task
  const deleteTask = async (taskId) => {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/tasks/${taskId}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        throw new Error("Task could not be deleted");
      }

      fetchTasks();
      alert("Task Deleted Successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  // Complete Task
  const completeTask = async (taskId) => {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/tasks/${taskId}/complete`,
        { method: "PUT" }
      );

      if (!response.ok) {
        throw new Error("Task could not be completed");
      }

      fetchTasks();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="container">
      <h1>Daily Task Manager</h1>

      <div className="task-input">
        <input
          type="text"
          placeholder="Enter your task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="task-list">
        <h2>My Tasks</h2>

        {tasks.map((task) => (
          <div className="task-item" key={task.id}>
            <span
              style={{
                textDecoration: task.is_completed
                  ? "line-through"
                  : "none",
              }}
            >
              {task.title}
            </span>

            {!task.is_completed && (
              <button onClick={() => completeTask(task.id)}>
                Complete
              </button>
            )}

            <button onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
