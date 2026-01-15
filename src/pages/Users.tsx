import { useUsers } from '../hooks/useUsers'
import styles from './Users.module.css'

export default function Users() {
  const { data: users, isLoading, error } = useUsers()

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>A carregar utilizadores...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>Erro ao carregar utilizadores</div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Utilizadores</h1>
      <div className={styles.grid}>
        {users?.map(user => (
          <div key={user.id} className={styles.card}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
