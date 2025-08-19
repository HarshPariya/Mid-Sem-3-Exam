import Link from 'next/link'

export default function ProfilePage() {
  const users = ['Harsh', 'Pandey', 'Sahil', 'Sagar']

  return (
    <div>
      <h1>Profile</h1>
      <p>Select a user profile:</p>
      <ul>
        {users.map((user) => (
          <li key={user}>
            <Link href={`/dashboard/profile/${user}`}>{user}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}