import styles from "./Button.module.css";

export default function Button({ children, onClick }) {
  return (
    <button onClick={onClick} className={styles.button} type="button">
      <span className={styles.buttonInner}>{children}</span>
    </button>
  );
}
