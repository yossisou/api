import React from "react";

const ToDoCard = ({ todo }) => {
  return (
    <div>
      <h1>{todo.id}</h1>
      <h1>{todo.title} </h1>
      <h1>{todo.completed ? "completed" : "not completed"}</h1>
    </div>
  );
};

export default ToDoCard;
