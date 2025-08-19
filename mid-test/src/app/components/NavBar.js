import Link from 'next/link'

export default function NavBar() {
  return (
    <nav className="nav">
      <Link href="/dashboard">Home</Link>
      <Link href="/dashboard/profile">Profile</Link>
      <Link href="/dashboard/settings">Settings</Link>
    </nav>
  )
}