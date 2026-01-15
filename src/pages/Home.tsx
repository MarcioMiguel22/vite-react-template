import { Link } from 'react-router-dom'
import styles from './Home.module.css'

export default function Home() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Vite + React + TypeScript Template</h1>
      <p className={styles.description}>
        Template moderno com Zustand, TanStack Query, Axios e React Router
      </p>
      <div className={styles.links}>
        <Link to="/users" className={styles.link}>
          Ver Utilizadores
        </Link>
      </div>
    </div>
  )
}
