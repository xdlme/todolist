import React, { useState } from "react";
import TaskListCard from "./TaskListCard.jsx";

export default function App() {
  const [tasks, setTasks] = useState([]);

  return (
    <div className="app">
      <h1 className="title">Todo list</h1>
      <TaskListCard tasks={tasks} setTasks={setTasks} />
    </div>
  );
}
