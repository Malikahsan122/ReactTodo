import React, { useContext, useState } from 'react'
import { TodoContext } from '../context/TodoContext';
import './form.css'

const Todoform = () => {
    const [todo,setTodo]=useState("");
    const {addTodo}=useContext(TodoContext)

    const add=()=>{
        if(!todo) return;
        addTodo({todo,completed:false})
        setTodo('')
    }
  return (
    <form className='todo-form' onSubmit={add} action="#">
        <input id='todo-input' type="text" 
        value={todo}
        onChange={(e)=>setTodo(e.target.value)}
        placeholder='Write Todo'
        />
       <div className='add-btn' >
         <button className='add-todo' type='submit'>AddTodo</button>
         <p className='add'>add todo</p>
       </div>
    </form>
  )
}

export default Todoform