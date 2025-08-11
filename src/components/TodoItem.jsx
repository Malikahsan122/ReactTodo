import React, { useContext, useState } from 'react'
import { TodoContext } from '../context/TodoContext'
import './todoitem.css'

const TodoItem = ({ todo }) => {
    const { updateTodo, deleteTodo, toggleTodo } = useContext(TodoContext);
    const [todoEditable, settodoEditable] = useState(false);
    const [todoMsg, setTodo] = useState(todo.todo);

    const editTodo = () => {
        updateTodo(todo.id, { ...todo, todo: todoMsg })
        settodoEditable(false)
    }
    const toggleComplte = () => {
        toggleTodo(todo.id)
    }
    return (
        <div className={`todo-item ${todo.completed?"complete":''}`}>
            <div>
                <input type="checkbox" checked={todo.completed} onChange={toggleComplte} />
            </div>

            <div className='input'> 
                <input className={`inputbox ${todo.completed?'style':''}`} type="text" value={todoMsg} onChange={(e) => setTodo(e.target.value)} readOnly={!todoEditable} />
            </div>
            <div className='buttons' >
               <div className="edit-btn">
                 <button className='btn' onClick={() => {
                    if (todo.completed) return;
                    if (todoEditable) {
                        editTodo();
                    } else {
                        settodoEditable((prev) => !prev)
                    }
                }} disabled={todo.completed}>{todoEditable ? 'Save' : 'Edit'}</button>
                <p>Edit</p>
               </div>

              <div className="delete">
                  <button className='btn' onClick={() => deleteTodo(todo.id)}>delete</button>
                  <p>Delete</p>
              </div>
            </div>



        </div>
    )
}

export default TodoItem