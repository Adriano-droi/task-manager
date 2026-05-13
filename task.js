import React, { useState } from "react";

export default function TaskManager() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add Task
  const addTask = () => {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // Toggle Complete
  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Task Manager</h1>

      <div style={styles.inputContainer}>
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={styles.input}
        />

        <button onClick={addTask} style={styles.addBtn}>
          Add
        </button>
      </div>

      <div style={styles.taskList}>
        {tasks.length === 0 ? (
          <p>No tasks yet...</p>
        ) : (
          tasks.map((t) => (
            <div key={t.id} style={styles.taskCard}>
              <span
                onClick={() => toggleTask(t.id)}
                style={{
                  ...styles.taskText,
                  textDecoration: t.completed ? "line-through" : "none",
                  opacity: t.completed ? 0.5 : 1,
                }}
              >
                {t.text}
              </span>

              <button
                onClick={() => deleteTask(t.id)}
                style={styles.deleteBtn}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#0f172a",
    color: "white",
    padding: "40px",
    fontFamily: "Arial",
  },

  heading: {
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "40px",
  },

  inputContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "30px",
  },

  input: {
    padding: "12px",
    width: "300px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    fontSize: "16px",
  },

  addBtn: {
    padding: "12px 20px",
    borderRadius: "10px",
    border: "none",
    background: "#38bdf8",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },

  taskList: {
    maxWidth: "600px",
    margin: "auto",
  },

  taskCard: {
    background: "#1e293b",
    padding: "15px",
    marginBottom: "15px",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  taskText: {
    cursor: "pointer",
    fontSize: "18px",
  },

  deleteBtn: {
    background: "#ef4444",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
  },
};