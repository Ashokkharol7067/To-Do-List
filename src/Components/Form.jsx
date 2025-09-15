import { useState } from "react";
import styles from "./form.module.css";
export default function Form({setTodos, todos}) {
  const[todo, setTodo] = useState({name:"", isDone:false});

  let handleInput = (e)=>{
    setTodo({name:e.target.value, isDone:false});
  }

  let handleSubmit = (e)=>{
    e.preventDefault();
    if(todo == "") {
      // problem, not fixed yet.........
      return;
    };
    setTodos([...todos, todo]);
    setTodo({name:"", isDone:false});
  }

  return (
        <form onSubmit={handleSubmit} className={styles.todoForm}>
          <input type="text"
            className={styles.modernInput}
            placeholder="Add task..."
            value={todo.name}
            onChange={handleInput}/>
          <button type="submit" className={styles.modernBtn}>Add</button>
        </form>    
  )
}
