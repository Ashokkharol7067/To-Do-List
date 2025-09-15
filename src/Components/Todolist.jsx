import { useState } from "react";
import Form from "./Form";
import Tasktodo from "./Tasktodo";
import Footer from "./Footer";

function Todolist() {
  const[todos, setTodos] = useState([]);

  const completedTodo = todos.filter((todo)=> todo.isDone).length;
  const totalTodo = todos.length;

  return (
    <div>
        <Form setTodos={setTodos} todos={todos}/>
        <Tasktodo todos={todos} setTodos={setTodos}/>
        <Footer completedTodo={completedTodo} totalTodo={totalTodo}/>
    </div>
  )
}

export default Todolist;
