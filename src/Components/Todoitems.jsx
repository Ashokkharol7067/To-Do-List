import styles from "./todoitems.module.css";
export default function Todoitems({item, todos, setTodos}) 
{

  let handleDelete = (item)=>
  {
    setTodos(todos.filter((todo) => todo!==item));
  }

  let handleClickName = (name)=>{
    setTodos(
      todos.map((todo)=> todo.name === name ? {...todo, isDone:!todo.isDone} : todo)
    )
  }

  let markAsDone = item.isDone ? styles.completed : "";

  return (
    <>
    <div className={styles.item}>
        <div className={styles.itemName}>
          <span className={markAsDone} onClick={()=> handleClickName(item.name)}>{item.name}</span>
          <span>
            <button
             className={styles.deleteButton}
             onClick={()=>handleDelete(item)}>x</button>
          </span>          
        </div>
        <hr className={styles.line}/>
    </div>
    </>
  )
}
