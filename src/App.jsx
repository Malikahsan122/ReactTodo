import { useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { TodoContext, TodoProvider } from './context/TodoContext'
import Todoform from './components/Todoform'
import TodoItem from './components/TodoItem'

function App() {
  const {todos}=useContext(TodoContext)
  return (
     <div className="container">
      <Todoform/>
       {todos.map((item)=>(<TodoItem key={item.id} todo={item}/>))}
     </div>
  )
}

export default App
