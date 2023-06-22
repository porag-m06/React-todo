import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import AddTodo from './AddTodo';
import TodoList from './TodoList';
import './TodoLogic.css';

function TodoLogic() {
  const [todos, setTodos] = useState([
    {
      id: uuidv4(),
      title: 'Setup development environment',
      completed: true,
    },
    {
      id: uuidv4(),
      title: 'Develop website and add content',
      completed: false,
    },
    {
      id: uuidv4(),
      title: 'Deploy to live server',
      completed: false,
    },
  ]);

  const handleChange = (id) => {
    setTodos((prevState) => prevState.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          completed: !todo.completed,
        };
      }
      return todo;
    }));
  };

  const delTodo = (id) => {
    setTodos([
      ...todos.filter((todo) => todo.id !== id),
    ]);
  };

  const addTodoItem = (title) => {
    const newTodo = {
      id: uuidv4(),
      title,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  return (
    <div className="top-div">
      <AddTodo addTodoItem={addTodoItem} />
      <TodoList todosProps={todos} handleChange={handleChange} delTodo={delTodo} />
    </div>
  );
}

export default TodoLogic;
