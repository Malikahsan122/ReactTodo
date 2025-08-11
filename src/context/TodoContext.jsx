import { Children, createContext, useEffect, useState } from "react";

export const TodoContext=createContext({})

export const TodoProvider=({children})=>{
    const [todos,setTodos]=useState([]);
    const addTodo=(todo)=>{
        setTodos((prev)=>[...prev,{id:Date.now(),...todo}])
    }
    const updateTodo=(id,todo)=>{
        setTodos((prev)=>prev.map((item)=>item.id===id?todo:item))
    }
    const deleteTodo=(id)=>{
        setTodos(prev=>prev.filter((item)=>item.id!==id))
    }
    const toggleTodo=(id)=>{
        setTodos(prev=>prev.map((item)=>(item.id===id?{...item,completed:!item.completed}:item)))
    }

    useEffect(()=>{
        const todos=JSON.parse(localStorage.getItem("todos"))
        if(todos && todos.length>0){
            setTodos(todos)
        }
    },[])
    useEffect(()=>{
        localStorage.setItem('todos',JSON.stringify(todos))
    },[todos])
   
    return(
        <TodoContext.Provider value={{todos,addTodo,updateTodo,deleteTodo,toggleTodo}}>
            {children}
        </TodoContext.Provider>
    )
}
