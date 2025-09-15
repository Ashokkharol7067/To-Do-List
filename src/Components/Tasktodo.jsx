import Todoitems from "./Todoitems";
import styles from "./tasktodo.module.css";

export default function Tasktodo({todos, setTodos}) {
  // Sort Todo when it is Completed...
  const sortedTodo = todos
  .slice()
  .sort((a,b) => Number(a.isDone) - Number(b.isDone))

  if (todos.length === 0) return null;

  return (
    <div className={styles.list}>
        {sortedTodo.map((item)=>(
            <Todoitems key={item.name} item={item} todos={todos} setTodos={setTodos}/>
        ))}
    </div>
  )
}
