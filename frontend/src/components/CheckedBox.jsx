import React from 'react'
import { useEffect, useState } from "react";
// import "./styles.css";
import axios from "axios";


function CheckedBox() {
const [todos, setTodos] = useState([]);

  // const [loading, setloading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await axios.get("https://dummyjson.com/todos");
        setTodos(result.data);
      } catch (error) {
        console.log(error, "Error in fetching an Api");
      }
    };
    fetchData();
  }, []);

  const toogleTod = (id) => {
    const updated = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updated);
  };

  const completedTodos = todos.filter((t) => t.completed);

  const NotCompleted = todos.filter((t) => !t.completed);

  return (
    <div>
      <h2>completed</h2>

      {
        completedTodos.length===0 &&  <p>No Completed Tast</p>}

        <ul>
          {completedTodos.map((todo)=>(
            <li key={todos.id}>
              <input type="checkbox"
              checked={todo.completed}
              onChange={()=>toogleTod(todo.id)} />
              {" "}
              {todo.todo}

            </li>
          ))}
        </ul>

        <h2>Not Completed </h2>
       {
        NotCompleted.length===0 &&  <p>All task Are Done </p>}

        <ul>
          {NotCompleted.map((todo)=>(
            <li key={todos.id}>
              <input type="checkbox"
              checked={todo.completed}
              onChange={()=>toogleTod(todo.id)} />
              {" "}
              {todo.todo}

            </li>
          ))}
        </ul>
      
    </div>
  );
}

export default CheckedBox
