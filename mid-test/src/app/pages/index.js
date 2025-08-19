import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Home() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data))
  }, [])

  return (
    <div style={styles.container}>
      <h1>User Directory</h1>
      <ul style={styles.list}>
        {users.map(user => (
          <li key={user.id} style={styles.item}>
            <Link href={`/${user.username}`}>
              <span style={styles.link}>{user.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

const styles = {
  container: {
    padding: '2rem',
    fontFamily: 'Arial, sans-serif'
  },
  list: {
    listStyle: 'none',
    padding: 0
  },
  item: {
    marginBottom: '1rem'
  },
  link: {
    color: '#0070f3',
    cursor: 'pointer',
    textDecoration: 'underline'
  }
}