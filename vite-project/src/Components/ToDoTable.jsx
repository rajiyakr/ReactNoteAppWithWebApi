import React, { Children } from "react";
import RButton from "./RButton";
import '../cssStyle/ToDoTable.css' 

const ToDoTable = ({ todos, onEdit, onDelete }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Status</th>
          <th>Created On</th>
        </tr>
      </thead>
      <tbody>
        {todos.map((todo) => (
          <tr key={todo.id}>
            <td>{todo.title}</td>
            <td>{todo.isCompleted ? "Completed" : "Pending"}</td>
            <td>
              {todo.dateCreatedOn
                ? new Date(todo.dateCreatedOn).toLocaleDateString()
                : "-"}
            </td>
            <td>
              <RButton onClick={() => onEdit(todo)}>Edit</RButton>
              <RButton
                onClick={() => {
                  onDelete(todo.id);
                }}
                className="danger"
              >
                Delete
              </RButton>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ToDoTable;
