import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'

export default function UserPage() {
  const router = useRouter()
  const { username } = router.query
  const [user, setUser] = useState(null)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!username) return

    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        const foundUser = data.find(u => u.username === username)
        if (foundUser) {
          setUser(foundUser)
        } else {
          setNotFound(true)
        }
      })
  }, [username])

  if (notFound) {
    return (
      <div style={styles.container}>
        <h1>404 - User Not Found</h1>
      </div>
    )
  }

  if (!user) {
    return (
      <div style={styles.container}>
        <h1>Loading...</h1>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <h1>{user.name}</h1>
    </div>
  )
}

const styles = {
  container: {
    padding: '2rem',
    fontFamily: 'Arial, sans-serif'
  }
}