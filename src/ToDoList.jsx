import react, { useState, useEffect } from "react";
import axios from "axios";
import ToDoCard from "./ToDoCard";
const ToDoList = () => {
  const [todos, setTodos] = useState([]);
  const fetchData = async () => {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/todos"
    );
    setTodos(response.data);
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div style={{ color: "yellow", width: "3px", border: "1px" }}>
      {todos.map((todo, index) => (
        <ToDoCard key={index} todo={todo} />
      ))}
    </div>
  );
};

export default ToDoList;
