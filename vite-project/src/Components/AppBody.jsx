import React, { useState, useEffect } from "react";
import { fetchTodos, createTodo, updateTodo, deleteTodo } from "../Api/todoApi";
import ToDoTable from "./ToDoTable";
import ToDoForm from "./ToDoForm";

const AppBody = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTodo, setEditingTodo] = useState(null);

  useEffect(() => {
    fetchTodos()
      .then((data) => {
        setTodos(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);
  const handleCreate = async (todo) => {
    const newTodo = await createTodo(todo);
    setTodos([...todos, newTodo]);
    
  };
  const handleUpdate = async (updatedFields) => {
    console.log(editingTodo);
    const updatedTodo = {
    ...editingTodo,
    ...updatedFields,
    dateCreatedOn: editingTodo.dateCreatedOn, // preserve original date
      };
     // Update the state
  setTodos(todos.map((item) => (item.id === editingTodo.id ? updatedTodo : item)));
  
  // Reset the editing state
  setEditingTodo(null);
    
  };
  const handlDelete = async (id) => {
    await deleteTodo(id);
    setTodos(todos.filter((item) => item.id !== id));
  };
  const handleEdit = (todo) => {
    setEditingTodo(todo);
  };
  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <h2>ToDo List</h2>
      <ToDoForm
        onSubmit={editingTodo ? handleUpdate : handleCreate}
        initialData={editingTodo}
      />
      <ToDoTable todos={todos} onEdit={handleEdit} onDelete={handlDelete} />
    </>
  );
}; // The function needs to be closed with a semicolon or no semicolon at all.

export default AppBody;
