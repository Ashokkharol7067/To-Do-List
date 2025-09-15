import styles from "./Header.module.css";


export default function Header() {
  let today = new Date();
  let date = today.toLocaleDateString("en-CA"); 
  return (
    <div>
        <h2 className={styles.header}>My Todo List
          <span className={styles.date}>Date : {date}</span>
        </h2>     
    </div>
  )
}
