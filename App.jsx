import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, deleteTodo, editTodo } from './todoslice';
import './App.css';

function App() {
  const [task, setTask] = useState('')
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState('')

  const todos = useSelector(state => state.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (task.trim()) {
      dispatch(addTodo(task));
      setTask('');
    }
  };

  const handleDelete = (id) => {
    dispatch(deleteTodo(id))
  };

  const handleEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  const handleSaveEdit = () => {
    if (editText.trim()) {
      dispatch(editTodo({ id: editId, newText: editText }))
      setEditId(null);
      setEditText('');
    }
  };

  return (
    <div className="app-container">
      <h1 className="title">Todo List</h1>

      <div className="input-container">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task"
          className="task-input"
        />
        <button onClick={handleAdd} className="add-btn">
          Add Task
        </button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            {editId === todo.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="task-input"
                />
                <button onClick={handleSaveEdit} className="edit-btn">
                  Save
                </button>
              </>
            ) : (
              <>
                <span className="todo-text">{todo.text}</span>
                <button
                  onClick={() => handleEdit(todo.id, todo.text)}
                  className="edit-btn"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(todo.id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
