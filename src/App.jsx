import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const styles = {
    container: {
      maxWidth: "400px",
      margin: "60px auto",
      padding: "20px",
      borderRadius: "12px",
      background: "#fff",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      fontFamily: "Arial",
    },
    inputBox: {
      display: "flex",
      gap: "10px",
      marginBottom: "20px",
    },
    input: {
      flex: 1,
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid #ddd",
    },
    button: {
      padding: "10px 15px",
      background: "#4CAF50",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
    },
    list: {
      listStyle: "none",
      padding: 0,
    },
    item: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px",
      borderBottom: "1px solid #eee",
    },
    left: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },
    completed: {
      textDecoration: "line-through",
      color: "gray",
    },
    deleteBtn: {
      border: "none",
      background: "transparent",
      cursor: "pointer",
      fontSize: "16px",
    },
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const AddTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
    setInput("");
  };

  return (
    <>
      <div>
        <h1>my tODO LIST</h1>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type text"
        />
        <button onClick={AddTodo}>add todo</button>

        <div>
          <ul style={styles.list}>
            {todos.map((todo) => (
              <li key={todo.id} style={styles.item}>
                <div style={styles.left}>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  />

                  <span style={todo.completed ? styles.completed : {}}>
                    {todo.text}
                  </span>
                </div>

                <button
                  style={styles.deleteBtn}
                  onClick={() => deleteTodo(todo.id)}
                >
                  ❌
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;
